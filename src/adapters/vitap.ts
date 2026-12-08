export type VtopPageKind =
  | 'unknown'
  | 'login'
  | 'dashboard'
  | 'timetable'
  | 'attendance'
  | 'marks'
  | 'grade-history'
  | 'outing-weekend'
  | 'outing-general';

export type VtopNavTarget =
  | 'marks'
  | 'grades'
  | 'attendance'
  | 'outing-weekend'
  | 'outing-general';

export type AdapterActionResult =
  | { ok: true }
  | { ok: false; reason: 'selector-not-configured' | 'element-not-found' };

export interface PrivacySelectorGroups {
  marks: readonly string[];
  grades: readonly string[];
  cgpa: readonly string[];
  identity: readonly string[];
}

export interface VitapSelectorMap {
  loggedInMarkerSelector: string | null;
  loginFormMarkerSelector: string | null;
  contentRootSelector: string | null;
  logoutTriggerSelector: string | null;
  logoutFormSelector: string | null;
  navTriggers: Record<VtopNavTarget, string | null>;
  pageMarkers: Record<
    Exclude<VtopPageKind, 'unknown' | 'login' | 'dashboard'>,
    string | null
  >;
  privacySensitiveSelectors: PrivacySelectorGroups;
}

/**
 * Intentionally unpopulated selector stubs.
 * Every selector must come from verified HTML fixtures in tests/fixtures/ — never guess.
 */
export const VITAP_TODO_SELECTORS: VitapSelectorMap = {
  loggedInMarkerSelector: null, // TODO(tests/fixtures/shell-logged-in.html): sidebar or navbar marker
  loginFormMarkerSelector: null, // TODO(tests/fixtures/login.html): login form marker
  contentRootSelector: null, // TODO(tests/fixtures/shell-logged-in.html): AJAX content root container
  logoutTriggerSelector: null, // TODO(tests/fixtures/shell-logged-in.html): native logout button/link
  logoutFormSelector: null, // TODO(tests/fixtures/shell-logged-in.html): native logout form
  navTriggers: {
    marks: null, // TODO(tests/fixtures/shell-logged-in.html): sidebar Marks item
    grades: null, // TODO(tests/fixtures/shell-logged-in.html): sidebar Grades/Grade History item
    attendance: null, // TODO(tests/fixtures/shell-logged-in.html): sidebar Attendance item
    'outing-weekend': null, // TODO(tests/fixtures/shell-logged-in.html): sidebar Weekend Outing item
    'outing-general': null, // TODO(tests/fixtures/shell-logged-in.html): sidebar General Outing item
  },
  pageMarkers: {
    timetable: null, // TODO(tests/fixtures/timetable.html): timetable container/table marker
    attendance: null, // TODO(tests/fixtures/attendance.html): attendance container/table marker
    marks: null, // TODO(tests/fixtures/marks.html): marks container/table marker
    'grade-history': null, // TODO(tests/fixtures/grade-history.html): grade history marker
    'outing-weekend': null, // TODO(tests/fixtures/shell-logged-in.html): weekend outing view marker
    'outing-general': null, // TODO(tests/fixtures/shell-logged-in.html): general outing view marker
  },
  privacySensitiveSelectors: {
    marks: [], // TODO(tests/fixtures/marks.html): marks value cells
    grades: [], // TODO(tests/fixtures/grade-history.html): grade cells
    cgpa: [], // TODO(tests/fixtures/grade-history.html): CGPA/SGPA summary values
    identity: [], // TODO(tests/fixtures/shell-logged-in.html): student name / reg no badge
  },
};

export interface VitapAdapter {
  readonly selectors: VitapSelectorMap;
  isLoggedIn(doc: Document): boolean;
  getContentRoot(doc: Document): HTMLElement | null;
  detectPage(doc: Document): VtopPageKind;
  triggerNav(doc: Document, target: VtopNavTarget): AdapterActionResult;
  triggerLogout(doc: Document): AdapterActionResult;
  getSensitiveElements(
    doc: Document,
    options: { includeIdentity: boolean },
  ): HTMLElement[];
}

