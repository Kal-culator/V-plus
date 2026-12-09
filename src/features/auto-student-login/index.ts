export const AUTO_LOGIN_STORAGE_KEY = 'vtop_helper_auto_student_login_ts';
export const AUTO_LOGIN_COOLDOWN_MS = 5000;

export interface AutoStudentLoginOptions {
  enabled: boolean;
  now?: number;
  storage?: Storage | null;
}

export type AutoStudentLoginReason =
  | 'triggered'
  | 'disabled'
  | 'not-top-window'
  | 'not-landing-path'
  | 'already-past-landing'
  | 'no-landing-markers'
  | 'target-not-found'
  | 'cooldown';

export interface AutoStudentLoginResult {
  triggered: boolean;
  reason: AutoStudentLoginReason;
}

type TriggerAction =
  | { kind: 'click'; element: HTMLElement }
  | { kind: 'submit'; form: HTMLFormElement };

const ALLOWED_LANDING_PATH_RE = /^(?:\/|\/vtop\/?|\/vtop\/open\/page\/?)$/i;
const LOGGED_IN_SELECTOR =
  '#authorizedIDX, #logoutForm1, form[action*="/vtop/logout" i], #authorizedID, #navbarDropdown, #expandedSideBar, #sidePanel';
const LOGIN_FORM_SELECTOR =
  'input[type="password"], #captchaStr, input[name*="captcha" i], form[action*="/vtop/login" i]';
const OTHER_ROLE_RE = /\b(employee|parent|alumni)\b/i;
const triggeredControls = new WeakSet<Element>();

function resolveSessionStorage(
  doc: Document,
  explicit?: Storage | null,
): Storage | null {
  if (explicit !== undefined) {
    return explicit;
  }
  try {
    return doc.defaultView?.sessionStorage ?? null;
  } catch {
    return null;
  }
}

function readCooldownTimestamp(storage: Storage | null): number | null {
  if (!storage) {
    return null;
  }
  try {
    const raw = storage.getItem(AUTO_LOGIN_STORAGE_KEY);
    if (raw === null) {
      return null;
    }
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeCooldownTimestamp(storage: Storage | null, now: number): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(AUTO_LOGIN_STORAGE_KEY, String(now));
  } catch {
    // Ignore private-browsing / storage quota restrictions gracefully.
  }
}

function isLandingPageDom(doc: Document): boolean {
  if (doc.querySelector('#stdForm') !== null) {
    return true;
  }
  const bodyText = doc.body?.textContent ?? '';
  let roleHits = 0;
  for (const role of ['student', 'employee', 'parent', 'alumni']) {
    if (new RegExp(`\\b${role}\\b`, 'i').test(bodyText)) {
      roleHits += 1;
    }
  }
  if (roleHits >= 2) {
    return true;
  }
  return /vit on top/i.test(bodyText) && /\bstudent\b/i.test(bodyText);
}

function resolveFormTrigger(form: HTMLFormElement): TriggerAction {
  const submitControl = form.querySelector(
    'button[type="submit"], input[type="submit"], button:not([type="button"])',
  );
  if (submitControl instanceof HTMLElement) {
    return { kind: 'click', element: submitControl };
  }
  return { kind: 'submit', form };
}

function isStudentScopedContainer(el: Element): boolean {
  const text = el.textContent ?? '';
  return /\bstudent\b/i.test(text) && !OTHER_ROLE_RE.test(text);
}

