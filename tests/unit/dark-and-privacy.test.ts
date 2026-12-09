import { afterEach, describe, expect, it, vi } from 'vitest';
import { createVitapAdapter, vitapAdapter, type VitapSelectorMap } from '../../src/adapters/vitap';
import { startVtopRouter } from '../../src/core/router';
import { applyDarkMode } from '../../src/features/dark-mode';
import {
  ensureBaseLayoutFix,
  syncSidePanelClearance,
} from '../../src/features/shared/layoutFix';
import {
  applyEarlyPrivacyAttributes,
  applyPrivacyMode,
  maskSensitiveValue,
} from '../../src/features/privacy-mode';
import { parseGradeHistory } from '../../src/parsers/grades';
import gradeHistoryHtml from '../fixtures/grade-history.html?raw';
import marksHtml from '../fixtures/marks.html?raw';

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
    timetable: null,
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

  it('uses obsidian design tokens, frosted glass #vtopHeader, futuristic sidebar/tables, and fixes Outing dark mode', () => {
    const doc = makeDoc();
    applyDarkMode(doc, true);
    const css =
      doc.querySelector('style[data-vtop-helper-style="dark"]')?.textContent ?? '';

    // Obsidian design system tokens
    expect(css).toContain('--vh-bg: #090d16');
    expect(css).toContain('--vh-surface: #111827');
    expect(css).toContain('rgba(17, 24, 39, 0.78)');
    expect(css).toContain('rgba(148, 163, 184, 0.14)');
    expect(css).toContain('--vh-text: #f1f5f9');
    expect(css).toContain('--vh-text-muted: #94a3b8');

    // Frosted translucent glass #vtopHeader + high-specificity full-width flex chain
    expect(css).toContain('#vtopHeader');
    expect(css).toContain('nav#vtopHeader#vtopHeader');
    expect(css).toContain('nav#vtopHeader#vtopHeader > .container-fluid');
    expect(css).toContain('nav#vtopHeader#vtopHeader #vtopHeaderBarControl#vtopHeaderBarControl');
    expect(css).toContain('rgba(9, 13, 22, 0.78)');
    expect(css).toContain('backdrop-filter: blur(16px) saturate(160%)');

    // Runtime computed-style sanitizer rules
    expect(css).toContain('html[data-vtop-dark="true"] body [data-vtop-dark-surface="elevated"]');
    expect(css).toContain('html[data-vtop-dark="true"] body [data-vtop-dark-surface="cell"]');
    expect(css).toContain('html[data-vtop-dark="true"] body [data-vtop-dark-text="light"]');

    // Sidebar glass rail, opaque positioned flyout menus (Light & Dark), DataTables, and credits accent strip
    expect(css).toContain('#sidePanel');
    expect(css).toContain('#expandedSideBar');
    expect(css).toContain('.SideBarMenuBtn');
    expect(css).toContain('.SideBarMenuDropDown');
    expect(css).toContain('z-index: 1090 !important;');
    expect(css).toContain('backdrop-filter: none !important;');
    expect(css).toContain('background-color: #ffffff !important;');
    expect(css).toContain('background-color: #0f172a !important;');
    expect(css).toContain('.dataTables_wrapper');
    expect(css).toContain('.paginate_button');
    expect(css).toContain('.tt-credits');
    expect(css).toContain('rgba(56, 189, 248, 0.12)');

    // Bootstrap table & card surfaces
    expect(css).toContain('--bs-table-bg: #111827');
    expect(css).toContain('--bs-table-striped-bg: #0d1320');
    expect(css).toContain('.table > :not(caption) > * > *');
    expect(css).toContain('.bootstrap3-iso table');
    expect(css).toContain('.WhiteBackground');
    expect(css).toContain('.list-group-item');
    expect(css).toContain('#fb7185');

    // Weekend Outing & Hostel Leave Outing dark mode fixes
    expect(css).toContain('#161f30');
    expect(css).toContain('border-collapse: collapse');
    expect(css).toContain('input[type="submit"]');
    expect(css).toContain('#0f172a');
    expect(css).toContain('#334155');
    expect(css).toContain('.rounded-pill');
    expect(css).toContain('lightgrey');
    expect(css).toContain('[style*="background-color: #f" i]');
    expect(css).toContain('rgb(2');

    // Timetable Note info banner & Bootstrap alerts / callouts
    expect(css).toContain('.alert-info');
    expect(css).toContain('.alert-warning');
    expect(css).toContain('.callout-info');
    expect(css).toContain('.note-box');
  });

  it('sanitizes AJAX-injected light backgrounds and dark text via computed styles, preserves colorful accents, beats fragment <style>, and cleans up on disable', () => {
    document.head.innerHTML = '';
    document.body.innerHTML = `
      <vtop-helper-quick-bar data-vtop-helper-host="true">
        <div style="background-color: #ffffff; color: #111111;">Own Host</div>
      </vtop-helper-quick-bar>
      <div id="core-container">
        <div id="b5-pagewrapper">
          <style>
            #core-container #b5-pagewrapper table.ajax-form td.ajax-weekend-td { background-color: rgb(233, 236, 239) !important; color: #222222 !important; }
            #core-container #b5-pagewrapper .card .ajax-outing-body { background-color: #ffffff !important; }
            #core-container #b5-pagewrapper .ajax-counter-pill { background-color: #f1f5f9 !important; color: #333333 !important; }
            #core-container #b5-pagewrapper .ajax-leadership-val { color: #444444 !important; }
            #core-container #b5-pagewrapper .ajax-accent-hdr { background-color: #0284c7 !important; color: #ffffff !important; }
            #core-container #b5-pagewrapper .ajax-amber-hdr { background-color: #f59e0b !important; color: #ffffff !important; }
          </style>
          <table class="ajax-form">
            <tbody>
              <tr>
                <td class="ajax-weekend-td">Choose place of visit*</td>
              </tr>
            </tbody>
          </table>
          <div class="card">
            <div class="ajax-accent-hdr">Outing Header</div>
            <div class="ajax-amber-hdr">Vacation Header</div>
            <div class="ajax-outing-body">
              <span class="ajax-counter-pill">0 General Outing requests</span>
              <div class="ajax-leadership-val">Dr. School Dean</div>
              <a href="#details" style="color: #38bdf8;">Details</a>
            </div>
          </div>
          <table id="timeTableStyle">
            <tbody>
              <tr><td bgcolor="#CCFF33" style="background-color: #ccff33;">Registered</td></tr>
            </tbody>
          </table>
          <img src="test.png" style="background-color: #ffffff;" />
          <svg style="background-color: #ffffff;"><rect /></svg>
          <canvas style="background-color: #ffffff;"></canvas>
        </div>
      </div>
    `;

    try {
      applyDarkMode(document, true);

      const styleEl = document.querySelector('style[data-vtop-helper-style="dark"]')!;
      const fragmentStyle = document.querySelector('#b5-pagewrapper style')!;
      expect(
        Boolean(fragmentStyle.compareDocumentPosition(styleEl) & Node.DOCUMENT_POSITION_FOLLOWING),
      ).toBe(true);

      const weekendTd = document.querySelector('.ajax-weekend-td')!;
      expect(weekendTd.getAttribute('data-vtop-dark-surface')).toBe('cell');
      expect(weekendTd.getAttribute('data-vtop-dark-text')).toBe('light');

      const outingBody = document.querySelector('.ajax-outing-body')!;
      expect(outingBody.getAttribute('data-vtop-dark-surface')).toBe('elevated');

      const counterPill = document.querySelector('.ajax-counter-pill')!;
      expect(counterPill.getAttribute('data-vtop-dark-surface')).toBe('elevated');
      expect(counterPill.getAttribute('data-vtop-dark-text')).toBe('light');

      const leadershipVal = document.querySelector('.ajax-leadership-val')!;
      expect(leadershipVal.getAttribute('data-vtop-dark-text')).toBe('light');

      // Colorful headers, bright #38bdf8 links, #CCFF33 cells, media, and own hosts stay untouched
      expect(document.querySelector('.ajax-accent-hdr')?.getAttribute('data-vtop-dark-surface')).toBeNull();
      expect(document.querySelector('.ajax-amber-hdr')?.getAttribute('data-vtop-dark-surface')).toBeNull();
      expect(document.querySelector('a[href="#details"]')?.getAttribute('data-vtop-dark-text')).toBeNull();
      expect(document.querySelector('#timeTableStyle td[bgcolor="#CCFF33"]')?.getAttribute('data-vtop-dark-surface')).toBeNull();
      expect(document.querySelector('img')?.getAttribute('data-vtop-dark-surface')).toBeNull();
      expect(document.querySelector('svg')?.getAttribute('data-vtop-dark-surface')).toBeNull();
      expect(document.querySelector('canvas')?.getAttribute('data-vtop-dark-surface')).toBeNull();
      expect(document.querySelector('vtop-helper-quick-bar div')?.getAttribute('data-vtop-dark-surface')).toBeNull();

      // Disabling Dark Mode cleanly strips all data-vtop-dark-* attributes
      applyDarkMode(document, false);
      expect(document.documentElement.dataset.vtopDark).toBeUndefined();
      expect(document.querySelectorAll('[data-vtop-dark-surface]')).toHaveLength(0);
      expect(document.querySelectorAll('[data-vtop-dark-text]')).toHaveLength(0);
    } finally {
      delete document.documentElement.dataset.vtopDark;
      document.head.innerHTML = '';
      document.body.innerHTML = '';
    }
  });

  it('adds left clearance when fixed #sidePanel overlaps #core-container without double-padding flex layouts', () => {
    document.head.innerHTML = '';
    document.body.innerHTML = `
      <div class="hstack">
        <div id="sidePanel" style="position: fixed; left: 0; width: 56px;">
          <div class="btn-toolbar"></div>
        </div>
        <div id="core-container">
          <div id="b5wrapper">
            <div id="b5-pagewrapper">
              <h3>Weekend Outing Request</h3>
              <div class="dataTables_wrapper">Show 10 entries</div>
            </div>
          </div>
        </div>
      </div>
    `;

    try {
      ensureBaseLayoutFix(document);
      const layoutStyle =
        document.querySelector('style[data-vtop-helper-style="layout-fix"]')
          ?.textContent ?? '';
      expect(layoutStyle).toContain('#core-container .row');
      expect(layoutStyle).toContain('margin-left: 0 !important');
      expect(layoutStyle).toContain('#b5-pagewrapper');

      const sidePanel = document.querySelector('#sidePanel') as HTMLElement;
      const coreContainer = document.querySelector('#core-container') as HTMLElement;

      // Simulate fixed #sidePanel (0..56px) overlapping #core-container (left: 0)
      sidePanel.getBoundingClientRect = () =>
        ({ left: 0, right: 56, width: 56, height: 600, top: 60, bottom: 660, x: 0, y: 60, toJSON: () => ({}) }) as DOMRect;
      coreContainer.getBoundingClientRect = () =>
        ({ left: 0, right: 1200, width: 1200, height: 600, top: 60, bottom: 660, x: 0, y: 60, toJSON: () => ({}) }) as DOMRect;

      syncSidePanelClearance(document);
      expect(coreContainer.style.getPropertyValue('padding-left')).toBe('56px');
      expect(coreContainer.getAttribute('data-vtop-helper-clearance')).toBe('56');

      // Calling repeatedly never compounds clearance
      syncSidePanelClearance(document);
      expect(coreContainer.style.getPropertyValue('padding-left')).toBe('56px');

      // When #core-container already starts to the right of #sidePanel (flex layout), zero extra clearance is added
      coreContainer.getBoundingClientRect = () =>
        ({ left: 56, right: 1200, width: 1144, height: 600, top: 60, bottom: 660, x: 56, y: 60, toJSON: () => ({}) }) as DOMRect;
      syncSidePanelClearance(document);
      expect(coreContainer.style.getPropertyValue('padding-left')).toBe('');
      expect(coreContainer.hasAttribute('data-vtop-helper-clearance')).toBe(false);

      // Even if #core-container's box edge is 56px, if an inner #b5-pagewrapper / .dataTables_wrapper starts at 20px (e.g. negative margin under #sidePanel), syncSidePanelClearance clears it too
      const pageWrapper = document.querySelector('#b5-pagewrapper') as HTMLElement;
      pageWrapper.getBoundingClientRect = () =>
        ({ left: 20, right: 1200, width: 1180, height: 500, top: 60, bottom: 560, x: 20, y: 60, toJSON: () => ({}) }) as DOMRect;
      syncSidePanelClearance(document);
      expect(pageWrapper.style.getPropertyValue('padding-left')).toBe('36px');
      expect(pageWrapper.getAttribute('data-vtop-helper-clearance')).toBe('36');
    } finally {
      document.head.innerHTML = '';
      document.body.innerHTML = '';
    }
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

  it('injects a per-item clickable eye toggle beside each sensitive value without affecting siblings and unwraps cleanly on disable', () => {
    const doc = makeDoc(`
      <html>
        <head></head>
        <body>
          <span class="mark-val"><output>48/50</output></span>
          <span class="grade-val">S</span>
          <span class="cgpa-val">9.42</span>
          <span class="empty-val mark-val"></span>
          <span class="reg-no">22BCE0000</span>
        </body>
      </html>
    `);
    const adapter = createVitapAdapter(PRIVACY_SELECTORS);

    // privacyPeek is false globally, yet per-item eye buttons still reveal only their own item.
    applyPrivacyMode(
      doc,
      { enabled: true, peek: false, includeIdentity: false },
      adapter,
    );

    const markEl = doc.querySelector('.mark-val:not(.empty-val)') as HTMLElement;
    const gradeEl = doc.querySelector('.grade-val') as HTMLElement;
    const emptyEl = doc.querySelector('.empty-val') as HTMLElement;

    expect(markEl.getAttribute('data-vtop-privacy-wrapped')).toBe('true');
    expect(markEl.querySelector('[data-vtop-privacy-content="true"]')?.textContent).toBe('48/50');
    expect(emptyEl.querySelector('[data-vtop-privacy-eye="true"]')).toBeNull();

    const markEye = markEl.querySelector('[data-vtop-privacy-eye="true"]') as HTMLButtonElement;
    const gradeEye = gradeEl.querySelector('[data-vtop-privacy-eye="true"]') as HTMLButtonElement;
    expect(markEye).not.toBeNull();
    expect(gradeEye).not.toBeNull();
    expect(markEye.getAttribute('aria-pressed')).toBe('false');

    // Click eye button for markEl ONLY -> reveals markEl, leaves gradeEl masked and global privacy ON
    markEye.click();
    expect(doc.documentElement.dataset.vtopPrivacy).toBe('true');
    expect(markEl.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    expect(markEye.getAttribute('aria-pressed')).toBe('true');
    expect(gradeEl.getAttribute('data-vtop-privacy-peeked')).toBeNull();

    // Re-running applyPrivacyMode preserves per-item revealed state and does not duplicate eye buttons
    applyPrivacyMode(
      doc,
      { enabled: true, peek: false, includeIdentity: false },
      adapter,
    );
    expect(markEl.querySelectorAll('[data-vtop-privacy-eye="true"]')).toHaveLength(1);
    expect(markEl.getAttribute('data-vtop-privacy-peeked')).toBe('true');

    // Click again re-hides markEl
    markEye.click();
    expect(markEl.getAttribute('data-vtop-privacy-peeked')).toBeNull();
    expect(markEye.getAttribute('aria-pressed')).toBe('false');

    // Disabling Privacy Mode cleanly unwraps nodes and removes eye buttons
    applyPrivacyMode(
      doc,
      { enabled: false, peek: false, includeIdentity: false },
      adapter,
    );
    expect(doc.querySelectorAll('[data-vtop-privacy-eye="true"]')).toHaveLength(0);
    expect(doc.querySelectorAll('[data-vtop-privacy-wrapped="true"]')).toHaveLength(0);
    expect(markEl.querySelector('output')?.textContent).toBe('48/50');
  });

  it('injects ONE row-level eye toggle in a dedicated Marks column + Show All/Hide All toggle and keeps Grade History row toggles cleanly synced', () => {
    const marksDoc = makeDoc(marksHtml);
    applyPrivacyMode(
      marksDoc,
      { enabled: true, peek: false, includeIdentity: false },
      vitapAdapter,
    );

    // Each nested marks table gets a matching <th> in header row and <td> after Remark per assessment row
    const nestedHeaders = marksDoc.querySelectorAll(
      '#studentMarkView .tableHeader-level1',
    );
    expect(nestedHeaders).toHaveLength(2);
    for (const hdr of nestedHeaders) {
      expect(hdr.lastElementChild?.tagName).toBe('TH');
      expect(
        hdr.lastElementChild?.getAttribute('data-vtop-privacy-col'),
      ).toBe('true');
    }

    const markEyes = marksDoc.querySelectorAll('[data-vtop-privacy-eye="true"]');
    expect(markEyes).toHaveLength(3);

    const rows = marksDoc.querySelectorAll('#studentMarkView .tableContent-level1');
    const row1Weightage = rows[0]?.querySelector('td:nth-child(7)') as HTMLElement;
    const row1EyeCol = rows[0]?.lastElementChild as HTMLElement;
    expect(row1Weightage.querySelector('[data-vtop-privacy-eye="true"]')).toBeNull();
    expect(row1EyeCol.tagName).toBe('TD');
    expect(row1EyeCol.getAttribute('data-vtop-privacy-col')).toBe('true');
    expect(row1EyeCol.querySelector('[data-vtop-privacy-eye="true"]')).not.toBeNull();

    // Clicking row 1's dedicated eye toggles BOTH Scored Mark & Weightage Mark in row 1 only
    const row1Scored = rows[0]?.querySelector('td:nth-child(6)') as HTMLElement;
    const row2Scored = rows[1]?.querySelector('td:nth-child(6)') as HTMLElement;
    (markEyes[0] as HTMLButtonElement).click();
    expect(row1Scored.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    expect(row1Weightage.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    expect(row2Scored.getAttribute('data-vtop-privacy-peeked')).toBeNull();

    // Show All / Hide All toolbar appears above Course Mode area and stays synced with row eyes
    const toggleAllBtn = marksDoc.querySelector(
      '#studentMarkView [data-vtop-privacy-toggle-all="true"]',
    ) as HTMLButtonElement;
    expect(toggleAllBtn).not.toBeNull();
    expect(toggleAllBtn.textContent).toBe('Show All');

    // Click remaining two row eyes manually -> Show All flips automatically to Hide All
    (markEyes[1] as HTMLButtonElement).click();
    (markEyes[2] as HTMLButtonElement).click();
    expect(toggleAllBtn.textContent).toBe('Hide All');

    // Click Hide All -> hides ALL rows and flips back to Show All
    toggleAllBtn.click();
    expect(toggleAllBtn.textContent).toBe('Show All');
    expect(row1Scored.getAttribute('data-vtop-privacy-peeked')).toBeNull();
    expect(row2Scored.getAttribute('data-vtop-privacy-peeked')).toBeNull();
    expect(markEyes[0]?.getAttribute('aria-pressed')).toBe('false');

    // Click Show All -> reveals ALL rows and sets all row eyes aria-pressed="true"
    toggleAllBtn.click();
    expect(toggleAllBtn.textContent).toBe('Hide All');
    expect(row1Scored.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    expect(row2Scored.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    expect(markEyes[2]?.getAttribute('aria-pressed')).toBe('true');

    // Disabling Privacy Mode cleanly removes dedicated columns, eyes, course toggles, and Show All toolbar
    applyPrivacyMode(
      marksDoc,
      { enabled: false, peek: false, includeIdentity: false },
      vitapAdapter,
    );
    expect(marksDoc.querySelectorAll('[data-vtop-privacy-col="true"]')).toHaveLength(0);
    expect(marksDoc.querySelectorAll('[data-vtop-privacy-course-toggle="true"]')).toHaveLength(0);
    expect(marksDoc.querySelectorAll('[data-vtop-privacy-toolbar="true"]')).toHaveLength(0);
    expect(marksDoc.querySelectorAll('[data-vtop-privacy-eye="true"]')).toHaveLength(0);

    // Per-course Show All / Hide All toggles + capture-phase Show All work even when early attributes ran first or native form stops propagation
    const marksDoc2 = makeDoc(marksHtml);
    applyEarlyPrivacyAttributes(marksDoc2, true, false);
    applyPrivacyMode(
      marksDoc2,
      { enabled: true, peek: false, includeIdentity: false },
      vitapAdapter,
    );
    const markForm2 = marksDoc2.querySelector('#studentMarkView')!;
    markForm2.addEventListener('click', (e) => e.stopPropagation());

    const courseToggles = marksDoc2.querySelectorAll(
      '#studentMarkView [data-vtop-privacy-course-toggle="true"]',
    );
    expect(courseToggles).toHaveLength(2);
    const course1Toggle = courseToggles[0] as HTMLButtonElement;
    const course2Toggle = courseToggles[1] as HTMLButtonElement;
    const globalToggle2 = marksDoc2.querySelector(
      '#studentMarkView [data-vtop-privacy-toggle-all="true"]',
    ) as HTMLButtonElement;

    const rows2 = marksDoc2.querySelectorAll('#studentMarkView .tableContent-level1');
    const c1Row1Scored = rows2[0]?.querySelector('td:nth-child(6)') as HTMLElement;
    const c1Row2Scored = rows2[1]?.querySelector('td:nth-child(6)') as HTMLElement;
    const c2Row1Scored = rows2[2]?.querySelector('td:nth-child(6)') as HTMLElement;

    // Click Course 1 Show All -> reveals ONLY Course 1 rows
    course1Toggle.click();
    expect(course1Toggle.textContent).toBe('Hide All');
    expect(course2Toggle.textContent).toBe('Show All');
    expect(globalToggle2.textContent).toBe('Show All');
    expect(c1Row1Scored.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    expect(c1Row2Scored.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    expect(c2Row1Scored.getAttribute('data-vtop-privacy-peeked')).toBeNull();

    // Click Course 2 Show All -> reveals Course 2 AND auto-syncs global button to Hide All
    course2Toggle.click();
    expect(course2Toggle.textContent).toBe('Hide All');
    expect(c2Row1Scored.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    expect(globalToggle2.textContent).toBe('Hide All');

    // Click Course 1 Hide All -> hides Course 1 ONLY, keeps Course 2 revealed, flips global to Show All
    course1Toggle.click();
    expect(course1Toggle.textContent).toBe('Show All');
    expect(c1Row1Scored.getAttribute('data-vtop-privacy-peeked')).toBeNull();
    expect(c2Row1Scored.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    expect(course2Toggle.textContent).toBe('Hide All');
    expect(globalToggle2.textContent).toBe('Show All');

    // Click Global Show All -> reveals everything and sets both course toggles to Hide All
    globalToggle2.click();
    expect(globalToggle2.textContent).toBe('Hide All');
    expect(course1Toggle.textContent).toBe('Hide All');
    expect(course2Toggle.textContent).toBe('Hide All');
    expect(c1Row1Scored.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    expect(c2Row1Scored.getAttribute('data-vtop-privacy-peeked')).toBe('true');

    const gradeDoc = makeDoc(gradeHistoryHtml);
    applyPrivacyMode(
      gradeDoc,
      { enabled: true, peek: false, includeIdentity: false },
      vitapAdapter,
    );

    // 12 Effective Grades rows + 1 detail row + 1 CGPA Details summary row = 14 row-level eye buttons
    expect(
      gradeDoc.querySelectorAll('[data-vtop-privacy-eye="true"]'),
    ).toHaveLength(14);

    // Clicking the CGPA summary row's eye reveals Credits & CGPA together
    const cgpaRow = gradeDoc.querySelector('#studentGradeView .box table.table tbody tr') as HTMLElement;
    const cgpaEye = cgpaRow.querySelector('[data-vtop-privacy-eye="true"]') as HTMLButtonElement;
    expect(cgpaEye).not.toBeNull();
    cgpaEye.click();
    const cgpaCells = cgpaRow.querySelectorAll('td');
    expect(cgpaCells[0]?.getAttribute('data-vtop-privacy-peeked')).toBe('true');
    expect(cgpaCells[2]?.getAttribute('data-vtop-privacy-peeked')).toBe('true');

    // SVG eye buttons keep cell textContent clean so grade-history parser still pulls 7.53 CGPA!
    const parsed = parseGradeHistory(gradeDoc);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.cgpa).toBe(7.53);
      expect(parsed.data.gradedCredits).toBe(40);
    }
  });

  it('keeps Grade History privacy masks idempotent without triggering a MutationObserver loop', async () => {
    vi.useFakeTimers();
    try {
      const gradeDoc = makeDoc(gradeHistoryHtml);
      let routeCalls = 0;

      const router = startVtopRouter({
        doc: gradeDoc,
        adapter: vitapAdapter,
        debounceMs: 30,
        onRouteChange: () => {
          routeCalls += 1;
          applyPrivacyMode(
            gradeDoc,
            { enabled: true, peek: false, includeIdentity: false },
            vitapAdapter,
          );
        },
      });

      expect(routeCalls).toBe(1);
      await vi.advanceTimersByTimeAsync(300);
      expect(routeCalls).toBe(1);

      const cgpaCell = gradeDoc.querySelector(
        '#studentGradeView .box table.table tbody tr td',
      ) as HTMLElement;
      const contentBefore = cgpaCell.querySelector('[data-vtop-privacy-content="true"]');
      const cgpaEye = gradeDoc.querySelector(
        '#studentGradeView .box table.table tbody tr [data-vtop-privacy-eye="true"]',
      ) as HTMLButtonElement;
      cgpaEye.click();
      expect(cgpaCell.getAttribute('data-vtop-privacy-peeked')).toBe('true');

      // Re-evaluating privacy mode preserves the existing content node and peeked state cleanly.
      applyPrivacyMode(
        gradeDoc,
        { enabled: true, peek: false, includeIdentity: false },
        vitapAdapter,
      );
      await vi.advanceTimersByTimeAsync(300);
      expect(routeCalls).toBe(1);
      expect(cgpaCell.querySelector('[data-vtop-privacy-content="true"]')).toBe(
        contentBefore,
      );
      expect(cgpaCell.getAttribute('data-vtop-privacy-peeked')).toBe('true');

      // Toggling privacy off inside router.suppress must not spuriously re-trigger routes either.
      router.suppress(() => {
        applyPrivacyMode(
          gradeDoc,
          { enabled: false, peek: false, includeIdentity: false },
          vitapAdapter,
        );
      });
      await vi.advanceTimersByTimeAsync(200);
      expect(routeCalls).toBe(1);

      router.stop();
    } finally {
      vi.useRealTimers();
    }
  });

  it('enforces Light Mode parity on Outing pages (no forced dark when OFF), tags data-vh-weekend-table cleanly without empty form card, and styles login reCAPTCHA/addons/autofill', async () => {
    vi.useFakeTimers();
    try {
      document.head.innerHTML = '';
      document.body.innerHTML = `
        <form id="logoutForm1" action="/vtop/logout"></form>
        <div id="core-container">
          <div id="b5-pagewrapper">
            <h3>Weekend Outing Request</h3>
            <form id="emptyFosteredForm" action="/vtop/weekend"></form>
            <form id="weekendOutingForm">
              <table id="weekendTable">
                <tbody>
                  <tr>
                    <td>Choose place of visit*</td>
                    <td><select name="place"><option>Vijayawada</option></select></td>
                  </tr>
                  <tr>
                    <td>Date*</td>
                    <td><br /><input type="date" name="date" /></td>
                  </tr>
                  <tr>
                    <td>Choose Time:*</td>
                    <td><input type="text" name="time" value="10:00 AM" /></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td><button type="submit">SUBMIT</button></td>
                  </tr>
                </tbody>
              </table>
            </form>
            <div class="ls-wrap">
              <div class="ls-grid"></div>
            </div>
          </div>
        </div>
      `;

      let routeCalls = 0;
      const router = startVtopRouter({
        doc: document,
        adapter: vitapAdapter,
        debounceMs: 30,
        onRouteChange: () => {
          routeCalls += 1;
          applyDarkMode(document, false);
        },
      });

      expect(routeCalls).toBe(1);
      applyDarkMode(document, false);
      await vi.advanceTimersByTimeAsync(200);
      expect(routeCalls).toBe(1);

      expect(document.documentElement.dataset.vtopDark).toBeUndefined();
      const emptyForm = document.querySelector('#emptyFosteredForm') as HTMLElement;
      const weekendForm = document.querySelector('#weekendOutingForm') as HTMLElement;
      const weekendTable = document.querySelector('#weekendTable') as HTMLElement;
      const logoutForm = document.querySelector('#logoutForm1') as HTMLElement;
      const pageWrapper = document.querySelector('#b5-pagewrapper') as HTMLElement;
      const coreContainer = document.querySelector('#core-container') as HTMLElement;

      expect(emptyForm.getAttribute('data-vh-weekend-table')).toBeNull();
      expect(emptyForm.getAttribute('data-vh-weekend-shell')).toBe('true');
      expect(weekendForm.getAttribute('data-vh-weekend-shell')).toBe('true');
      expect(weekendTable.getAttribute('data-vh-weekend-table')).toBe('true');
      expect(logoutForm.getAttribute('data-vh-weekend-table')).toBeNull();
      expect(pageWrapper.getAttribute('data-vh-outing-surface')).toBe('true');
      expect(coreContainer.getAttribute('data-vh-outing-surface')).toBe('true');

      const darkStyleCss =
        document.querySelector('style[data-vtop-helper-style="dark"]')?.textContent ?? '';
      // Light mode defaults come first for Outing & Weekend Outing table card; empty/shell forms get zero card styling
      expect(darkStyleCss).toContain('#f8fafc');
      expect(darkStyleCss).toContain('#0f172a');
      expect(darkStyleCss).toContain('[data-vh-weekend-shell="true"]');
      expect(darkStyleCss).toContain('[data-vh-weekend-table="true"]');
      expect(darkStyleCss).toContain('[data-vh-weekend-table="true"] td br');
      expect(darkStyleCss).toContain('html[data-vtop-dark="true"] .ls-wrap');
      expect(darkStyleCss).toContain('html[data-vtop-dark="true"] [data-vh-outing-surface="true"]');
      expect(darkStyleCss).toContain('html[data-vtop-dark="true"] body #core-container table[data-vh-weekend-table="true"]');
      expect(darkStyleCss).toContain('grid-template-columns: repeat(2, minmax(0, 1fr))');
      expect(darkStyleCss).toContain('max-width: 780px');

      // Enabling Dark Mode must NOT stamp data-vtop-dark-surface="cell" on <td> inside Weekend Outing table
      const weekendTd = weekendTable.querySelector('td') as HTMLElement;
      weekendTd.style.backgroundColor = 'rgb(240, 240, 240)';
      applyDarkMode(document, true);
      expect(weekendTd.getAttribute('data-vtop-dark-surface')).toBeNull();

      // Login page Dark Mode: separate :-webkit-autofill and :autofill rule blocks, zero :-moz-autofill
      expect(darkStyleCss).toContain('.input-group-text');
      expect(darkStyleCss).toContain('.input-group-addon');
      expect(darkStyleCss).not.toContain(':-moz-autofill');
      expect(darkStyleCss).toMatch(
        /html\[data-vtop-dark="true"\] input:-webkit-autofill[^{]*\{[^}]*box-shadow:\s*0 0 0 1000px #0f172a inset !important;[^}]*background-color:\s*#0f172a !important;[^}]*background-image:\s*none !important;[^}]*-webkit-text-fill-color:\s*#f1f5f9 !important;[^}]*color:\s*#f1f5f9 !important;[^}]*caret-color:\s*#f1f5f9 !important;[^}]*transition:\s*background-color 99999s ease-in-out 0s;/,
      );
      expect(darkStyleCss).toMatch(
        /html\[data-vtop-dark="true"\] input:autofill[^{]*\{[^}]*box-shadow:\s*0 0 0 1000px #0f172a inset !important;[^}]*background-color:\s*#0f172a !important;[^}]*background-image:\s*none !important;[^}]*-webkit-text-fill-color:\s*#f1f5f9 !important;[^}]*color:\s*#f1f5f9 !important;[^}]*caret-color:\s*#f1f5f9 !important;[^}]*transition:\s*background-color 99999s ease-in-out 0s;/,
      );

      // Login page CAPTCHA: .g-recaptcha, .grecaptcha-badge & iframe reCAPTCHA containment scoped strictly to reCAPTCHA, #captchaBlock img protected
      expect(darkStyleCss).toContain('.card:has(.g-recaptcha)');
      expect(darkStyleCss).toContain('.card:has(iframe[src*="recaptcha" i])');
      expect(darkStyleCss).toContain('.card-body:has(.g-recaptcha)');
      expect(darkStyleCss).toContain('.g-recaptcha');
      expect(darkStyleCss).toContain('.grecaptcha-badge');
      expect(darkStyleCss).toContain('iframe[src*="recaptcha" i]');
      expect(darkStyleCss).toContain('iframe[title*="recaptcha" i]');
      expect(darkStyleCss).toContain('[data-vh-hidden-recaptcha="true"]');
      expect(darkStyleCss).toContain('visibility: hidden !important;');
      expect(darkStyleCss).toContain('width: min(304px, 100%) !important;');
      expect(darkStyleCss).toContain('container-type: inline-size;');
      expect(darkStyleCss).toContain('@container (max-width: 310px)');
      expect(darkStyleCss).not.toMatch(/#captchaBlock,\s*\.g-recaptcha/);
      expect(darkStyleCss).toContain('#captchaBlock img');
      expect(darkStyleCss).toContain('img[alt*="captcha" i]');
      expect(darkStyleCss).toContain('img[src^="data:image"]');
      expect(darkStyleCss).toContain('.form-control:not(img)');
      expect(darkStyleCss).toContain('display: inline-block !important;');
      expect(darkStyleCss).toContain('background: transparent !important;');

      // Sanitizer leaves #captchaBlock and its <img> untouched in Dark Mode
      const captchaBlock = document.createElement('div');
      captchaBlock.id = 'captchaBlock';
      captchaBlock.style.backgroundColor = 'rgb(255, 255, 255)';
      const captchaImg = document.createElement('img');
      captchaImg.className = 'form-control img-fluid bg-light';
      captchaImg.alt = 'vtopCaptcha';
      captchaImg.src = 'data:image/png;base64,AAA';
      captchaBlock.appendChild(captchaImg);
      pageWrapper.appendChild(captchaBlock);
      applyDarkMode(document, true);
      expect(captchaBlock.getAttribute('data-vtop-dark-surface')).toBeNull();
      expect(captchaImg.getAttribute('data-vtop-dark-surface')).toBeNull();
      captchaBlock.remove();

      // Registered Courses table (.tt-table) uncramping styles work in BOTH Light & Dark modes,
      // align every th & td column dead-straight, and use clean dot typography instead of boxy status pills
      expect(darkStyleCss).toContain('table.tt-table');
      expect(darkStyleCss).toContain('padding: 12px 14px');
      expect(darkStyleCss).toContain('min-width: 240px');
      expect(darkStyleCss).toContain('min-width: 190px');
      expect(darkStyleCss).toContain('white-space: nowrap');
      expect(darkStyleCss).toContain('table.tt-table :is(th, td):last-child');
      expect(darkStyleCss).toContain('table.tt-table td:last-child > :is(span, font)::before');
      expect(darkStyleCss).toContain('#16a34a');
      expect(darkStyleCss).toContain('#dc2626');
      expect(darkStyleCss).toContain('#34d399');
      expect(darkStyleCss).not.toContain('td:last-child > :is(span, font) {\n  display: inline-block !important;\n  padding: 3px 10px');

      // Navigating away / replacing table content strips outing tags cleanly
      weekendTable.textContent = 'Regular Table';
      applyDarkMode(document, false);
      expect(weekendTable.getAttribute('data-vh-weekend-table')).toBeNull();
      expect(weekendForm.getAttribute('data-vh-weekend-shell')).toBeNull();
      expect(emptyForm.getAttribute('data-vh-weekend-shell')).toBeNull();

      pageWrapper.innerHTML = '<div>Regular Page</div>';
      applyDarkMode(document, false);
      expect(pageWrapper.getAttribute('data-vh-outing-surface')).toBeNull();
      expect(coreContainer.getAttribute('data-vh-outing-surface')).toBeNull();
      expect(document.querySelector('[data-vh-weekend-table]')).toBeNull();

      router.stop();
    } finally {
      vi.useRealTimers();
      delete document.documentElement.dataset.vtopDark;
      document.head.innerHTML = '';
      document.body.innerHTML = '';
    }
  });
});
