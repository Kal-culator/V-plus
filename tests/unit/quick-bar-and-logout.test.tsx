import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { render as preactRender } from 'preact';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import { vitapAdapter } from '../../src/adapters/vitap';
import { getSettings } from '../../src/core/storage/client';
import { DEFAULT_SETTINGS } from '../../src/core/storage/schema';
import { StandaloneLogout } from '../../src/features/logout';
import { QuickBar } from '../../src/features/quick-bar';
import shellHtml from '../fixtures/shell-logged-in.html?raw';

function loadShellDoc(): Document {
  return new DOMParser().parseFromString(shellHtml, 'text/html');
}

describe('QuickBar and Logout Shadow DOM UI components', () => {
  beforeEach(() => {
    fakeBrowser.reset();
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('triggers Marks, Grades, Attendance, and Outing (Weekend / General) via vitapAdapter', () => {
    const doc = loadShellDoc();
    const clickSpies = new Map<string, ReturnType<typeof vi.fn>>();
    for (const url of [
      'examinations/StudentMarkView',
      'examinations/examGradeView/StudentGradeView',
      'academics/common/StudentAttendance',
      'hostel/StudentWeekendOuting',
      'hostel/StudentLeaveSelection',
    ]) {
      const spy = vi.fn();
      clickSpies.set(url, spy);
      doc
        .querySelector(`#expandedSideBar a.systemMainMenu[data-url="${url}"]`)
        ?.addEventListener('click', spy);
    }

    render(
      <QuickBar
        doc={doc}
        adapter={vitapAdapter}
        settings={DEFAULT_SETTINGS}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Marks' }));
    expect(clickSpies.get('examinations/StudentMarkView')).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Grades' }));
    expect(
      clickSpies.get('examinations/examGradeView/StudentGradeView'),
    ).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Attendance' }));
    expect(clickSpies.get('academics/common/StudentAttendance')).toHaveBeenCalledTimes(1);

    // Outing dropdown opens and triggers Weekend / General.
    const outingToggle = screen.getByRole('button', { name: /Outing/i });
    expect(screen.queryByRole('menuitem', { name: 'Weekend' })).toBeNull();
    fireEvent.click(outingToggle);

    const weekendItem = screen.getByRole('menuitem', { name: 'Weekend' });
    fireEvent.click(weekendItem);
    expect(clickSpies.get('hostel/StudentWeekendOuting')).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menuitem', { name: 'Weekend' })).toBeNull();

    fireEvent.click(outingToggle);
    fireEvent.click(screen.getByRole('menuitem', { name: 'General' }));
    expect(clickSpies.get('hostel/StudentLeaveSelection')).toHaveBeenCalledTimes(1);
  });

  it('toggles Dark Mode and Privacy Mode persistently from the top bar', async () => {
    const doc = loadShellDoc();
    render(
      <QuickBar
        doc={doc}
        adapter={vitapAdapter}
        settings={DEFAULT_SETTINGS}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Dark Mode/i }));
    await waitFor(async () => {
      const settings = await getSettings();
      expect(settings.features.darkMode).toBe(false);
    });

    fireEvent.click(screen.getByRole('button', { name: /Privacy/i }));
    await waitFor(async () => {
      const settings = await getSettings();
      expect(settings.features.privacyMode).toBe(true);
    });
  });

  it('triggers VTOP native logout from QuickBar and hides Logout button when logout feature is off', () => {
    const doc = loadShellDoc();
    const logoutBtn = doc.querySelector('#logoutForm1 button[type="submit"]');
    const logoutSpy = vi.fn((e: Event) => e.preventDefault());
    logoutBtn?.addEventListener('click', logoutSpy);

    const { rerender } = render(
      <QuickBar
        doc={doc}
        adapter={vitapAdapter}
        settings={DEFAULT_SETTINGS}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Logout/i }));
    expect(logoutSpy).toHaveBeenCalledTimes(1);

    rerender(
      <QuickBar
        doc={doc}
        adapter={vitapAdapter}
        settings={{
          ...DEFAULT_SETTINGS,
          features: { ...DEFAULT_SETTINGS.features, logout: false },
        }}
      />,
    );
    expect(screen.queryByRole('button', { name: /Logout/i })).toBeNull();
  });

  it('keeps Outing dropdown functional inside a real ShadowRoot using composedPath', async () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const shadow = host.attachShadow({ mode: 'open' });
    const mountPoint = document.createElement('div');
    shadow.appendChild(mountPoint);

    preactRender(
      <QuickBar doc={document} adapter={vitapAdapter} settings={DEFAULT_SETTINGS} />,
      mountPoint,
    );

    const outingBtn = shadow.querySelector('button[aria-haspopup="menu"]') as HTMLButtonElement;
    fireEvent.click(outingBtn);

    await waitFor(() => {
      expect(shadow.querySelector('[role="menuitem"]')).not.toBeNull();
    });

    // Clicking inside ShadowRoot must NOT trigger outside-close.
    const weekendInShadow = shadow.querySelector('[role="menuitem"]') as HTMLButtonElement;
    fireEvent.mouseDown(weekendInShadow);
    expect(shadow.querySelector('[role="menuitem"]')).not.toBeNull();

    // Outside click on document.body closes the dropdown.
    fireEvent.mouseDown(document.body);
    await waitFor(() => {
      expect(shadow.querySelector('[role="menuitem"]')).toBeNull();
    });

    preactRender(null, mountPoint);
    host.remove();
  });

  it('triggers VTOP native logout from StandaloneLogout fallback when QuickBar is disabled', () => {
    const doc = loadShellDoc();
    const logoutBtn = doc.querySelector('#logoutForm1 button[type="submit"]');
    const logoutSpy = vi.fn((e: Event) => e.preventDefault());
    logoutBtn?.addEventListener('click', logoutSpy);

    render(<StandaloneLogout doc={doc} adapter={vitapAdapter} />);
    fireEvent.click(screen.getByRole('button', { name: /Logout/i }));
    expect(logoutSpy).toHaveBeenCalledTimes(1);
  });
});
