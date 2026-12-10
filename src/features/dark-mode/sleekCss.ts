const S = 'html[data-vtop-dark="true"]';
const CONTAINERS =
  ':is(#core-container, #b3wrapper, #b5wrapper, #page-wrapper, #b5-pagewrapper, #main-section)';
const NAV = 'nav#vtopHeader#vtopHeader';
const T = `${S} ${CONTAINERS} table:has(th):not(#timeTableStyle)`;
const NOFILL = ':not([bgcolor]):not([style*="background"])';

export const SLEEK_CSS = `
${S} {
  --vh-ink: #080d1a;
  --vh-glass: rgba(16, 24, 44, 0.66);
  --vh-line: rgba(148, 163, 184, 0.16);
  --vh-chalk: #e8edf7;
  --vh-mute: #8f9cb7;
  --vh-lagoon: #46c4b8;
  --vh-marigold: #f4ae42;
  --vh-moss: #5fc58a;
  --vh-signal: #ef6a64;
  color-scheme: dark;
  scrollbar-width: thin;
  scrollbar-color: #2b3a5c transparent;
  background:
    radial-gradient(900px 520px at 6% -8%, rgba(70, 196, 184, 0.17), transparent 62%),
    radial-gradient(820px 560px at 98% 2%, rgba(120, 110, 255, 0.15), transparent 62%),
    radial-gradient(900px 620px at 50% 115%, rgba(244, 174, 66, 0.07), transparent 62%),
    var(--vh-ink) !important;
  background-attachment: fixed !important;
}
${S} body, ${S} ${CONTAINERS} { background: transparent !important; }
${S} ::selection { background: rgba(70, 196, 184, 0.35); color: #fff; }

/* ---------- glossy translucent top bar ---------- */
${S} ${NAV} {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.025) 48%, rgba(255, 255, 255, 0) 100%),
    rgba(9, 14, 30, 0.55) !important;
  -webkit-backdrop-filter: blur(18px) saturate(1.7);
  backdrop-filter: blur(18px) saturate(1.7);
  border-bottom: 1px solid rgba(255, 255, 255, 0.07) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.13), 0 10px 32px rgba(0, 0, 0, 0.38) !important;
}
${S} ${NAV} .nav-link, ${S} ${NAV} a {
  border-radius: 10px;
  transition: background 150ms ease, color 150ms ease;
}
${S} ${NAV} .nav-link:hover { background: rgba(255, 255, 255, 0.08) !important; }

/* ---------- surfaces (no backdrop-filter/transform on page cards so nested .modal stays above .modal-backdrop) ---------- */
${S} :is(.card, .panel, .box) {
  background: rgba(16, 24, 44, 0.86) !important;
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
  transform: none !important;
  filter: none !important;
  isolation: auto !important;
  z-index: auto !important;
  border: 1px solid var(--vh-line) !important;
  border-radius: 14px !important;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45) !important;
}
${S} .modal-content {
  background: rgba(15, 23, 42, 0.96) !important;
  border: 1px solid rgba(148, 163, 184, 0.22) !important;
  border-radius: 14px !important;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65) !important;
}
${S} :is(.dropdown-menu:not(#sidePanel .dropdown-menu), .popover) {
  background: rgba(16, 24, 44, 0.88) !important;
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  backdrop-filter: blur(16px) saturate(1.4);
  border: 1px solid var(--vh-line) !important;
  border-radius: 14px !important;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45) !important;
}
${S} ${CONTAINERS} :is(.card-body, .box-body, .panel-body):not(.ls-wrap *):not(.table-responsive) {
  padding: 20px 24px !important;
  box-sizing: border-box !important;
  transform: none !important;
  filter: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
${S} ${CONTAINERS} :is(.card, .card-body, .box, .box-body, .panel, .panel-body):has(table, .fixedTableContainer, .table-responsive):not(.ls-wrap *):not(:has(.g-recaptcha)):not(:has(embed, object[type*="pdf" i], iframe[src*="pdf" i])) {
  display: block !important;
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}
${S} ${CONTAINERS} :is(.box, .card, .panel) :is(.box-body, .card-body, .panel-body).table-responsive:not([data-vh-original-hidden="true"]),
${S} ${CONTAINERS} :is(.box-body, .card-body, .panel-body) :is(.table-responsive, .fixedTableContainer):not([data-vh-original-hidden="true"]) {
  display: block !important;
  width: 100% !important;
  max-width: 100% !important;
  padding: 0 !important;
  margin: 12px 0 0 !important;
  overflow-x: auto !important;
  background: transparent !important;
  box-shadow: none !important;
  border-radius: 10px !important;
  box-sizing: border-box !important;
}
${S} ${CONTAINERS} :is(.card-header, .panel-heading, .box-header):not(.ls-wrap *) {
  padding: 14px 20px !important;
  border-radius: 13px 13px 0 0 !important;
}
${S} ${CONTAINERS} :is(.card, .panel, .box) :is(.row, .form-group):not(.ls-wrap *):not(.bootstrap3-iso *) {
  row-gap: 10px;
  align-items: center;
}
${S} ${CONTAINERS} :is(.card, .panel, .box) :is(.row, .d-flex):has(> table, > .fixedTableContainer, > .table-responsive, > [class*="col-xs-"], > form[action*="CreditDistribution" i]):not(.ls-wrap *):not(.bootstrap3-iso *) {
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  width: 100% !important;
  max-width: 100% !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
}
${S} #page-wrapper.bootstrap3-iso .row:not(:has(> embed, > object[type*="pdf" i], > iframe[src*="pdf" i], > [class*="col-"] > embed, > [class*="col-"] > iframe[src*="pdf" i])),
${S} .bootstrap3-iso .row:not(:has(> embed, > object[type*="pdf" i], > iframe[src*="pdf" i], > [class*="col-"] > embed, > [class*="col-"] > iframe[src*="pdf" i])) {
  display: block !important;
  clear: both !important;
  width: 100% !important;
  max-width: 100% !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
  box-sizing: border-box !important;
}
${S} #page-wrapper.bootstrap3-iso .col-md-12,
${S} .bootstrap3-iso .col-md-12 {
  width: 100% !important;
  flex: 0 0 100% !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}
${S} #page-wrapper.bootstrap3-iso form,
${S} #studentGradeView {
  display: flow-root !important;
  width: 100% !important;
  max-width: 100% !important;
}
${S} .dropdown-item { border-radius: 8px; }
${S} .dropdown-item:hover, ${S} .dropdown-item:focus { background: rgba(255, 255, 255, 0.08) !important; }

${S} ${CONTAINERS} :is(.form-control:not(img), .form-select, select, textarea,
  input[type="text"], input[type="number"], input[type="password"], input[type="email"],
  input[type="date"], input[type="time"], input[type="search"]) {
  background-color: rgba(255, 255, 255, 0.045) !important;
  border: 1px solid rgba(148, 163, 184, 0.22) !important;
  border-radius: 10px !important;
  color: var(--vh-chalk) !important;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}
${S} ${CONTAINERS} :is(.form-control:not(img), .form-select, select, textarea, input):focus {
  border-color: var(--vh-lagoon) !important;
  box-shadow: 0 0 0 3px rgba(70, 196, 184, 0.22) !important;
  outline: 0;
}
${S} .btn { border-radius: 10px; }

/* ---------- smarter tables ---------- */
${T} {
  border-collapse: separate !important;
  border-spacing: 0 !important;
  border: 1px solid var(--vh-line) !important;
  border-radius: 14px !important;
  background: rgba(14, 22, 40, 0.5) !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.28);
}
${T} :is(th, td) {
  border: 0 !important;
  border-bottom: 1px solid rgba(148, 163, 184, 0.11) !important;
  padding: 12px 14px !important;
  box-shadow: none !important;
  color: var(--vh-chalk) !important;
  font-variant-numeric: tabular-nums;
  vertical-align: middle;
}
${T} th {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.025)) !important;
  color: #aebbd2 !important;
  font-size: 12.5px !important;
  font-weight: 600 !important;
  letter-spacing: 0.02em;
}
${T} td${NOFILL} { background: transparent !important; }
${T} tbody tr:nth-child(even) > td${NOFILL} { background: rgba(255, 255, 255, 0.025) !important; }
${T} tbody tr:hover > td${NOFILL} { background: rgba(70, 196, 184, 0.10) !important; }
${T} > :last-child > tr:last-child > :is(th, td) { border-bottom: 0 !important; }
${T} > :first-child > tr:first-child > :first-child { border-top-left-radius: 13px; }
${T} > :first-child > tr:first-child > :last-child { border-top-right-radius: 13px; }
${T} > :last-child > tr:last-child > :first-child { border-bottom-left-radius: 13px; }
${T} > :last-child > tr:last-child > :last-child { border-bottom-right-radius: 13px; }
`;
