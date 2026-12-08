import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  createVitapAdapter,
  type VitapSelectorMap,
} from '../../src/adapters/vitap';
import { startVtopRouter } from '../../src/core/router';

function makeDocument(html: string): Document {
  return new DOMParser().parseFromString(html, 'text/html');
}

const EMPTY_SELECTORS: VitapSelectorMap = {
  loggedInMarkerSelector: null,
  loginFormMarkerSelector: null,
  contentRootSelector: null,
  logoutTriggerSelector: null,
  logoutFormSelector: null,
  navTriggers: {
    marks: null,
    grades: null,
    attendance: null,
    'outing-weekend': null,
    'outing-general': null,
  },
  pageMarkers: {
    timetable: null,
    attendance: null,
    marks: null,
    'grade-history': null,
    'outing-weekend': null,
    'outing-general': null,
  },
  privacySensitiveSelectors: {
    marks: [],
    grades: [],
    cgpa: [],
    identity: [],
  },
};

const TEST_SELECTORS: VitapSelectorMap = {
  loggedInMarkerSelector: '#vtop-sidebar',
  loginFormMarkerSelector: '#vtop-login-form',
  contentRootSelector: '#page-wrapper',
  logoutTriggerSelector: '#logout-btn',
  logoutFormSelector: '#logout-form',
  navTriggers: {
    marks: '[data-nav="marks"]',
    grades: '[data-nav="grades"]',
    attendance: '[data-nav="attendance"]',
    'outing-weekend': '[data-nav="outing-weekend"]',
    'outing-general': '[data-nav="outing-general"]',
  },
  pageMarkers: {
    timetable: '#timetable-view',
    attendance: '#attendance-view',
    marks: '#marks-view',
    'grade-history': '#grade-history-view',
    'outing-weekend': '#outing-weekend-view',
    'outing-general': '#outing-general-view',
  },
  privacySensitiveSelectors: {
    marks: ['.mark-cell'],
    grades: ['.grade-cell'],
    cgpa: ['.cgpa-value'],
    identity: ['.student-name'],
  },
};

describe('vitap adapter (null stubs and injected selectors)', () => {
  it('handles null selector stubs gracefully without throwing', () => {
    const adapter = createVitapAdapter(EMPTY_SELECTORS);
    const doc = makeDocument('<html><body><div id="anything">Hello</div></body></html>');

    expect(adapter.isLoggedIn(doc)).toBe(false);
    expect(adapter.getContentRoot(doc)).toBeNull();
    expect(adapter.detectPage(doc)).toBe('unknown');
    expect(adapter.triggerNav(doc, 'marks')).toEqual({
      ok: false,
      reason: 'selector-not-configured',
    });
    expect(adapter.triggerLogout(doc)).toEqual({
      ok: false,
      reason: 'selector-not-configured',
    });
    expect(adapter.getSensitiveElements(doc, { includeIdentity: true })).toEqual([]);
  });

  it('detects logged-in shell, routes, and dispatches native nav and logout clicks when selectors match', () => {
    const adapter = createVitapAdapter(TEST_SELECTORS);
    const doc = makeDocument(`
      <html>
        <body>
          <aside id="vtop-sidebar">
            <button data-nav="marks">Marks</button>
            <button data-nav="outing-weekend">Weekend</button>
          </aside>
          <form id="logout-form">
            <button id="logout-btn" type="button">Logout</button>
          </form>
          <main id="page-wrapper">
            <div id="marks-view"><span class="mark-cell">45</span></div>
          </main>
          <span class="student-name">Student</span>
        </body>
      </html>
    `);

    const onMarksClick = vi.fn();
    const onLogoutClick = vi.fn();
    doc.querySelector('[data-nav="marks"]')?.addEventListener('click', onMarksClick);
    doc.querySelector('#logout-btn')?.addEventListener('click', onLogoutClick);

    expect(adapter.isLoggedIn(doc)).toBe(true);
    expect(adapter.getContentRoot(doc)?.id).toBe('page-wrapper');
    expect(adapter.detectPage(doc)).toBe('marks');
    expect(adapter.triggerNav(doc, 'marks')).toEqual({ ok: true });
    expect(onMarksClick).toHaveBeenCalledTimes(1);
    expect(adapter.triggerNav(doc, 'attendance')).toEqual({
      ok: false,
      reason: 'element-not-found',
    });
    expect(adapter.triggerLogout(doc)).toEqual({ ok: true });
    expect(onLogoutClick).toHaveBeenCalledTimes(1);
    expect(adapter.getSensitiveElements(doc, { includeIdentity: false })).toHaveLength(1);
    expect(adapter.getSensitiveElements(doc, { includeIdentity: true })).toHaveLength(2);
  });

  it('falls back to submitting logout form when trigger button is missing', () => {
    const adapter = createVitapAdapter({
      ...TEST_SELECTORS,
      logoutTriggerSelector: '#missing-btn',
    });
    const doc = makeDocument('<form id="logout-form"></form>');
    const form = doc.querySelector('#logout-form') as HTMLFormElement;
    const submitSpy = vi.fn();
    form.requestSubmit = submitSpy;

    expect(adapter.triggerLogout(doc)).toEqual({ ok: true });
    expect(submitSpy).toHaveBeenCalledTimes(1);
  });
});

describe('MutationObserver SPA router', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('invokes cleanup on route transition, ignores extension shadow hosts, and catches callback errors', async () => {
    vi.useFakeTimers();
    const doc = makeDocument(`
      <html>
        <body>
          <aside id="vtop-sidebar"></aside>
          <main id="page-wrapper">
            <div id="timetable-view"></div>
          </main>
        </body>
      </html>
    `);

    const adapter = createVitapAdapter(TEST_SELECTORS);
    const cleanupSpy = vi.fn();
    const states: string[] = [];

    const router = startVtopRouter({
      doc,
      adapter,
      debounceMs: 50,
      isOwnNode: (node) =>
        node instanceof HTMLElement && node.dataset.vtopHelperHost === 'true',
      onRouteChange: (ctx) => {
        states.push(ctx.page);
        if (ctx.page === 'timetable') {
          return cleanupSpy;
        }
        throw new Error('non-fatal UI failure');
      },
    });

    expect(states).toEqual(['timetable']);

    // Mutating our own shadow host must NOT re-trigger route swaps.
    const ownHost = doc.createElement('div');
    ownHost.dataset.vtopHelperHost = 'true';
    doc.body.appendChild(ownHost);
    await vi.advanceTimersByTimeAsync(100);
    expect(states).toEqual(['timetable']);
    expect(cleanupSpy).not.toHaveBeenCalled();

    // Swapping VTOP's content root triggers cleanup + new page mount (even if handler throws).
    const wrapper = doc.querySelector('#page-wrapper')!;
    wrapper.innerHTML = '<div id="attendance-view"></div>';
    await vi.advanceTimersByTimeAsync(60);

    expect(cleanupSpy).toHaveBeenCalledTimes(1);
    expect(states).toEqual(['timetable', 'attendance']);

    router.stop();
  });
});
