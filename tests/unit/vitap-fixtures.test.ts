import { describe, expect, it, vi } from 'vitest';
import { vitapAdapter } from '../../src/adapters/vitap';
import attendanceHtml from '../fixtures/attendance.html?raw';
import gradeHistoryHtml from '../fixtures/grade-history.html?raw';
import marksHtml from '../fixtures/marks.html?raw';
import shellHtml from '../fixtures/shell-logged-in.html?raw';
import timetableHtml from '../fixtures/timetable.html?raw';

function loadShellWithContent(fragmentHtml: string): Document {
  const doc = new DOMParser().parseFromString(shellHtml, 'text/html');
  const pageWrapper = doc.querySelector('#page-wrapper');
  if (pageWrapper) {
    pageWrapper.innerHTML = fragmentHtml;
  }
  return doc;
}

describe('vitapAdapter against real shell-logged-in, marks, and timetable fixtures', () => {
  it('detects logged-in shell, #core-container root, marks page, and timetable page', () => {
    const marksDoc = loadShellWithContent(marksHtml);
    expect(vitapAdapter.isLoggedIn(marksDoc)).toBe(true);
    expect(vitapAdapter.getContentRoot(marksDoc)?.id).toBe('core-container');
    expect(vitapAdapter.detectPage(marksDoc)).toBe('marks');

    const ttDoc = loadShellWithContent(timetableHtml);
    expect(vitapAdapter.detectPage(ttDoc)).toBe('timetable');

    const attDoc = loadShellWithContent(attendanceHtml);
    expect(vitapAdapter.detectPage(attDoc)).toBe('attendance');

    const gradeDoc = loadShellWithContent(gradeHistoryHtml);
    expect(vitapAdapter.detectPage(gradeDoc)).toBe('grade-history');
  });

  it('triggers Timetable, Marks, Grades, Attendance, and Outing (Weekend / General) sidebar items', () => {
    const doc = loadShellWithContent(marksHtml);

    const targets = [
      ['timetable', 'academics/common/StudentTimeTable'],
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
    const doc = loadShellWithContent(marksHtml);
    const logoutBtn = doc.querySelector('#logoutForm1 button[type="submit"]');
    expect(logoutBtn).not.toBeNull();

    const clickSpy = vi.fn((e: Event) => e.preventDefault());
    logoutBtn?.addEventListener('click', clickSpy);

    expect(vitapAdapter.triggerLogout(doc)).toEqual({ ok: true });
    expect(clickSpy).toHaveBeenCalledTimes(1);
  });

  it('selects scored and weightage mark cells (and optionally student identity) for Privacy Mode', () => {
    const doc = loadShellWithContent(marksHtml);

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

  it('selects grades, CGPA summary, and identity cells on grade-history fixture for Privacy Mode', () => {
    const doc = loadShellWithContent(gradeHistoryHtml);

    const withoutIdentity = vitapAdapter.getSensitiveElements(doc, {
      includeIdentity: false,
    });
    // 12 course grades + 1 nested level1 grade + 11 CGPA summary cells = 24
    expect(withoutIdentity).toHaveLength(24);
    expect(withoutIdentity.some((el) => el.textContent?.trim() === '7.53')).toBe(true);
    expect(withoutIdentity.some((el) => el.textContent?.trim() === 'MALE')).toBe(false);

    const withIdentity = vitapAdapter.getSensitiveElements(doc, {
      includeIdentity: true,
    });
    expect(withIdentity.some((el) => el.textContent?.trim() === 'STUDENT_NAME')).toBe(true);
  });
});
