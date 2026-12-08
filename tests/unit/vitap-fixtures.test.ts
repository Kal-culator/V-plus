import { describe, expect, it, vi } from 'vitest';
import { vitapAdapter } from '../../src/adapters/vitap';
import marksHtml from '../fixtures/marks.html?raw';
import shellHtml from '../fixtures/shell-logged-in.html?raw';

function loadShellWithMarks(): Document {
  const doc = new DOMParser().parseFromString(shellHtml, 'text/html');
  const pageWrapper = doc.querySelector('#page-wrapper');
  if (pageWrapper) {
    pageWrapper.innerHTML = marksHtml;
  }
  return doc;
}

describe('vitapAdapter against real shell-logged-in and marks fixtures', () => {
  it('detects logged-in shell, #core-container root, and marks page', () => {
    const doc = loadShellWithMarks();

    expect(vitapAdapter.isLoggedIn(doc)).toBe(true);
    expect(vitapAdapter.getContentRoot(doc)?.id).toBe('core-container');
    expect(vitapAdapter.detectPage(doc)).toBe('marks');
  });

  it('triggers Marks, Grades, Attendance, and Outing (Weekend / General) sidebar items', () => {
    const doc = loadShellWithMarks();

    const targets = [
      ['marks', 'examinations/StudentMarkView'],
      ['grades', 'examinations/examGradeView/StudentGradeView'],
      ['attendance', 'academics/common/StudentAttendance'],
      ['outing-weekend', 'hostel/StudentWeekendOuting'],
      ['outing-general', 'hostel/StudentLeaveSelection'],
    ] as const;

    for (const [navTarget, expectedUrl] of targets) {
      const link = doc.querySelector(
        `#expandedSideBar a.systemMainMenu[data-url="${expectedUrl}"]`,
      );
      expect(link).not.toBeNull();
      const clickSpy = vi.fn();
      link?.addEventListener('click', clickSpy);

      expect(vitapAdapter.triggerNav(doc, navTarget)).toEqual({ ok: true });
      expect(clickSpy).toHaveBeenCalledTimes(1);
    }
  });

  it('triggers VTOP native logout button inside #logoutForm1', () => {
    const doc = loadShellWithMarks();
    const logoutBtn = doc.querySelector('#logoutForm1 button[type="submit"]');
    expect(logoutBtn).not.toBeNull();

    const clickSpy = vi.fn((e: Event) => e.preventDefault());
    logoutBtn?.addEventListener('click', clickSpy);

    expect(vitapAdapter.triggerLogout(doc)).toEqual({ ok: true });
    expect(clickSpy).toHaveBeenCalledTimes(1);
  });

  it('selects scored and weightage mark cells (and optionally student identity) for Privacy Mode', () => {
    const doc = loadShellWithMarks();

    const withoutIdentity = vitapAdapter.getSensitiveElements(doc, {
      includeIdentity: false,
    });
    // 3 level1 rows in marks.html * 2 cells (Scored Mark + Weightage Mark) = 6 cells
    expect(withoutIdentity).toHaveLength(6);
    expect(withoutIdentity.map((el) => el.textContent?.trim())).toEqual([
      '9.0',
      '35.0',
      '10.0',
      '9',
      '10.5',
      '10',
    ]);

    const withIdentity = vitapAdapter.getSensitiveElements(doc, {
      includeIdentity: true,
    });
    expect(withIdentity.length).toBeGreaterThan(withoutIdentity.length);
  });
});
