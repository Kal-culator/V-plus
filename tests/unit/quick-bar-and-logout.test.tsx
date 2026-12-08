import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { render as preactRender } from 'preact';
import { ContentScriptContext } from 'wxt/utils/content-script-context';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import { vitapAdapter } from '../../src/adapters/vitap';
import { getSettings } from '../../src/core/storage/client';
import { DEFAULT_SETTINGS } from '../../src/core/storage/schema';
import { StandaloneLogout } from '../../src/features/logout';
import {
  QuickBar,
  mountQuickBar,
  resolveQuickBarMountTarget,
} from '../../src/features/quick-bar';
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

  it('triggers Timetable, Marks, Grades, Attendance, and Outing (Weekend / General) via vitapAdapter', () => {
    const doc = loadShellDoc();
    const clickSpies = new Map<string, ReturnType<typeof vi.fn>>();
    for (const url of [
      'academics/common/StudentTimeTable',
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

    fireEvent.click(screen.getByRole('button', { name: 'Timetable' }));
    expect(clickSpies.get('academics/common/StudentTimeTable')).toHaveBeenCalledTimes(1);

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

  it('mounts inside #vtopHeaderBarControl alongside/replacing empty #quickLinks without double-offsetting body padding', async () => {
    document.body.innerHTML = '';
    const parsedShell = loadShellDoc();
    document.body.innerHTML = parsedShell.body.innerHTML;
    document.body.style.paddingTop = '61px';

    const ctx = new ContentScriptContext('test-quickbar');
    const handle = await mountQuickBar(ctx, document, vitapAdapter, DEFAULT_SETTINGS);
    expect(handle).not.toBeNull();

    const barControl = document.querySelector('#vtopHeaderBarControl');
    const host = barControl?.querySelector('vtop-helper-quick-bar');
    const logoutHost = barControl?.querySelector('vtop-helper-nav-logout');
    const profileNav = barControl?.querySelector('.navbar-nav.ms-auto');
    expect(host).not.toBeNull();
    expect(logoutHost).not.toBeNull();
    expect(barControl?.firstElementChild).toBe(host);
    // Logout lives on the far right after student profile (.navbar-nav.ms-auto), not inside quick-bar pills
    expect(barControl?.lastElementChild).toBe(logoutHost);
    expect(profileNav?.nextElementSibling).toBe(logoutHost);
    expect(host?.shadowRoot?.querySelector('button')?.textContent).not.toContain('Logout');
    expect(
      [...(host?.shadowRoot?.querySelectorAll('button') ?? [])].some((b) =>
        /Logout/i.test(b.textContent ?? ''),
      ),
    ).toBe(false);
    expect(logoutHost?.shadowRoot?.querySelector('button')?.textContent).toContain('Logout');
    const nativeLogoutSpy = vi.fn((e: Event) => e.preventDefault());
    document
      .querySelector('#logoutForm1 button[type="submit"]')
      ?.addEventListener('click', nativeLogoutSpy);
    (logoutHost?.shadowRoot?.querySelector('button') as HTMLButtonElement).click();
    expect(nativeLogoutSpy).toHaveBeenCalledTimes(1);

    handle?.update({
      ...DEFAULT_SETTINGS,
      features: { ...DEFAULT_SETTINGS.features, logout: false },
    });
    expect(logoutHost?.shadowRoot?.querySelector('button')).toBeNull();

    expect(document.body.style.paddingTop).toBe('61px');
    expect(document.documentElement.dataset.vtopQuickbar).toBeUndefined();

    const injectedNavStyles = [...document.querySelectorAll('style')].map(
      (s) => s.textContent ?? '',
    );
    expect(injectedNavStyles.some((css) => css.includes('margin-top: 42px'))).toBe(false);

    const shadowCss = host?.shadowRoot?.querySelector('style')?.textContent ?? '';
    expect(shadowCss).toContain(':host');
    expect(shadowCss).toContain('flex: 0 0 auto !important');
    expect(shadowCss).toContain('flex-wrap: nowrap');
    expect(shadowCss).not.toContain('position: fixed');

    const lightNavCss =
      document.querySelector('style[data-vtop-helper-style="quickbar-nav"]')
        ?.textContent ?? '';
    expect(lightNavCss).toContain('#vtopHeader #quickLinks');
    expect(lightNavCss).toContain('display: none !important');
    expect(lightNavCss).toContain('display: inline-flex !important');
    expect(lightNavCss).toContain('visibility: visible !important');
    expect(lightNavCss).toContain('margin-left: 12px !important');
    expect(lightNavCss).toContain('margin-right: 0 !important');
    expect(lightNavCss).toContain('vtop-helper-nav-logout');
    expect(lightNavCss).toContain('margin-left: auto !important');
    expect(lightNavCss).toContain('flex-wrap: nowrap !important');

    handle?.unmount();
    ctx.notifyInvalidated();

    // When native Home/Print icons + populated #quickLinks.d-inline-block exist inside #vtopHeaderBarControl,
    // mountQuickBar MUST anchor after Home/Print (never relative to #quickLinks) as a direct child of #vtopHeaderBarControl.
    const barWithQuickLinks = document.querySelector('#vtopHeaderBarControl')!;
    const homeBtn = document.createElement('button');
    homeBtn.id = 'homeBtn';
    const printBtn = document.createElement('button');
    printBtn.id = 'printBtn';
    const quickLinks = document.createElement('div');
    quickLinks.id = 'quickLinks';
    quickLinks.className = 'd-inline-block';
    const starBtn = document.createElement('button');
    starBtn.textContent = '★ Quick Links';
    quickLinks.appendChild(starBtn);
    barWithQuickLinks.prepend(homeBtn, printBtn, quickLinks);

    const target = resolveQuickBarMountTarget(document);
    expect(target?.anchor).toBe(printBtn);
    expect(target?.append).toBe('after');
    expect(target?.anchor).not.toBe(quickLinks);
    expect(target?.hiddenQuickLinksEl).toBe(quickLinks);

    const ctx2 = new ContentScriptContext('test-quickbar-2');
    const handle2 = await mountQuickBar(ctx2, document, vitapAdapter, DEFAULT_SETTINGS);
    expect(quickLinks.dataset.vtopHelperReplaced).toBe('true');
    const host2 = barWithQuickLinks.querySelector('vtop-helper-quick-bar');
    expect(host2?.parentElement).toBe(barWithQuickLinks);
    expect(printBtn.nextElementSibling).toBe(host2);
    expect(host2?.nextElementSibling).toBe(quickLinks);

    handle2?.unmount();
    expect(quickLinks.dataset.vtopHelperReplaced).toBeUndefined();
    ctx2.notifyInvalidated();
    document.body.innerHTML = '';
    document.body.style.paddingTop = '';
  });

  it('prevents duplicate mounts when mountQuickBar is invoked concurrently or repeatedly', async () => {
    const parsedShell = loadShellDoc();
    document.body.innerHTML = parsedShell.body.innerHTML;

    const ctx = new ContentScriptContext('test-quickbar-dedupe');
    const handles = await Promise.all([
      mountQuickBar(ctx, document, vitapAdapter, DEFAULT_SETTINGS),
      mountQuickBar(ctx, document, vitapAdapter, DEFAULT_SETTINGS),
      mountQuickBar(ctx, document, vitapAdapter, DEFAULT_SETTINGS),
    ]);

    expect(document.querySelectorAll('vtop-helper-quick-bar')).toHaveLength(1);
    expect(document.querySelectorAll('vtop-helper-nav-logout')).toHaveLength(1);

    const freshHandle = await mountQuickBar(ctx, document, vitapAdapter, DEFAULT_SETTINGS);
    expect(document.querySelectorAll('vtop-helper-quick-bar')).toHaveLength(1);
    expect(document.querySelectorAll('vtop-helper-nav-logout')).toHaveLength(1);

    for (const h of handles) {
      h?.unmount();
    }
    freshHandle?.unmount();
    ctx.notifyInvalidated();
    document.body.innerHTML = '';
  });
});