function findStudentLoginTrigger(doc: Document): TriggerAction | null {
  const stdSubmit = doc.querySelector(
    '#stdForm button[type="submit"], #stdForm input[type="submit"], #stdForm button:not([type="button"]), button[form="stdForm"], input[form="stdForm"]',
  );
  if (stdSubmit instanceof HTMLElement) {
    return { kind: 'click', element: stdSubmit };
  }

  const stdForm = doc.querySelector('#stdForm');
  if (stdForm instanceof HTMLFormElement) {
    return resolveFormTrigger(stdForm);
  }
  if (stdForm instanceof HTMLElement) {
    const innerControl = stdForm.querySelector('button, input[type="submit"], a');
    if (innerControl instanceof HTMLElement) {
      return { kind: 'click', element: innerControl };
    }
  }

  for (const form of doc.querySelectorAll('form[action*="/vtop/prelogin/setup" i]')) {
    if (!(form instanceof HTMLFormElement)) {
      continue;
    }
    const card = form.closest('.card, section, article, [class*="card"], [class*="col-"]');
    const matchesStudent =
      (card && isStudentScopedContainer(card)) ||
      isStudentScopedContainer(form) ||
      form.querySelector('input[value*="STD" i], input[value*="student" i]') !== null;
    if (matchesStudent) {
      return resolveFormTrigger(form);
    }
  }

  for (const label of doc.querySelectorAll(
    'h1, h2, h3, h4, h5, h6, .card-title, strong, b, span, p, a, button',
  )) {
    const normalized = (label.textContent ?? '').replace(/\s+/g, ' ').trim();
    if (!/^student(?:\s+(?:login|portal))?$/i.test(normalized)) {
      continue;
    }
    const card = label.closest('.card, section, article, [class*="card"], [class*="col-"], li');
    if (!card || OTHER_ROLE_RE.test(card.textContent ?? '')) {
      continue;
    }
    const innerForm = card.querySelector('form');
    if (innerForm instanceof HTMLFormElement) {
      return resolveFormTrigger(innerForm);
    }
    const actionControl = card.querySelector(
      'button[type="submit"], input[type="submit"], button, a[href], a[onclick], [onclick]',
    );
    if (actionControl instanceof HTMLElement) {
      return { kind: 'click', element: actionControl };
    }
  }

  return null;
}

/**
 * Automatically forward VTOP's landing/role-selection screen straight into the
 * native Student Login POST/CSRF flow, protected by a 5-second sessionStorage loop guard.
 */
export function tryAutoStudentLogin(
  doc: Document,
  options: AutoStudentLoginOptions,
): AutoStudentLoginResult {
  if (!options.enabled) {
    return { triggered: false, reason: 'disabled' };
  }

  const win = doc.defaultView;
  if (win && win.top && win.top !== win) {
    return { triggered: false, reason: 'not-top-window' };
  }

  const pathname = doc.location?.pathname ?? win?.location?.pathname ?? '';
  if (!ALLOWED_LANDING_PATH_RE.test(pathname)) {
    return { triggered: false, reason: 'not-landing-path' };
  }

  if (
    doc.querySelector(LOGGED_IN_SELECTOR) !== null ||
    doc.querySelector(LOGIN_FORM_SELECTOR) !== null
  ) {
    return { triggered: false, reason: 'already-past-landing' };
  }

  if (!isLandingPageDom(doc)) {
    return { triggered: false, reason: 'no-landing-markers' };
  }

  const trigger = findStudentLoginTrigger(doc);
  if (!trigger) {
    return { triggered: false, reason: 'target-not-found' };
  }

  const targetEl = trigger.kind === 'click' ? trigger.element : trigger.form;
  if (triggeredControls.has(targetEl)) {
    return { triggered: false, reason: 'cooldown' };
  }

  const now = options.now ?? Date.now();
  const storage = resolveSessionStorage(doc, options.storage);
  const lastTs = readCooldownTimestamp(storage);
  if (lastTs !== null && now - lastTs >= 0 && now - lastTs < AUTO_LOGIN_COOLDOWN_MS) {
    return { triggered: false, reason: 'cooldown' };
  }

  triggeredControls.add(targetEl);
  writeCooldownTimestamp(storage, now);
  if (trigger.kind === 'click') {
    trigger.element.click();
  } else if (typeof trigger.form.requestSubmit === 'function') {
    trigger.form.requestSubmit();
  } else {
    trigger.form.submit();
  }

  return { triggered: true, reason: 'triggered' };
}
