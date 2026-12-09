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

/* ---------- glass surfaces ---------- */
${S} :is(.card, .modal-content, .dropdown-menu, .popover) {
  background: rgba(16, 24, 44, 0.74) !important;
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  backdrop-filter: blur(16px) saturate(1.4);
  border: 1px solid var(--vh-line) !important;
  border-radius: 14px !important;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45) !important;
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
  padding: 10px 14px !important;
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
