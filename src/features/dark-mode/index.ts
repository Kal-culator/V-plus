import { DARK_THEME_CSS } from './themeCss';
import { OUTING_CSS } from './outingCss';
import { SLEEK_CSS } from './sleekCss';
import { CHROME_CSS } from './chromeCss';

const DARK_STYLE_ATTR = 'data-vtop-helper-style';
const DARK_STYLE_VALUE = 'dark';
const DARK_SURFACE_ATTR = 'data-vtop-dark-surface';
const DARK_TEXT_ATTR = 'data-vtop-dark-text';

const SANITIZE_SCOPE_SELECTOR =
  '#core-container, #b3wrapper, #b5wrapper, #page-wrapper, #b5-pagewrapper, #main-section';
const OWN_HOST_SELECTOR =
  'svg, vtop-helper-quick-bar, vtop-helper-nav-actions, vtop-helper-nav-logout, vtop-helper-timetable, vtop-helper-attendance-calc, vtop-helper-cgpa-calc, vtop-helper-logout, [data-vtop-helper-host="true"]';

const SKIP_TAGS = new Set([
  'IMG',
  'SVG',
  'CANVAS',
  'SCRIPT',
  'STYLE',
  'LINK',
  'NOSCRIPT',
  'VIDEO',
  'IFRAME',
  'BR',
  'HR',
]);

const TABLE_CELL_TAGS = new Set(['TD', 'TH', 'TR']);
const TEXT_ELEMENT_TAGS = new Set([
  'LABEL',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'LEGEND',
  'CAPTION',
  'TH',
  'TD',
  'DT',
  'DD',
  'P',
  'SPAN',
  'B',
  'STRONG',
  'FONT',
  'A',
  'LI',
]);

interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

