import type { VitapAdapter } from '../../adapters/vitap';
import { PRIVACY_CSS } from './privacyCss';

export interface PrivacyOptions {
  enabled: boolean;
  peek: boolean;
  includeIdentity: boolean;
}

const PRIVACY_STYLE_ATTR = 'data-vtop-helper-style';
const PRIVACY_STYLE_VALUE = 'privacy';
const MASK_ATTR = 'data-vtop-privacy-mask';
const PEEKED_ATTR = 'data-vtop-privacy-peeked';

const peekClickBoundDocs = new WeakSet<Document>();

function ensurePrivacyStyle(doc: Document): void {
  if (doc.querySelector(`style[${PRIVACY_STYLE_ATTR}="${PRIVACY_STYLE_VALUE}"]`)) {
    return;
  }
  const style = doc.createElement('style');
  style.setAttribute(PRIVACY_STYLE_ATTR, PRIVACY_STYLE_VALUE);
  style.textContent = PRIVACY_CSS;
  (doc.head ?? doc.documentElement).appendChild(style);
}

function bindClickPeekOnce(doc: Document): void {
  if (peekClickBoundDocs.has(doc)) {
    return;
  }
  peekClickBoundDocs.add(doc);
  doc.addEventListener('click', (event) => {
    if (
      doc.documentElement.dataset.vtopPrivacy !== 'true' ||
      doc.documentElement.dataset.vtopPrivacyPeek !== 'true'
    ) {
      return;
    }
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }
    const masked = target.closest(`[${MASK_ATTR}="true"]`);
    if (!masked) {
      return;
    }
    if (masked.getAttribute(PEEKED_ATTR) === 'true') {
      masked.removeAttribute(PEEKED_ATTR);
    } else {
      masked.setAttribute(PEEKED_ATTR, 'true');
    }
  });
}

/**
 * Apply root privacy CSS & attributes at document_start without disturbing DOM element masks.
 */
export function applyEarlyPrivacyAttributes(
  doc: Document,
  enabled: boolean,
  peek: boolean,
): void {
  ensurePrivacyStyle(doc);
  bindClickPeekOnce(doc);

  if (!enabled) {
    delete doc.documentElement.dataset.vtopPrivacy;
    delete doc.documentElement.dataset.vtopPrivacyPeek;
    return;
  }

  doc.documentElement.dataset.vtopPrivacy = 'true';
  doc.documentElement.dataset.vtopPrivacyPeek = peek ? 'true' : 'false';
}

/**
 * Apply or clear privacy mode attributes and native VTOP element masks.
 */
export function applyPrivacyMode(
  doc: Document,
  options: PrivacyOptions,
  adapter?: VitapAdapter,
): void {
  applyEarlyPrivacyAttributes(doc, options.enabled, options.peek);

  for (const el of doc.querySelectorAll(`[${MASK_ATTR}]`)) {
    el.removeAttribute(MASK_ATTR);
    el.removeAttribute(PEEKED_ATTR);
  }

  if (!options.enabled) {
    return;
  }

  if (adapter) {
    const targets = adapter.getSensitiveElements(doc, {
      includeIdentity: options.includeIdentity,
    });
    for (const el of targets) {
      el.setAttribute(MASK_ATTR, 'true');
    }
  }
}

/** Mask string values cleanly inside Shadow DOM components when privacy mode is active. */
export function maskSensitiveValue(value: string, privacyEnabled: boolean): string {
  return privacyEnabled ? '••••' : value;
}
