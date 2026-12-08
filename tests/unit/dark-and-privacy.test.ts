import { describe, expect, it } from 'vitest';
import { createVitapAdapter, type VitapSelectorMap } from '../../src/adapters/vitap';
import { applyDarkMode } from '../../src/features/dark-mode';
import {
  applyEarlyPrivacyAttributes,
  applyPrivacyMode,
  maskSensitiveValue,
} from '../../src/features/privacy-mode';

function makeDoc(html = '<html><head></head><body></body></html>'): Document {
  return new DOMParser().parseFromString(html, 'text/html');
}

const PRIVACY_SELECTORS: VitapSelectorMap = {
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
    marks: ['.mark-val'],
    grades: ['.grade-val'],
    cgpa: ['.cgpa-val'],
    identity: ['.reg-no'],
  },
};

describe('dark mode foundation', () => {
  it('injects scoped dark CSS variables once and toggles html data-vtop-dark attribute', () => {
    const doc = makeDoc();

    applyDarkMode(doc, true);
    expect(doc.documentElement.dataset.vtopDark).toBe('true');
    const styleEls = doc.querySelectorAll('style[data-vtop-helper-style="dark"]');
    expect(styleEls).toHaveLength(1);
    expect(styleEls[0]?.textContent).toContain('html[data-vtop-dark="true"]');

    // Re-applying true does not duplicate the style tag.
    applyDarkMode(doc, true);
    expect(doc.querySelectorAll('style[data-vtop-helper-style="dark"]')).toHaveLength(1);

    // Disabling removes the attribute cleanly so native VTOP styles remain intact.
    applyDarkMode(doc, false);
    expect(doc.documentElement.dataset.vtopDark).toBeUndefined();
  });
});

describe('privacy mode foundation', () => {
  it('masks sensitive academic figures and optionally identity, clearing cleanly when disabled', () => {
    const doc = makeDoc(`
      <html>
        <head></head>
        <body>
          <span class="mark-val">48/50</span>
          <span class="grade-val">S</span>
          <span class="cgpa-val">9.42</span>
          <span class="reg-no">22BCE0000</span>
        </body>
      </html>
    `);
    const adapter = createVitapAdapter(PRIVACY_SELECTORS);

    applyPrivacyMode(
      doc,
      { enabled: true, peek: false, includeIdentity: false },
      adapter,
    );
    expect(doc.documentElement.dataset.vtopPrivacy).toBe('true');
    expect(doc.documentElement.dataset.vtopPrivacyPeek).toBe('false');
    expect(doc.querySelectorAll('[data-vtop-privacy-mask="true"]')).toHaveLength(3);
    expect(doc.querySelector('.reg-no')?.getAttribute('data-vtop-privacy-mask')).toBeNull();

    // Click does NOT reveal when peek is disabled.
    const markEl = doc.querySelector('.mark-val') as HTMLElement;
    markEl.click();
    expect(markEl.getAttribute('data-vtop-privacy-peeked')).toBeNull();

    // Enabling identity masking adds the reg-no element.
    applyPrivacyMode(
      doc,
      { enabled: true, peek: true, includeIdentity: true },
      adapter,
    );
    expect(doc.documentElement.dataset.vtopPrivacyPeek).toBe('true');
    expect(doc.querySelectorAll('[data-vtop-privacy-mask="true"]')).toHaveLength(4);

    // Clicking reveals and toggles off when peek is explicitly enabled.
    markEl.click();
    expect(markEl.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    markEl.click();
    expect(markEl.getAttribute('data-vtop-privacy-peeked')).toBeNull();

    // Early attribute updates do not wipe existing element masks.
    applyEarlyPrivacyAttributes(doc, true, false);
    expect(doc.querySelectorAll('[data-vtop-privacy-mask="true"]')).toHaveLength(4);

    // Disabling strips all privacy attributes cleanly.
    applyPrivacyMode(
      doc,
      { enabled: false, peek: true, includeIdentity: true },
      adapter,
    );
    expect(doc.documentElement.dataset.vtopPrivacy).toBeUndefined();
    expect(doc.documentElement.dataset.vtopPrivacyPeek).toBeUndefined();
    expect(doc.querySelectorAll('[data-vtop-privacy-mask="true"]')).toHaveLength(0);
  });

  it('masks string values for Shadow DOM components only when enabled', () => {
    expect(maskSensitiveValue('9.42', false)).toBe('9.42');
    expect(maskSensitiveValue('9.42', true)).toBe('••••');
  });
});