function parseCssColor(raw: string): RgbaColor | null {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed || trimmed === 'transparent') {
    return { r: 0, g: 0, b: 0, a: 0 };
  }
  const match =
    /^rgba?\(\s*([0-9.]+)[,\s]+([0-9.]+)[,\s]+([0-9.]+)(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/.exec(
      trimmed,
    );
  if (!match) {
    return null;
  }
  const r = Math.min(255, Math.max(0, Number(match[1])));
  const g = Math.min(255, Math.max(0, Number(match[2])));
  const b = Math.min(255, Math.max(0, Number(match[3])));
  let a = 1;
  if (match[4] !== undefined) {
    a = match[4].endsWith('%')
      ? Number(match[4].slice(0, -1)) / 100
      : Number(match[4]);
  }
  if (![r, g, b, a].every(Number.isFinite)) {
    return null;
  }
  return { r, g, b, a };
}

function perceivedLuminance(color: RgbaColor): number {
  return (0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b) / 255;
}

function srgbToLinear(channel255: number): number {
  const c = channel255 / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function relativeLuminance(color: RgbaColor): number {
  return (
    0.2126 * srgbToLinear(color.r) +
    0.7152 * srgbToLinear(color.g) +
    0.0722 * srgbToLinear(color.b)
  );
}

function colorSpread(color: RgbaColor): number {
  return Math.max(color.r, color.g, color.b) - Math.min(color.r, color.g, color.b);
}

function isAchromaticLightBackground(color: RgbaColor | null): boolean {
  if (!color || color.a <= 0.5) {
    return false;
  }
  return perceivedLuminance(color) > 0.62 && colorSpread(color) < 40;
}

function isLowLuminanceDarkText(color: RgbaColor | null): boolean {
  if (!color || color.a <= 0.2) {
    return false;
  }
  const lum = relativeLuminance(color);
  if (lum >= 0.35) {
    return false;
  }
  // Preserve vibrant mid-luminance accent text (e.g., #fb7185 status labels)
  if (lum >= 0.25 && colorSpread(color) >= 60) {
    return false;
  }
  return true;
}

function hasCheckableText(el: HTMLElement): boolean {
  for (const child of el.childNodes) {
    if (child.nodeType === 3 && (child.textContent?.trim() ?? '') !== '') {
      return true;
    }
  }
  return (
    TEXT_ELEMENT_TAGS.has(el.tagName.toUpperCase()) &&
    (el.textContent?.trim() ?? '') !== ''
  );
}

function shouldSkipElement(el: Element): boolean {
  const tag = el.tagName.toUpperCase();
  if (SKIP_TAGS.has(tag) || /^VTOP-HELPER-/i.test(tag)) {
    return true;
  }
  if (el.closest(OWN_HOST_SELECTOR) !== null) {
    return true;
  }
  if (
    el.hasAttribute('data-vtop-privacy-eye') ||
    el.hasAttribute('data-vtop-privacy-toggle-all') ||
    el.hasAttribute('data-vtop-privacy-course-toggle')
  ) {
    return true;
  }
  if (
    el.closest('#captchaBlock, .g-recaptcha') !== null
  ) {
    return true;
  }
  if (
    el.closest('[data-vh-weekend-table="true"], [data-vh-weekend-shell="true"]') !== null &&
    !el.hasAttribute('data-vh-weekend-table') &&
    !el.hasAttribute('data-vh-weekend-shell')
  ) {
    return true;
  }
  if (tag === 'TD' && el.matches('#timeTableStyle td[bgcolor="#CCFF33" i]')) {
    return true;
  }
  return false;
}

function ensureStyleElement(doc: Document, attrValue: string, cssText: string): void {
  const targetParent = doc.body ?? doc.head ?? doc.documentElement;
  if (!targetParent) {
    return;
  }
  const existing = doc.querySelector(`style[${DARK_STYLE_ATTR}="${attrValue}"]`);
  if (existing) {
    if (existing.textContent !== cssText) {
      existing.textContent = cssText;
    }
    if (existing.parentElement !== targetParent || targetParent.lastElementChild !== existing) {
      targetParent.appendChild(existing);
    }
    return;
  }
  const style = doc.createElement('style');
  style.setAttribute(DARK_STYLE_ATTR, attrValue);
  style.textContent = cssText;
  targetParent.appendChild(style);
}

function isHtmlElement(el: Element, win: Window): el is HTMLElement {
  const winCtor = (win as Window & { HTMLElement?: typeof HTMLElement }).HTMLElement;
  return (
    (winCtor !== undefined && el instanceof winCtor) ||
    (typeof HTMLElement !== 'undefined' && el instanceof HTMLElement)
  );
}

const HOVER_BOUND_ATTR = 'data-vh-sidebar-hover';
const SIDEBAR_ITEM_SELECTOR = '#sidePanel .btn-group-vertical > *';
const HOVER_OPEN_DELAY_MS = 160;
const HOVER_COOLDOWN_MS = 700;
const VERIFY_MS = 450;

/**
 * Opens sidebar items on hover by forwarding a normal click.
 * Open/closed state is read from the DOM: the first time an item is toggled we learn which
 * element is its menu (the largest element whose visibility changed), then check it directly.
 */
function bindSidebarHover(doc: Document): void {
  const root = doc.documentElement;
  if (root.hasAttribute(HOVER_BOUND_ATTR)) {
    return;
  }
  root.setAttribute(HOVER_BOUND_ATTR, 'true');

  const win = doc.defaultView;
  if (!win || typeof win.matchMedia !== 'function' || !win.matchMedia('(hover: hover)').matches) {
    return;
  }

  type Snapshot = Map<Element, number>;
  const panels = new WeakMap<HTMLElement, Element>();
  let openItem: HTMLElement | null = null;
  let timer: number | undefined;
  let busyUntil = 0;

  const debug = (...args: unknown[]): void => {
    try {
      if (win.localStorage.getItem('vhHoverDebug') === '1') {
        console.debug('[vh-hover]', ...args);
      }
    } catch {
      /* ignore */
    }
  };

  const itemFrom = (target: EventTarget | null): HTMLElement | null => {
    const el = target as Element | null;
    if (!el || typeof el.closest !== 'function') {
      return null;
    }
    return el.closest(SIDEBAR_ITEM_SELECTOR) as HTMLElement | null;
  };

  const isShown = (el: Element): boolean => {
    const h = el as HTMLElement;
    return el.isConnected && h.offsetWidth > 0 && h.offsetHeight > 0;
  };

  const snapshot = (): Snapshot => {
    const map: Snapshot = new Map();
    if (!doc.body) {
      return map;
    }
    const palette = doc.getElementById('vh-palette');
    for (const el of doc.body.querySelectorAll<HTMLElement>('*')) {
      if (el.offsetWidth > 0 && el.offsetHeight > 0 && !(palette && palette.contains(el))) {
        map.set(el, el.offsetWidth * el.offsetHeight);
      }
    }
    return map;
  };

  /** Largest element that became visible or hidden between two snapshots. */
  const biggestChange = (before: Snapshot, after: Snapshot): Element | null => {
    let best: Element | null = null;
    let bestArea = 0;
    for (const [el, area] of after) {
      if (!before.has(el) && area > bestArea) {
        best = el;
        bestArea = area;
      }
    }
    for (const [el, area] of before) {
      if (!after.has(el) && el.isConnected && area > bestArea) {
        best = el;
        bestArea = area;
      }
    }
    return best;
  };

  const isOpen = (item: HTMLElement): boolean => {
    const panel = panels.get(item);
    if (panel && panel.isConnected) {
      return isShown(panel);
    }
    const expanded = item.getAttribute('aria-expanded');
    if (expanded !== null) {
      return expanded === 'true';
    }
    if (/\b(show|open|expanded)\b/.test(item.className)) {
      return true;
    }
    return item === openItem;
  };

  // Real (trusted) clicks: update the fallback state and learn the item's menu element.
  doc.addEventListener(
    'click',
    (event) => {
      if (!event.isTrusted) {
        return;
      }
      const item = itemFrom(event.target);
      openItem = item ? (item === openItem ? null : item) : null;
      busyUntil = win.performance.now() + 250;
      if (item) {
        const before = snapshot();
        win.setTimeout(() => {
          const cand = biggestChange(before, snapshot());
          if (cand) {
            panels.set(item, cand);
          }
          debug('learned from click', !!cand);
        }, VERIFY_MS);
      }
    },
    true,
  );

  doc.addEventListener('mouseover', (event) => {
    const item = itemFrom(event.target);
    if (!item || itemFrom((event as MouseEvent).relatedTarget) === item) {
      return;
    }
    win.clearTimeout(timer);
    timer = win.setTimeout(() => {
      if (!item.isConnected || !item.matches(':hover')) {
        return;
      }
      const now = win.performance.now();
      if (now < busyUntil || isOpen(item)) {
        debug('skip', now < busyUntil ? 'cooldown' : 'already open');
        return;
      }
      busyUntil = now + HOVER_COOLDOWN_MS;
      openItem = item;
      const before = snapshot();
      debug('hover-click');
      item.click();
      win.setTimeout(() => {
        const cand = biggestChange(before, snapshot());
        if (cand) {
          panels.set(item, cand);
        }
        const closedIt = !!cand && !isShown(cand);
        debug('verify', !!cand, closedIt ? 'we closed it -> reopening' : 'ok');
        if (closedIt && item.isConnected && item.matches(':hover')) {
          busyUntil = win.performance.now() + HOVER_COOLDOWN_MS;
          openItem = item;
          item.click();
        }
      }, VERIFY_MS);
    }, HOVER_OPEN_DELAY_MS);
  });

  doc.addEventListener('mouseout', (event) => {
    const item = itemFrom(event.target);
    if (!item || itemFrom((event as MouseEvent).relatedTarget) === item) {
      return;
    }
    win.clearTimeout(timer);
  });
}

/**
 * Runtime computed-style sanitizer for AJAX-injected VTOP fragments whose inline
 * or local <style> tags evade static CSS overrides. Safe and idempotent inside router.suppress().
 */
export function sanitizeDarkModeDom(doc: Document): void {
  const win = doc.defaultView ?? (typeof window !== 'undefined' ? window : null);
  if (!win || !doc.body || doc.documentElement.dataset.vtopDark !== 'true') {
    return;
  }

  const roots = doc.querySelectorAll(SANITIZE_SCOPE_SELECTOR);
  if (roots.length === 0) {
    return;
  }

  const candidates = new Set<HTMLElement>();
  for (const root of roots) {
    if (isHtmlElement(root, win)) {
      candidates.add(root);
    }
    for (const desc of root.querySelectorAll('*')) {
      if (isHtmlElement(desc, win)) {
        candidates.add(desc);
      }
    }
  }

  for (const el of candidates) {
    if (shouldSkipElement(el)) {
      continue;
    }

    const tag = el.tagName.toUpperCase();
    const isCheckboxOrRadio =
      tag === 'INPUT' &&
      /^(checkbox|radio)$/i.test(el.getAttribute('type') ?? '');
    if (isCheckboxOrRadio) {
      continue;
    }

    const computed = win.getComputedStyle(el);
    const bgColor = parseCssColor(computed.backgroundColor);

    if (!el.hasAttribute(DARK_SURFACE_ATTR) && isAchromaticLightBackground(bgColor)) {
      el.setAttribute(
        DARK_SURFACE_ATTR,
        TABLE_CELL_TAGS.has(tag) ? 'cell' : 'elevated',
      );
    }

    // Do not force light text onto elements that intentionally kept a bright colored background.
    const keptBrightBg =
      !el.hasAttribute(DARK_SURFACE_ATTR) &&
      bgColor !== null &&
      bgColor.a > 0.5 &&
      perceivedLuminance(bgColor) > 0.55;

    if (
      !keptBrightBg &&
      !el.hasAttribute(DARK_TEXT_ATTR) &&
      hasCheckableText(el)
    ) {
      const fgColor = parseCssColor(computed.color);
      if (isLowLuminanceDarkText(fgColor)) {
        el.setAttribute(DARK_TEXT_ATTR, 'light');
      }
    }
  }
}

const OUTING_SURFACE_ATTR = 'data-vh-outing-surface';
const WEEKEND_TABLE_ATTR = 'data-vh-weekend-table';
const WEEKEND_SHELL_ATTR = 'data-vh-weekend-shell';

function findWeekendOutingTable(
  root: HTMLElement,
  containerText: string,
): HTMLElement | null {
  const isWeekendPage = /weekend\s+outing/i.test(containerText);
  for (const table of root.querySelectorAll('table')) {
    if (
      !(table instanceof HTMLElement) ||
      table.classList.contains('tt-table') ||
      table.classList.contains('customTable') ||
      table.classList.contains('customTable-level1') ||
      table.closest('.dataTables_wrapper') !== null
    ) {
      continue;
    }
    const hasFields =
      table.querySelector(
        'select, textarea, input:not([type="hidden"]):not([type="submit"]):not([type="button"])',
      ) !== null;
    if (!hasFields) {
      continue;
    }
    if (/place of visit|choose time/i.test(table.textContent ?? '') || isWeekendPage) {
      return table;
    }
  }
  return null;
}

/**
 * Tag Weekend Outing form <table> (and neutralize empty/enclosing <form> shells)
 * plus Hostel Leave Outings wrappers so both Light and Dark themes render crisp cards.
 */
function syncOutingDomAttributes(doc: Document): void {
  const activeTables = new Set<HTMLElement>();
  const activeShells = new Set<HTMLElement>();
  const activeSurfaces = new Set<HTMLElement>();

  const roots = doc.querySelectorAll(SANITIZE_SCOPE_SELECTOR);
  for (const root of roots) {
    if (!(root instanceof HTMLElement)) {
      continue;
    }
    const rootText = root.textContent ?? '';

    const leaveWraps = root.classList.contains('ls-wrap')
      ? [root]
      : [...root.querySelectorAll('.ls-wrap')];
    for (const wrap of leaveWraps) {
      if (wrap instanceof HTMLElement) {
        activeSurfaces.add(root);
        const pageWrap = wrap.closest('#b5-pagewrapper, #page-wrapper, #main-section');
        if (pageWrap instanceof HTMLElement) {
          activeSurfaces.add(pageWrap);
        }
      }
    }

    const weekendTable = findWeekendOutingTable(root, rootText);
    if (weekendTable) {
      activeTables.add(weekendTable);
      activeSurfaces.add(root);
      const pageWrap = weekendTable.closest('#b5-pagewrapper, #page-wrapper, #main-section');
      if (pageWrap instanceof HTMLElement) {
        activeSurfaces.add(pageWrap);
      }
      const core = doc.querySelector('#core-container');
      if (core instanceof HTMLElement) {
        activeSurfaces.add(core);
      }
      for (const form of root.querySelectorAll('form')) {
        if (
          form instanceof HTMLFormElement &&
          form.id !== 'logoutForm1' &&
          !form.closest('nav#vtopHeader')
        ) {
          activeShells.add(form);
        }
      }
    }
  }

  for (const el of doc.querySelectorAll(`[${WEEKEND_TABLE_ATTR}]`)) {
    if (!(el instanceof HTMLElement) || !activeTables.has(el)) {
      el.removeAttribute(WEEKEND_TABLE_ATTR);
    }
  }
  for (const el of doc.querySelectorAll(`[${WEEKEND_SHELL_ATTR}]`)) {
    if (!(el instanceof HTMLElement) || !activeShells.has(el)) {
      el.removeAttribute(WEEKEND_SHELL_ATTR);
    }
  }
  for (const el of doc.querySelectorAll(`[${OUTING_SURFACE_ATTR}]`)) {
    if (!(el instanceof HTMLElement) || !activeSurfaces.has(el)) {
      el.removeAttribute(OUTING_SURFACE_ATTR);
    }
  }

  for (const table of activeTables) {
    if (table.getAttribute(WEEKEND_TABLE_ATTR) !== 'true') {
      table.setAttribute(WEEKEND_TABLE_ATTR, 'true');
    }
  }
  for (const shell of activeShells) {
    if (shell.getAttribute(WEEKEND_SHELL_ATTR) !== 'true') {
      shell.setAttribute(WEEKEND_SHELL_ATTR, 'true');
    }
  }
  for (const surface of activeSurfaces) {
    if (surface.getAttribute(OUTING_SURFACE_ATTR) !== 'true') {
      surface.setAttribute(OUTING_SURFACE_ATTR, 'true');
    }
  }
}

export function clearDarkModeDomAttributes(doc: Document): void {
  for (const el of doc.querySelectorAll(
    `[${DARK_SURFACE_ATTR}], [${DARK_TEXT_ATTR}]`,
  )) {
    el.removeAttribute(DARK_SURFACE_ATTR);
    el.removeAttribute(DARK_TEXT_ATTR);
  }
}

/**
 * Inject scoped dark-mode CSS custom properties, toggle html[data-vtop-dark],
 * and run the computed-style DOM sanitizer (or clean up when disabled).
 * Safe to invoke at document_start before <body> exists.
 */
export function applyDarkMode(doc: Document, enabled: boolean): void {
  bindSidebarHover(doc);
  ensureStyleElement(doc, DARK_STYLE_VALUE, DARK_THEME_CSS + SLEEK_CSS + OUTING_CSS + CHROME_CSS);
  syncOutingDomAttributes(doc);
  if (enabled) {
    doc.documentElement.dataset.vtopDark = 'true';
    sanitizeDarkModeDom(doc);
  } else {
    delete doc.documentElement.dataset.vtopDark;
    clearDarkModeDomAttributes(doc);
  }
}
