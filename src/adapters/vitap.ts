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
  | 'timetable'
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
 * Verified VIT-AP VTOP selectors from tests/fixtures/shell-logged-in.html and marks.html.
 * Unverified page markers and grade/cgpa selectors remain explicit TODO stubs until fixtures arrive.
 */
export const VITAP_SELECTORS: VitapSelectorMap = {
  loggedInMarkerSelector:
    '#authorizedIDX, #logoutForm1, form[action*="/vtop/logout" i], #authorizedID, #navbarDropdown, #expandedSideBar, #sidePanel, #vtopHeader',
  loginFormMarkerSelector:
    'form[action*="/vtop/login" i], #vtopLoginForm, #stdForm, form[action*="/vtop/prelogin/setup" i], .g-recaptcha, .grecaptcha-badge, iframe[src*="recaptcha" i], iframe[title*="recaptcha" i]',
  contentRootSelector: '#core-container',
  logoutTriggerSelector:
    '#logoutForm1 button[type="submit"], form[action="/vtop/logout"] button[type="submit"]',
  logoutFormSelector: '#logoutForm1, form[action="/vtop/logout"]',
  navTriggers: {
    timetable:
      '#expandedSideBar a.systemMainMenu[data-url="academics/common/StudentTimeTable"], #sidePanel a[data-url="academics/common/StudentTimeTable"]',
    marks:
      '#expandedSideBar a.systemMainMenu[data-url="examinations/StudentMarkView"], #sidePanel a[data-url="examinations/StudentMarkView"]',
    grades:
      '#expandedSideBar a.systemMainMenu[data-url="examinations/examGradeView/StudentGradeView"], #sidePanel a[data-url="examinations/examGradeView/StudentGradeView"]',
    attendance:
      '#expandedSideBar a.systemMainMenu[data-url="academics/common/StudentAttendance"], #sidePanel a[data-url="academics/common/StudentAttendance"]',
    'outing-weekend':
      '#expandedSideBar a.systemMainMenu[data-url="hostel/StudentWeekendOuting"], #sidePanel a[data-url="hostel/StudentWeekendOuting"]',
    'outing-general':
      '#expandedSideBar a.systemMainMenu[data-url="hostel/StudentLeaveSelection"], #sidePanel a[data-url="hostel/StudentLeaveSelection"]',
  },
  pageMarkers: {
    timetable: '#studentTimeTable',
    attendance: '#viewStudentAttendance',
    marks: '#studentMarkView',
    'grade-history': '#studentGradeView, #studentGradeHistory',
    'outing-weekend': null, // TODO(tests/fixtures/outing-weekend.html): weekend outing view marker
    'outing-general': null, // TODO(tests/fixtures/outing-general.html): general outing view marker
  },
  privacySensitiveSelectors: {
    marks: [
      '#studentMarkView .tableContent-level1 td:nth-child(6)',
      '#studentMarkView .tableContent-level1 td:nth-child(7)',
    ],
    grades: [
      '#studentGradeView .col-md-12:nth-of-type(2) tr.tableContent:not([id^="detailsView_"]) > td:nth-child(6)',
      '#studentGradeView .tableContent-level1 > td:nth-child(5)',
    ],
    cgpa: ['#studentGradeView .box table.table tbody tr td'],
    identity: [
      '#navbarDropdown .navbar-text',
      '.navbar-nav .navbar-text',
      'img[src*="/vtop/users/image/"]',
      '#studentGradeView .col-md-12:nth-of-type(1) tr.tableContent > td:nth-child(1)',
      '#studentGradeView .col-md-12:nth-of-type(1) tr.tableContent > td:nth-child(2)',
    ],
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
  for (const part of selector.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) {
      continue;
    }
    try {
      const match = root.querySelector(trimmed);
      if (match instanceof HTMLElement) {
        return match;
      }
    } catch {
      // Try next fallback selector.
    }
  }
  return null;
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

const STRONG_LOGGED_IN_PROOF_SELECTOR =
  '#authorizedIDX, #logoutForm1, form[action*="/vtop/logout" i], #authorizedID, #navbarDropdown, #expandedSideBar, #sidePanel';
const LOGIN_OR_PRELOGIN_PATH_RE =
  /^\/vtop\/(?:login|open\/page|prelogin\/setup)\/?$/i;

/** Build a VTOP DOM adapter bound to an explicit selector map (defaults to verified VITAP_SELECTORS). */
export function createVitapAdapter(
  selectors: VitapSelectorMap = VITAP_SELECTORS,
): VitapAdapter {
  const isLoggedIn = (doc: Document): boolean => {
    if (safeQuery(doc, selectors.loginFormMarkerSelector)) {
      return false;
    }
    const marker = safeQuery(doc, selectors.loggedInMarkerSelector);
    if (!marker) {
      return false;
    }
    if (selectors === VITAP_SELECTORS && marker.id === 'vtopHeader') {
      const hasStrongProof = safeQuery(doc, STRONG_LOGGED_IN_PROOF_SELECTOR) !== null;
      if (!hasStrongProof) {
        const pathname = doc.location?.pathname ?? doc.defaultView?.location?.pathname ?? '';
        if (
          LOGIN_OR_PRELOGIN_PATH_RE.test(pathname) ||
          doc.querySelector('input[type="password"]') !== null
        ) {
          return false;
        }
      }
    }
    return true;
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
