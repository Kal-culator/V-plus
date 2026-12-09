export const PRIVACY_CSS = `html[data-vtop-privacy="true"]
  [data-vtop-privacy-mask="true"]:not([data-vtop-privacy-wrapped="true"]),
html[data-vtop-privacy="true"]
  [data-vtop-privacy-mask="true"][data-vtop-privacy-wrapped="true"] > [data-vtop-privacy-content="true"] {
  filter: blur(6px) !important;
  user-select: none !important;
  display: inline-block;
  transition: filter 120ms ease;
}

html[data-vtop-privacy="true"][data-vtop-privacy-peek="true"]
  [data-vtop-privacy-mask="true"]:not([data-vtop-privacy-wrapped="true"]):hover,
html[data-vtop-privacy="true"][data-vtop-privacy-peek="true"]
  [data-vtop-privacy-mask="true"][data-vtop-privacy-wrapped="true"]:hover > [data-vtop-privacy-content="true"],
html[data-vtop-privacy="true"]
  [data-vtop-privacy-mask="true"][data-vtop-privacy-peeked="true"]:not([data-vtop-privacy-wrapped="true"]),
html[data-vtop-privacy="true"]
  [data-vtop-privacy-mask="true"][data-vtop-privacy-peeked="true"][data-vtop-privacy-wrapped="true"] > [data-vtop-privacy-content="true"] {
  filter: none !important;
  user-select: text !important;
}

html[data-vtop-privacy="true"]
  [data-vtop-privacy-mask="true"][data-vtop-privacy-wrapped="true"] > [data-vtop-privacy-content="true"] {
  color: inherit;
}

html[data-vtop-dark="true"][data-vtop-privacy="true"]
  [data-vtop-privacy-mask="true"][data-vtop-privacy-wrapped="true"] > [data-vtop-privacy-content="true"],
html[data-vtop-dark="true"][data-vtop-privacy="true"]
  [data-vtop-privacy-mask="true"][data-vtop-privacy-wrapped="true"] > [data-vtop-privacy-content="true"] output {
  color: #f1f5f9 !important;
}

html[data-vtop-dark="true"][data-vtop-privacy="true"]
  [data-vtop-privacy-mask="true"][data-vtop-privacy-peeked="true"][data-vtop-privacy-wrapped="true"] > [data-vtop-privacy-content="true"] {
  background: rgba(56, 189, 248, 0.14);
  border-radius: 5px;
  padding: 1px 5px;
}

html[data-vtop-privacy="true"] [data-vtop-privacy-eye="true"] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-left: 6px;
  padding: 0;
  border-radius: 6px;
  border: 1px solid rgba(15, 23, 42, 0.22);
  background: rgba(15, 23, 42, 0.08);
  color: #0f172a;
  vertical-align: middle;
  cursor: pointer;
  transition: border-color 140ms ease, color 140ms ease, background-color 140ms ease;
}

html[data-vtop-dark="true"][data-vtop-privacy="true"] [data-vtop-privacy-eye="true"] {
  border-color: rgba(148, 163, 184, 0.22);
  background: #111827;
  color: #e2e8f0;
}

html[data-vtop-privacy="true"] [data-vtop-privacy-eye="true"]:hover,
html[data-vtop-privacy="true"] [data-vtop-privacy-eye="true"][aria-pressed="true"] {
  border-color: #38bdf8;
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.16);
}

html[data-vtop-privacy="true"] th[data-vtop-privacy-col="true"],
html[data-vtop-privacy="true"] td[data-vtop-privacy-col="true"] {
  width: 78px !important;
  min-width: 78px !important;
  text-align: center !important;
  vertical-align: middle !important;
  padding: 4px 6px !important;
  white-space: nowrap !important;
}

html[data-vtop-privacy="true"] td[data-vtop-privacy-col="true"] [data-vtop-privacy-eye="true"] {
  margin-left: 0 !important;
}

html[data-vtop-privacy="true"] [data-vtop-privacy-toolbar="true"] {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 100%;
  margin: 6px 0 8px;
}

html[data-vtop-privacy="true"] #vh-marks-card .vh-chips [data-vtop-privacy-toolbar="true"] {
  display: inline-flex;
  width: auto;
  margin: 0;
}

html[data-vtop-privacy="true"] #vh-marks-card .vh-chips [data-vtop-privacy-toggle-all="true"] {
  padding: 4px 12px;
  font-size: 12.5px;
  border-color: var(--vh-line, rgba(148, 163, 184, 0.24));
  background: var(--vh-chip, rgba(255, 255, 255, 0.045));
  color: var(--vh-fg, #e8edf7);
}

html[data-vtop-privacy="true"] [data-vtop-privacy-toggle-all="true"],
html[data-vtop-privacy="true"] [data-vtop-privacy-course-toggle="true"] {
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid rgba(15, 23, 42, 0.24);
  background: rgba(15, 23, 42, 0.08);
  color: #0f172a;
  line-height: 1.2;
  white-space: nowrap;
  transition: border-color 140ms ease, background-color 140ms ease, color 140ms ease;
}

html[data-vtop-privacy="true"] [data-vtop-privacy-toggle-all="true"] {
  padding: 5px 13px;
  font-size: 12px;
}

html[data-vtop-privacy="true"] [data-vtop-privacy-course-toggle="true"] {
  padding: 2px 8px;
  font-size: 11px;
}

html[data-vtop-dark="true"][data-vtop-privacy="true"] [data-vtop-privacy-toggle-all="true"],
html[data-vtop-dark="true"][data-vtop-privacy="true"] [data-vtop-privacy-course-toggle="true"] {
  border-color: rgba(148, 163, 184, 0.22);
  background: #111827;
  color: #f1f5f9;
}

html[data-vtop-privacy="true"] [data-vtop-privacy-toggle-all="true"]:hover,
html[data-vtop-privacy="true"] [data-vtop-privacy-toggle-all="true"][aria-pressed="true"],
html[data-vtop-privacy="true"] [data-vtop-privacy-course-toggle="true"]:hover,
html[data-vtop-privacy="true"] [data-vtop-privacy-course-toggle="true"][aria-pressed="true"] {
  border-color: #38bdf8;
  background: rgba(56, 189, 248, 0.18);
  color: #38bdf8;
}
`;
