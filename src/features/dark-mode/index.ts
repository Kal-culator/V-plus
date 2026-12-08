import { DARK_THEME_CSS } from './themeCss';

const DARK_STYLE_ATTR = 'data-vtop-helper-style';
const DARK_STYLE_VALUE = 'dark';

function ensureStyleElement(doc: Document, attrValue: string, cssText: string): void {
  const existing = doc.querySelector(`style[${DARK_STYLE_ATTR}="${attrValue}"]`);
  if (existing) {
    return;
  }
  const style = doc.createElement('style');
  style.setAttribute(DARK_STYLE_ATTR, attrValue);
  style.textContent = cssText;
  (doc.head ?? doc.documentElement).appendChild(style);
}

/**
 * Inject scoped dark-mode CSS custom properties and toggle html[data-vtop-dark].
 * Safe to invoke at document_start before <body> exists.
 */
export function applyDarkMode(doc: Document, enabled: boolean): void {
  ensureStyleElement(doc, DARK_STYLE_VALUE, DARK_THEME_CSS);
  if (enabled) {
    doc.documentElement.dataset.vtopDark = 'true';
  } else {
    delete doc.documentElement.dataset.vtopDark;
  }
}
