export const DARK_THEME_CSS = `:root {
  --vh-bg: #f6f8fa;
  --vh-surface: #ffffff;
  --vh-surface-alt: #f0f3f6;
  --vh-border: #d0d7de;
  --vh-text: #1f2328;
  --vh-text-muted: #57606a;
  --vh-accent: #0969da;
  --vh-accent-contrast: #ffffff;
  --vh-success: #1a7f37;
  --vh-warning: #9a6700;
  --vh-danger: #cf222e;
}

html[data-vtop-dark="true"] {
  color-scheme: dark;
  --vh-bg: #0d1117;
  --vh-surface: #161b22;
  --vh-surface-alt: #1f2631;
  --vh-border: #30363d;
  --vh-text: #e6edf3;
  --vh-text-muted: #9da7b3;
  --vh-accent: #58a6ff;
  --vh-accent-contrast: #0d1117;
  --vh-success: #3fb950;
  --vh-warning: #d29922;
  --vh-danger: #f85149;
  background-color: var(--vh-bg) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] body,
html[data-vtop-dark="true"] .wrapper,
html[data-vtop-dark="true"] .content-wrapper,
html[data-vtop-dark="true"] #page-wrapper,
html[data-vtop-dark="true"] main {
  background-color: var(--vh-bg) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] .navbar,
html[data-vtop-dark="true"] .navbar-default,
html[data-vtop-dark="true"] .navbar-static-top,
html[data-vtop-dark="true"] header,
html[data-vtop-dark="true"] .sidebar,
html[data-vtop-dark="true"] aside {
  background-color: var(--vh-surface) !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] .card,
html[data-vtop-dark="true"] .panel,
html[data-vtop-dark="true"] .panel-default,
html[data-vtop-dark="true"] .box,
html[data-vtop-dark="true"] .well,
html[data-vtop-dark="true"] .modal-content,
html[data-vtop-dark="true"] .dropdown-menu {
  background-color: var(--vh-surface) !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] .card-header,
html[data-vtop-dark="true"] .panel-heading,
html[data-vtop-dark="true"] .modal-header,
html[data-vtop-dark="true"] .modal-footer,
html[data-vtop-dark="true"] .box-header {
  background-color: var(--vh-surface-alt) !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] table,
html[data-vtop-dark="true"] .table {
  background-color: var(--vh-surface) !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] .table > thead > tr > th,
html[data-vtop-dark="true"] table thead th {
  background-color: var(--vh-surface-alt) !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] .table > tbody > tr > td,
html[data-vtop-dark="true"] .table > tbody > tr > th,
html[data-vtop-dark="true"] table td {
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] .table-striped > tbody > tr:nth-of-type(odd) {
  background-color: rgba(255, 255, 255, 0.03) !important;
}

html[data-vtop-dark="true"] .table-hover > tbody > tr:hover,
html[data-vtop-dark="true"] .dropdown-menu > li > a:hover,
html[data-vtop-dark="true"] .dropdown-item:hover {
  background-color: var(--vh-surface-alt) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] input,
html[data-vtop-dark="true"] select,
html[data-vtop-dark="true"] textarea,
html[data-vtop-dark="true"] .form-control,
html[data-vtop-dark="true"] .form-select {
  background-color: var(--vh-surface-alt) !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] input::placeholder,
html[data-vtop-dark="true"] textarea::placeholder {
  color: var(--vh-text-muted) !important;
}

html[data-vtop-dark="true"] a:not(.btn) {
  color: var(--vh-accent);
}

html[data-vtop-dark="true"] hr {
  border-color: var(--vh-border) !important;
}
`;