function safeQuery(root: ParentNode, selector: string | null): HTMLElement | null {
  if (!selector) {
    return null;
  }
  try {
    const match = root.querySelector(selector);
    return match instanceof HTMLElement ? match : null;
  } catch {
    return null;
  }
}

function safeQueryAll(root: ParentNode, selectors: readonly string[]): HTMLElement[] {
  const seen = new Set<HTMLElement>();
  for (const selector of selectors) {
    if (!selector) {
      continue;
    }
    try {
      const matches = root.querySelectorAll(selector);
      for (const el of matches) {
        if (el instanceof HTMLElement) {
          seen.add(el);
        }
      }
    } catch {
      // Ignore invalid selector gracefully.
    }
  }
  return [...seen];
}

/** Build a VTOP DOM adapter bound to an explicit selector map (defaults to TODO stubs). */
export function createVitapAdapter(
  selectors: VitapSelectorMap = VITAP_TODO_SELECTORS,
): VitapAdapter {
  const isLoggedIn = (doc: Document): boolean => {
    if (safeQuery(doc, selectors.loginFormMarkerSelector)) {
      return false;
    }
    return safeQuery(doc, selectors.loggedInMarkerSelector) !== null;
  };

  const getContentRoot = (doc: Document): HTMLElement | null =>
    safeQuery(doc, selectors.contentRootSelector);

  const detectPage = (doc: Document): VtopPageKind => {
    if (safeQuery(doc, selectors.loginFormMarkerSelector)) {
      return 'login';
    }
    const scope: ParentNode = getContentRoot(doc) ?? doc;
    for (const [kind, marker] of Object.entries(selectors.pageMarkers) as Array<
      [keyof VitapSelectorMap['pageMarkers'], string | null]
    >) {
      if (safeQuery(scope, marker)) {
        return kind;
      }
    }
    return isLoggedIn(doc) ? 'dashboard' : 'unknown';
  };

  const triggerNav = (doc: Document, target: VtopNavTarget): AdapterActionResult => {
    const selector = selectors.navTriggers[target];
    if (!selector) {
      return { ok: false, reason: 'selector-not-configured' };
    }
    const trigger = safeQuery(doc, selector);
    if (!trigger) {
      return { ok: false, reason: 'element-not-found' };
    }
    trigger.click();
    return { ok: true };
  };

  const triggerLogout = (doc: Document): AdapterActionResult => {
    const { logoutTriggerSelector, logoutFormSelector } = selectors;
    if (!logoutTriggerSelector && !logoutFormSelector) {
      return { ok: false, reason: 'selector-not-configured' };
    }
    const trigger = safeQuery(doc, logoutTriggerSelector);
    if (trigger) {
      trigger.click();
      return { ok: true };
    }
    const form = safeQuery(doc, logoutFormSelector);
    if (form instanceof HTMLFormElement) {
      if (typeof form.requestSubmit === 'function') {
        form.requestSubmit();
      } else {
        form.submit();
      }
      return { ok: true };
    }
    return { ok: false, reason: 'element-not-found' };
  };

  const getSensitiveElements = (
    doc: Document,
    options: { includeIdentity: boolean },
  ): HTMLElement[] => {
    const groups = [
      ...selectors.privacySensitiveSelectors.marks,
      ...selectors.privacySensitiveSelectors.grades,
      ...selectors.privacySensitiveSelectors.cgpa,
      ...(options.includeIdentity ? selectors.privacySensitiveSelectors.identity : []),
    ];
    return safeQueryAll(doc, groups);
  };

  return {
    selectors,
    isLoggedIn,
    getContentRoot,
    detectPage,
    triggerNav,
    triggerLogout,
    getSensitiveElements,
  };
}

export const vitapAdapter = createVitapAdapter();
