const D = 'html[data-vtop-dark="true"]';
const SERIF =
  '"Iowan Old Style", "Palatino Linotype", Palatino, "Noto Serif", "DejaVu Serif", Georgia, serif';

export const OUTING_CSS = `
/* ---------- Hostel Leave Outings: Light Mode defaults ---------- */
#core-container[data-vh-outing-surface="true"],
#b5-pagewrapper[data-vh-outing-surface="true"],
#page-wrapper[data-vh-outing-surface="true"],
#main-section[data-vh-outing-surface="true"],
#core-container:has(.ls-wrap),
#b5-pagewrapper:has(.ls-wrap),
#page-wrapper:has(.ls-wrap) {
  background: #f8fafc !important;
  background-image: none !important;
  color: #0f172a !important;
}

.ls-wrap {
  --vh-outing-ink: #f8fafc;
  --vh-outing-card: #ffffff;
  --vh-outing-line: #e2e8f0;
  --vh-outing-chalk: #0f172a;
  --vh-outing-mute: #475569;
  --vh-outing-lagoon: #0d9488;
  --vh-outing-marigold: #d97706;
  --vh-outing-moss: #16a34a;
  --vh-outing-signal: #dc2626;
  display: flex !important;
  flex-direction: column;
  max-width: 940px !important;
  margin: 0 auto !important;
  padding: 32px 20px 64px !important;
  color: var(--vh-outing-chalk) !important;
}

.ls-wrap > * { order: 7; }

.ls-wrap .ls-title {
  order: 1;
  font-family: ${SERIF} !important;
  font-size: 32px !important;
  font-weight: 600 !important;
  letter-spacing: -0.015em;
  text-align: left !important;
  color: var(--vh-outing-chalk) !important;
  margin: 0 0 24px !important;
}

/* ---------- gate passes ---------- */
.ls-wrap .ls-grid {
  order: 2;
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px !important;
  margin: 0 0 44px !important;
}

.ls-wrap .ls-card {
  --acc: var(--vh-outing-lagoon);
  --acc-soft: rgba(13, 148, 136, 0.08);
  --acc-line: rgba(13, 148, 136, 0.38);
  --acc-wash: rgba(13, 148, 136, 0.12);
  --acc-glow: rgba(13, 148, 136, 0.14);
  --stub: 68px;
  position: relative;
  display: grid !important;
  flex-direction: row !important;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto auto auto var(--stub);
  grid-template-areas: "ring" "title" "chips" "stub";
  row-gap: 12px;
  align-items: start;
  justify-items: start;
  width: auto !important;
  height: auto !important;
  min-height: 250px !important;
  margin: 0 !important;
  padding: 26px 26px 0 !important;
  text-align: left !important;
  color: var(--vh-outing-chalk) !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 20px !important;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06) !important;
  overflow: hidden;
  cursor: pointer;
  font-family: inherit;
  background:
    repeating-linear-gradient(90deg, rgba(15, 23, 42, 0.16) 0 6px, transparent 6px 12px)
      24px calc(100% - var(--stub)) / calc(100% - 48px) 1px no-repeat,
    radial-gradient(120% 90% at 0% 0%, var(--acc-wash), transparent 62%),
    #ffffff !important;
  -webkit-mask:
    radial-gradient(circle 11px at 0 calc(100% - 69px), #0000 96%, #000) left / 51% 100% no-repeat,
    radial-gradient(circle 11px at 100% calc(100% - 69px), #0000 96%, #000) right / 51% 100% no-repeat;
  mask:
    radial-gradient(circle 11px at 0 calc(100% - 69px), #0000 96%, #000) left / 51% 100% no-repeat,
    radial-gradient(circle 11px at 100% calc(100% - 69px), #0000 96%, #000) right / 51% 100% no-repeat;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.ls-wrap .ls-card.sun {
  --acc: var(--vh-outing-marigold);
  --acc-soft: rgba(217, 119, 6, 0.09);
  --acc-line: rgba(217, 119, 6, 0.38);
  --acc-wash: rgba(217, 119, 6, 0.13);
  --acc-glow: rgba(217, 119, 6, 0.16);
}

.ls-wrap .ls-card:hover { border-color: var(--acc-line) !important; }
.ls-wrap .ls-card:focus-visible { outline: 2px solid var(--acc); outline-offset: -5px; }

.ls-wrap .ls-card::before, .ls-wrap .ls-card::after,
.ls-wrap .ls-top::before, .ls-wrap .ls-top::after,
.ls-wrap .ls-body::before, .ls-wrap .ls-body::after {
  content: none !important;
  display: none !important;
}

.ls-wrap .ls-top {
  grid-area: ring;
  display: block !important;
  position: static !important;
  height: auto !important;
  min-height: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
  background: none !important;
}

.ls-wrap .ls-ring {
  position: static !important;
  transform: none !important;
  margin: 0 !important;
  width: 66px !important;
  height: 66px !important;
  display: flex !important;
  align-items: center;
  justify-content: center;
  font-size: 30px !important;
  line-height: 1;
  border-radius: 20px !important;
  color: var(--acc) !important;
  background: linear-gradient(145deg, var(--acc-wash), var(--acc-soft)) !important;
  border: 1px solid var(--acc-line) !important;
  box-shadow: 0 6px 20px var(--acc-glow) !important;
}

.ls-wrap .ls-body { display: contents !important; }

.ls-wrap .ls-body h2 {
  grid-area: title;
  margin: 6px 0 0 !important;
  font-family: ${SERIF} !important;
  font-size: 27px !important;
  font-weight: 600 !important;
  line-height: 1.1;
  letter-spacing: -0.01em;
  text-align: left !important;
  color: var(--vh-outing-chalk) !important;
}

.ls-wrap .ls-chips {
  grid-area: chips;
  display: flex !important;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-start !important;
  margin: 0 0 22px !important;
}

.ls-wrap .ls-chip {
  padding: 3px 10px !important;
  border-radius: 999px !important;
  font-size: 12px !important;
  color: #334155 !important;
  background: #f1f5f9 !important;
  border: 1px solid #e2e8f0 !important;
}

.ls-wrap .ls-cta {
  grid-area: stub;
  justify-self: stretch;
  display: flex !important;
  align-items: center;
  box-sizing: border-box;
  width: auto !important;
  height: var(--stub) !important;
  margin: 0 -26px !important;
  padding: 0 26px !important;
  border-radius: 0 !important;
  font-size: 15px !important;
  font-weight: 700 !important;
  color: var(--acc) !important;
  background: var(--acc-soft) !important;
  transition: background 150ms ease, color 150ms ease;
}

.ls-wrap .ls-card:hover .ls-cta {
  background: var(--acc) !important;
  color: #ffffff !important;
}

/* ---------- history: both lists, always visible ---------- */
.ls-wrap .ls-tabs { display: contents !important; }

.ls-wrap .ls-tab {
  display: flex !important;
  align-items: center;
  gap: 10px;
  margin: 0 0 14px !important;
  padding: 0 !important;
  background: none !important;
  border: 0 !important;
  border-radius: 0 !important;
  font-family: ${SERIF} !important;
  font-size: 21px !important;
  font-weight: 600 !important;
  color: var(--vh-outing-chalk) !important;
  text-align: left;
  pointer-events: none;
  cursor: default;
}

.ls-wrap #tab-out { order: 3; }
.ls-wrap #panel-out { order: 4; display: block !important; }
.ls-wrap #tab-vac { order: 5; margin-top: 34px !important; }
.ls-wrap #panel-vac { order: 6; display: block !important; }

.ls-wrap .ls-count {
  min-width: 24px;
  padding: 1px 9px !important;
  text-align: center;
  border-radius: 999px !important;
  background: #f1f5f9 !important;
  color: #334155 !important;
  font-family: inherit;
  font-size: 12.5px !important;
  font-weight: 700 !important;
  font-variant-numeric: tabular-nums;
}

.ls-wrap .ls-panel {
  max-height: none !important;
  height: auto !important;
  margin: 0 !important;
  padding: 0 !important;
  overflow: hidden !important;
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 16px !important;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05) !important;
}

.ls-wrap .ls-req {
  display: grid !important;
  grid-template-columns: minmax(0, 1fr) auto auto !important;
  grid-template-rows: auto !important;
  grid-auto-flow: row !important;
  align-items: center !important;
  column-gap: 24px !important;
  row-gap: 0 !important;
  position: static !important;
  margin: 0 !important;
  padding: 16px 20px !important;
  background: transparent !important;
  box-shadow: none !important;
  border: 0 !important;
  border-bottom: 1px solid #e2e8f0 !important;
  border-radius: 0 !important;
  transition: background 150ms ease;
}

.ls-wrap .ls-req:hover { background: rgba(15, 23, 42, 0.025) !important; }
.ls-wrap .ls-req:last-child { border-bottom: 0 !important; }

.ls-wrap .ls-req > div:first-child {
  grid-column: 1 !important;
  grid-row: 1 !important;
  min-width: 0 !important;
}

.ls-wrap .ls-req b {
  display: inline !important;
  margin-right: 8px;
  font-size: 15px !important;
  font-weight: 600 !important;
  color: var(--vh-outing-chalk) !important;
}

.ls-wrap .ls-req small {
  font-size: 12.5px !important;
  color: var(--vh-outing-mute) !important;
}

.ls-wrap .ls-req small:not(.ls-when) { display: inline !important; }
.ls-wrap .ls-req small.ls-when { display: block !important; margin-top: 3px !important; }
.ls-wrap .ls-req br { display: none !important; }

.ls-wrap .ls-pill {
  grid-column: 3 !important;
  grid-row: 1 !important;
  justify-self: end !important;
  position: static !important;
  inset: auto !important;
  transform: none !important;
  margin: 0 !important;
  white-space: nowrap;
  padding: 3px 10px !important;
  border-radius: 999px !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  background: rgba(217, 119, 6, 0.1) !important;
  color: var(--vh-outing-marigold) !important;
  border: 1px solid rgba(217, 119, 6, 0.25) !important;
}

.ls-wrap .ls-pill.ok {
  background: rgba(22, 163, 74, 0.1) !important;
  color: var(--vh-outing-moss) !important;
  border-color: rgba(22, 163, 74, 0.25) !important;
}

.ls-wrap .ls-pill.bad {
  background: rgba(220, 38, 38, 0.1) !important;
  color: var(--vh-outing-signal) !important;
  border-color: rgba(220, 38, 38, 0.25) !important;
}

.ls-wrap .ls-steps {
  grid-column: 2 !important;
  grid-row: 1 !important;
  position: static !important;
  inset: auto !important;
  transform: none !important;
  margin: 0 !important;
  width: auto !important;
  display: flex !important;
  align-items: center;
  gap: 8px;
}

.ls-wrap .ls-step {
  display: inline-flex !important;
  align-items: center;
  gap: 6px;
  padding: 0 !important;
  border: 0 !important;
  background: transparent !important;
  color: #64748b !important;
  font-size: 12px !important;
  font-weight: 600 !important;
}

.ls-wrap .ls-step::before {
  content: "";
  width: 9px;
  height: 9px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 2px solid #cbd5e1;
}

.ls-wrap .ls-step.done { color: var(--vh-outing-moss) !important; }
.ls-wrap .ls-step.done::before { background: var(--vh-outing-moss); border-color: var(--vh-outing-moss); }
.ls-wrap .ls-step.active { color: var(--vh-outing-marigold) !important; }
.ls-wrap .ls-step.active::before { border-color: var(--vh-outing-marigold); box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.16); }
.ls-wrap .ls-step.rej { color: var(--vh-outing-signal) !important; }
.ls-wrap .ls-step.rej::before { background: var(--vh-outing-signal); border-color: var(--vh-outing-signal); }

.ls-wrap .ls-line {
  flex: 0 0 26px;
  width: 26px;
  height: 2px !important;
  border-radius: 2px;
  background: #cbd5e1 !important;
}

.ls-wrap .ls-step.done + .ls-line { background: var(--vh-outing-moss) !important; }

.ls-wrap .ls-empty {
  padding: 26px 20px !important;
  text-align: center;
  color: var(--vh-outing-mute) !important;
  background: transparent !important;
  border: 0 !important;
  border-radius: 0 !important;
}

/* ---------- Hostel Leave Outings: Dark Mode overrides ---------- */
${D} [data-vh-outing-surface="true"],
${D} #core-container:has(.ls-wrap),
${D} #b5-pagewrapper:has(.ls-wrap),
${D} #page-wrapper:has(.ls-wrap) {
  background:
    radial-gradient(900px 520px at 6% -8%, rgba(70, 196, 184, 0.16), transparent 62%),
    radial-gradient(820px 560px at 98% 2%, rgba(120, 110, 255, 0.14), transparent 62%),
    #080d1a !important;
  color: #e8edf7 !important;
}

${D} .ls-wrap {
  --vh-outing-ink: #080d1a;
  --vh-outing-card: rgba(14, 22, 42, 0.78);
  --vh-outing-line: rgba(148, 163, 184, 0.16);
  --vh-outing-chalk: #e8edf7;
  --vh-outing-mute: #8f9cb7;
  --vh-outing-lagoon: #46c4b8;
  --vh-outing-marigold: #f4ae42;
  --vh-outing-moss: #5fc58a;
  --vh-outing-signal: #ef6a64;
}

${D} .ls-wrap .ls-card {
  --acc: var(--vh-outing-lagoon);
  --acc-soft: rgba(70, 196, 184, 0.13);
  --acc-line: rgba(70, 196, 184, 0.5);
  --acc-wash: rgba(70, 196, 184, 0.20);
  --acc-glow: rgba(70, 196, 184, 0.38);
  border-color: rgba(255, 255, 255, 0.09) !important;
  box-shadow: none !important;
  background:
    repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.22) 0 6px, transparent 6px 12px)
      24px calc(100% - var(--stub)) / calc(100% - 48px) 1px no-repeat,
    radial-gradient(120% 90% at 0% 0%, var(--acc-wash), transparent 62%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.015)),
    rgba(14, 22, 42, 0.78) !important;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}

${D} .ls-wrap .ls-card.sun {
  --acc: var(--vh-outing-marigold);
  --acc-soft: rgba(244, 174, 66, 0.13);
  --acc-line: rgba(244, 174, 66, 0.5);
  --acc-wash: rgba(244, 174, 66, 0.20);
  --acc-glow: rgba(244, 174, 66, 0.38);
}

${D} .ls-wrap .ls-ring {
  box-shadow: 0 0 38px var(--acc-glow), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
}

${D} .ls-wrap .ls-chip {
  color: #b6c1d6 !important;
  background: rgba(255, 255, 255, 0.05) !important;
  border-color: rgba(255, 255, 255, 0.09) !important;
}

${D} .ls-wrap .ls-cta {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), transparent), var(--acc-soft) !important;
}

${D} .ls-wrap .ls-card:hover .ls-cta {
  background: var(--acc) !important;
  color: #07101d !important;
}

${D} .ls-wrap .ls-count {
  background: rgba(255, 255, 255, 0.08) !important;
  color: #c9d3e6 !important;
}

${D} .ls-wrap .ls-panel {
  background: rgba(14, 22, 42, 0.62) !important;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  border-color: rgba(148, 163, 184, 0.16) !important;
  box-shadow: none !important;
}

${D} .ls-wrap .ls-req {
  border-bottom-color: rgba(148, 163, 184, 0.12) !important;
}

${D} .ls-wrap .ls-req:hover {
  background: rgba(255, 255, 255, 0.03) !important;
}

${D} .ls-wrap .ls-step { color: #66738f !important; }
${D} .ls-wrap .ls-step::before { border-color: #3a4866; }
${D} .ls-wrap .ls-step.active::before { box-shadow: 0 0 0 3px rgba(244, 174, 66, 0.2); }
${D} .ls-wrap .ls-line { background: #2b3855 !important; }

/* ---------- Weekend Outing Request: 2-col card directly on table[data-vh-weekend-table="true"] (Light + Dark) ---------- */
[data-vh-outing-surface="true"]:has([data-vh-weekend-table="true"]) {
  padding-top: 22px !important;
  overflow: visible !important;
}

[data-vh-outing-surface="true"]:has([data-vh-weekend-table="true"]) :is(
  form[data-vh-weekend-shell="true"],
  [data-vh-weekend-shell="true"],
  .box,
  .box-info,
  .box-primary,
  .box-default,
  .box-body,
  .card,
  .card-body,
  .panel,
  .panel-body
) {
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
  border: 0 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
  min-height: 0 !important;
  height: auto !important;
}

[data-vh-outing-surface="true"] :is(h1, h2, h3, h4, h5) {
  color: #0f172a !important;
  margin-top: 4px !important;
  margin-bottom: 14px !important;
  line-height: 1.3 !important;
}

html body #core-container table[data-vh-weekend-table="true"] {
  display: block !important;
  max-width: 780px !important;
  width: 100% !important;
  margin: 20px auto !important;
  padding: 24px 28px !important;
  border-radius: 14px !important;
  border: 1px solid #e2e8f0 !important;
  border-collapse: collapse !important;
  background: #ffffff !important;
  background-color: #ffffff !important;
  background-image: none !important;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06) !important;
  color: #0f172a !important;
  box-sizing: border-box !important;
}

html body #core-container table[data-vh-weekend-table="true"] :is(thead, tbody, tr, td, th),
html body #core-container table[data-vh-weekend-table="true"] tbody > tr:nth-of-type(odd),
html body #core-container table[data-vh-weekend-table="true"] tbody > tr:nth-of-type(odd) > td,
html body #core-container table[data-vh-weekend-table="true"] tbody > tr:nth-of-type(even),
html body #core-container table[data-vh-weekend-table="true"] tbody > tr:nth-of-type(even) > td {
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
  border: 0 !important;
  box-shadow: none !important;
}

html body #core-container table[data-vh-weekend-table="true"] tbody {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 16px 22px !important;
  align-items: start !important;
  width: 100% !important;
}

html body #core-container table[data-vh-weekend-table="true"] tbody > tr {
  display: flex !important;
  flex-direction: column !important;
  gap: 6px !important;
  padding: 0 !important;
  margin: 0 !important;
  min-width: 0 !important;
}

html body #core-container table[data-vh-weekend-table="true"] tbody > tr:not(:has(select, input, textarea, button)) {
  display: none !important;
}

html body #core-container table[data-vh-weekend-table="true"] tbody > tr:has(textarea, button[type="submit"], input[type="submit"]),
html body #core-container table[data-vh-weekend-table="true"] tbody > tr:last-child:has(button, input[type="submit"]) {
  grid-column: 1 / -1 !important;
}

html body #core-container table[data-vh-weekend-table="true"] tbody > tr:has(button[type="submit"], input[type="submit"]),
html body #core-container table[data-vh-weekend-table="true"] tbody > tr:last-child:has(button, input[type="submit"]) {
  flex-direction: row !important;
  justify-content: flex-end !important;
  padding-top: 8px !important;
}

html body #core-container table[data-vh-weekend-table="true"] td,
html body #core-container table[data-vh-weekend-table="true"] th {
  display: block !important;
  padding: 0 !important;
  width: 100% !important;
  text-align: left !important;
  color: #334155 !important;
  font-size: 13px !important;
  font-weight: 600 !important;
}

html body #core-container table[data-vh-weekend-table="true"] td:empty,
html body #core-container table[data-vh-weekend-table="true"] td br {
  display: none !important;
}

html body #core-container table[data-vh-weekend-table="true"] td > :is(div, span, center, p):not(.btn-group):not(.input-group) {
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  padding: 0 !important;
  margin: 0 !important;
  width: 100% !important;
  text-align: inherit !important;
  color: inherit !important;
}

html body #core-container table[data-vh-weekend-table="true"] :is(
  select,
  textarea,
  input:not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"])
) {
  width: 100% !important;
  max-width: 100% !important;
  min-width: 0 !important;
  min-height: 40px !important;
  padding: 9px 13px !important;
  border-radius: 10px !important;
  border: 1px solid #cbd5e1 !important;
  background-color: #ffffff !important;
  color: #0f172a !important;
  font-size: 13.5px !important;
  font-weight: 500 !important;
  box-sizing: border-box !important;
}

html body #core-container table[data-vh-weekend-table="true"] :is(input[type="submit"], button[type="submit"]) {
  width: auto !important;
  min-width: 148px !important;
  height: 40px !important;
  padding: 0 24px !important;
  border-radius: 10px !important;
  border: 0 !important;
  background: #0284c7 !important;
  color: #ffffff !important;
  font-size: 13.5px !important;
  font-weight: 700 !important;
  letter-spacing: 0.02em !important;
  cursor: pointer !important;
}

[data-vh-outing-surface="true"] .dataTables_wrapper {
  color: #475569 !important;
  margin-top: 18px !important;
}

[data-vh-outing-surface="true"] .dataTables_wrapper table {
  width: 100% !important;
  border-collapse: separate !important;
  border-spacing: 0 !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 14px !important;
  background: #ffffff !important;
  overflow: hidden;
}

[data-vh-outing-surface="true"] .dataTables_wrapper thead th,
[data-vh-outing-surface="true"] .dataTables_wrapper thead td {
  background: #f1f5f9 !important;
  color: #334155 !important;
  border: 0 !important;
  border-bottom: 1px solid #e2e8f0 !important;
  padding: 11px 14px !important;
}

[data-vh-outing-surface="true"] .dataTables_wrapper tbody td {
  background: transparent !important;
  color: #0f172a !important;
  border: 0 !important;
  border-bottom: 1px solid #e2e8f0 !important;
  padding: 10px 14px !important;
}

[data-vh-outing-surface="true"] .dataTables_wrapper :is(.dataTables_length select, .dt-length select, .dataTables_filter input, .dt-search input) {
  background-color: #ffffff !important;
  border: 1px solid #cbd5e1 !important;
  border-radius: 8px !important;
  color: #0f172a !important;
  padding: 6px 10px !important;
}

/* ---------- Weekend Outing Request & DataTables: Dark Mode overrides ---------- */
${D} [data-vh-outing-surface="true"] :is(h1, h2, h3, h4, h5, label, b, strong, legend) {
  color: #f1f5f9 !important;
}

${D} body #core-container table[data-vh-weekend-table="true"] {
  border-color: rgba(148, 163, 184, 0.16) !important;
  background: #111827 !important;
  background-color: #111827 !important;
  box-shadow: 0 20px 44px rgba(2, 6, 23, 0.45) !important;
  color: #f1f5f9 !important;
}

${D} body #core-container table[data-vh-weekend-table="true"] :is(thead, tbody, tr, td, th),
${D} body #core-container table[data-vh-weekend-table="true"] tbody > tr:nth-of-type(odd) > td,
${D} body #core-container table[data-vh-weekend-table="true"] tbody > tr:nth-of-type(even) > td {
  background: transparent !important;
  background-color: transparent !important;
  border: 0 !important;
  color: #cbd5e1 !important;
}

${D} body #core-container table[data-vh-weekend-table="true"] :is(
  select,
  textarea,
  input:not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"])
) {
  border-color: rgba(148, 163, 184, 0.24) !important;
  background-color: #0f172a !important;
  color: #f8fafc !important;
}

${D} body #core-container table[data-vh-weekend-table="true"] :is(input[type="submit"], button[type="submit"]) {
  background: linear-gradient(135deg, #0ea5e9, #14b8a6) !important;
  box-shadow: 0 8px 22px rgba(20, 184, 166, 0.24) !important;
}

${D} [data-vh-outing-surface="true"] .dataTables_wrapper {
  color: #94a3b8 !important;
}

${D} [data-vh-outing-surface="true"] .dataTables_wrapper table {
  border-color: rgba(148, 163, 184, 0.16) !important;
  background: rgba(14, 22, 42, 0.72) !important;
}

${D} [data-vh-outing-surface="true"] .dataTables_wrapper thead th,
${D} [data-vh-outing-surface="true"] .dataTables_wrapper thead td {
  background: rgba(22, 31, 48, 0.92) !important;
  color: #cbd5e1 !important;
  border-bottom-color: rgba(148, 163, 184, 0.16) !important;
}

${D} [data-vh-outing-surface="true"] .dataTables_wrapper tbody td {
  color: #e8edf7 !important;
  border-bottom-color: rgba(148, 163, 184, 0.1) !important;
}

${D} [data-vh-outing-surface="true"] .dataTables_wrapper :is(.dataTables_length select, .dt-length select, .dataTables_filter input, .dt-search input) {
  background-color: rgba(9, 13, 22, 0.85) !important;
  border-color: rgba(148, 163, 184, 0.22) !important;
  color: #f1f5f9 !important;
}

${D} [data-vh-outing-surface="true"] .dataTables_wrapper .paginate_button {
  border-radius: 8px !important;
  color: #cbd5e1 !important;
  background: rgba(17, 24, 39, 0.75) !important;
  border: 1px solid rgba(148, 163, 184, 0.18) !important;
}

@media (max-width: 760px) {
  .ls-wrap .ls-grid { grid-template-columns: 1fr; }
  .ls-wrap .ls-req { grid-template-columns: 1fr !important; row-gap: 10px !important; }
  .ls-wrap .ls-req > div:first-child { grid-column: 1 !important; grid-row: 1 !important; }
  .ls-wrap .ls-req > .ls-steps { grid-column: 1 !important; grid-row: 2 !important; }
  .ls-wrap .ls-req > .ls-pill { grid-column: 1 !important; grid-row: 3 !important; justify-self: start !important; }
  html body #core-container table[data-vh-weekend-table="true"] {
    padding: 18px 16px !important;
  }
  html body #core-container table[data-vh-weekend-table="true"] tbody {
    grid-template-columns: 1fr !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ls-wrap .ls-card, .ls-wrap .ls-cta, .ls-wrap .ls-req { transition: none; }
}
`;
