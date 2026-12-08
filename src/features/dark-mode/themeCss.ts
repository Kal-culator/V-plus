export const DARK_THEME_CSS = `:root {
  --vh-bg: #f8fafc;
  --vh-surface: #ffffff;
  --vh-surface-alt: #f1f5f9;
  --vh-border: #cbd5e1;
  --vh-text: #0f172a;
  --vh-text-muted: #475569;
  --vh-accent: #0284c7;
  --vh-accent-contrast: #ffffff;
  --vh-success: #16a34a;
  --vh-warning: #d97706;
  --vh-danger: #dc2626;
  --vh-nav-pill-bg: rgba(15, 23, 42, 0.28);
  --vh-nav-pill-border: rgba(255, 255, 255, 0.24);
}

html[data-vtop-dark="true"] {
  color-scheme: dark;
  --vh-bg: #0f172a;
  --vh-surface: #1e293b;
  --vh-surface-alt: #273549;
  --vh-surface-stripe: #162032;
  --vh-border: #334155;
  --vh-text: #f1f5f9;
  --vh-text-muted: #94a3b8;
  --vh-accent: #38bdf8;
  --vh-accent-contrast: #0f172a;
  --vh-success: #4ade80;
  --vh-warning: #fbbf24;
  --vh-danger: #fb7185;
  --vh-nav-pill-bg: rgba(15, 23, 42, 0.55);
  --vh-nav-pill-border: #334155;
  --bs-body-bg: #0f172a;
  --bs-body-color: #f1f5f9;
  --bs-tertiary-bg: #1e293b;
  --bs-border-color: #334155;
  --bs-table-bg: #1e293b;
  --bs-table-striped-bg: #162032;
  --bs-table-hover-bg: #273549;
  --bs-table-active-bg: #273549;
  --bs-table-color: #f1f5f9;
  --bs-table-striped-color: #f1f5f9;
  --bs-table-hover-color: #f1f5f9;
  --bs-table-active-color: #f1f5f9;
  --bs-table-border-color: #334155;
  background-color: var(--vh-bg) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] body,
html[data-vtop-dark="true"] .WhiteBackground,
html[data-vtop-dark="true"] [class*="WhiteBackground"],
html[data-vtop-dark="true"] .wrapper,
html[data-vtop-dark="true"] .content-wrapper,
html[data-vtop-dark="true"] .content,
html[data-vtop-dark="true"] #page_outline,
html[data-vtop-dark="true"] #page-holder,
html[data-vtop-dark="true"] .container-fluid:not(#vtopHeader .container-fluid),
html[data-vtop-dark="true"] #core-container,
html[data-vtop-dark="true"] #b3wrapper,
html[data-vtop-dark="true"] #b5wrapper,
html[data-vtop-dark="true"] #page-wrapper,
html[data-vtop-dark="true"] #b5-pagewrapper,
html[data-vtop-dark="true"] #main-section,
html[data-vtop-dark="true"] main,
html[data-vtop-dark="true"] footer,
html[data-vtop-dark="true"] .footer,
html[data-vtop-dark="true"] .main-footer,
html[data-vtop-dark="true"] #footer,
html[data-vtop-dark="true"] .fixed-bottom {
  background-color: var(--vh-bg) !important;
  background-image: none !important;
  color: var(--vh-text) !important;
}

/* Seamless #vtopHeader & sidebar shell */
html[data-vtop-dark="true"] #vtopHeader,
html[data-vtop-dark="true"] #vtopHeader.bg-light,
html[data-vtop-dark="true"] .navbar,
html[data-vtop-dark="true"] .navbar-default,
html[data-vtop-dark="true"] .navbar-static-top,
html[data-vtop-dark="true"] .headerBackgroundColor,
html[data-vtop-dark="true"] header {
  background: var(--vh-surface) !important;
  background-image: none !important;
  border-bottom: 1px solid var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] #vtopHeader {
  box-shadow: 0 4px 18px rgba(2, 6, 23, 0.45) !important;
}

html[data-vtop-dark="true"] .sidebar,
html[data-vtop-dark="true"] #sidePanel,
html[data-vtop-dark="true"] .btnBarColor,
html[data-vtop-dark="true"] #expandedSideBar,
html[data-vtop-dark="true"] .offcanvas,
html[data-vtop-dark="true"] .offcanvas-body,
html[data-vtop-dark="true"] aside {
  background-color: var(--vh-surface) !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] .SideBarMenuBtn,
html[data-vtop-dark="true"] .menuFontStyle,
html[data-vtop-dark="true"] .accordion-button,
html[data-vtop-dark="true"] .accordion-button:not(.collapsed) {
  background-color: transparent !important;
  color: var(--vh-text) !important;
}

/* Cards, Bootstrap 5 surfaces, modals, list groups & white container overrides */
html[data-vtop-dark="true"] .card,
html[data-vtop-dark="true"] .card-body,
html[data-vtop-dark="true"] .card-footer,
html[data-vtop-dark="true"] .panel,
html[data-vtop-dark="true"] .panel-default,
html[data-vtop-dark="true"] .panel-body,
html[data-vtop-dark="true"] .box,
html[data-vtop-dark="true"] .box-info,
html[data-vtop-dark="true"] .box-primary,
html[data-vtop-dark="true"] .box-default,
html[data-vtop-dark="true"] .box-body,
html[data-vtop-dark="true"] .well,
html[data-vtop-dark="true"] .list-group-item,
html[data-vtop-dark="true"] .spotlight-background,
html[data-vtop-dark="true"] .modal-content,
html[data-vtop-dark="true"] .modal-body,
html[data-vtop-dark="true"] .tab-content,
html[data-vtop-dark="true"] .tab-pane,
html[data-vtop-dark="true"] .accordion-item,
html[data-vtop-dark="true"] .accordion-body,
html[data-vtop-dark="true"] .SideBarMenuDropDown,
html[data-vtop-dark="true"] .dropdown-menu,
html[data-vtop-dark="true"] .bg-white,
html[data-vtop-dark="true"] .bg-light,
html[data-vtop-dark="true"] .bg-body,
html[data-vtop-dark="true"] .bg-body-tertiary,
html[data-vtop-dark="true"] .bg-body-secondary,
html[data-vtop-dark="true"] .bg-gray,
html[data-vtop-dark="true"] .bg-grey,
html[data-vtop-dark="true"] .bg-silver,
html[data-vtop-dark="true"] .alert,
html[data-vtop-dark="true"] .alert-light,
html[data-vtop-dark="true"] .alert-info,
html[data-vtop-dark="true"] .alert-primary,
html[data-vtop-dark="true"] .alert-secondary,
html[data-vtop-dark="true"] .alert-warning,
html[data-vtop-dark="true"] .alert-success,
html[data-vtop-dark="true"] .alert-danger,
html[data-vtop-dark="true"] .callout,
html[data-vtop-dark="true"] .callout-info,
html[data-vtop-dark="true"] .callout-warning,
html[data-vtop-dark="true"] .note-box,
html[data-vtop-dark="true"] #core-container .card[class*="bg-"] {
  background-color: var(--vh-surface) !important;
  background-image: none !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] .alert-info,
html[data-vtop-dark="true"] .callout-info,
html[data-vtop-dark="true"] .note-box {
  border-left: 3px solid #38bdf8 !important;
}

html[data-vtop-dark="true"] .alert-warning,
html[data-vtop-dark="true"] .callout-warning {
  border-left: 3px solid #fbbf24 !important;
}

html[data-vtop-dark="true"] .card-header,
html[data-vtop-dark="true"] .panel-heading,
html[data-vtop-dark="true"] .modal-header,
html[data-vtop-dark="true"] .modal-footer,
html[data-vtop-dark="true"] .menuHeaderColor,
html[data-vtop-dark="true"] .offcanvas-header,
html[data-vtop-dark="true"] .box-header {
  background-color: var(--vh-surface-alt) !important;
  background-image: none !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

/* Override inline white, off-white, silver, and light-grey backgrounds inside VTOP pages */
html[data-vtop-dark="true"] #core-container [style*="background-color: white"],
html[data-vtop-dark="true"] #core-container [style*="background-color:white"],
html[data-vtop-dark="true"] #core-container [style*="background: white"],
html[data-vtop-dark="true"] #core-container [style*="background:white"],
html[data-vtop-dark="true"] #core-container [style*="background-color: lightgrey"],
html[data-vtop-dark="true"] #core-container [style*="background-color:lightgrey"],
html[data-vtop-dark="true"] #core-container [style*="background: lightgrey"],
html[data-vtop-dark="true"] #core-container [style*="background:lightgrey"],
html[data-vtop-dark="true"] #core-container [style*="background-color: lightgray"],
html[data-vtop-dark="true"] #core-container [style*="background-color:lightgray"],
html[data-vtop-dark="true"] #core-container [style*="background: lightgray"],
html[data-vtop-dark="true"] #core-container [style*="background:lightgray"],
html[data-vtop-dark="true"] #core-container [style*="background-color: silver"],
html[data-vtop-dark="true"] #core-container [style*="background: silver"],
html[data-vtop-dark="true"] #core-container [style*="background-color: gainsboro"],
html[data-vtop-dark="true"] #core-container [style*="background-color: whitesmoke"],
html[data-vtop-dark="true"] #core-container [style*="background-color: aliceblue"],
html[data-vtop-dark="true"] #core-container [style*="background-color: #fff"],
html[data-vtop-dark="true"] #core-container [style*="background-color:#fff"],
html[data-vtop-dark="true"] #core-container [style*="background: #fff"],
html[data-vtop-dark="true"] #core-container [style*="background:#fff"],
html[data-vtop-dark="true"] #core-container [style*="background-color: rgb(2"],
html[data-vtop-dark="true"] #core-container [style*="background-color:rgb(2"],
html[data-vtop-dark="true"] #core-container [style*="background: rgb(2"],
html[data-vtop-dark="true"] #core-container [style*="background:rgb(2"],
html[data-vtop-dark="true"] #core-container [style*="background-color: #c"],
html[data-vtop-dark="true"] #core-container [style*="background-color:#c"],
html[data-vtop-dark="true"] #core-container [style*="background: #c"],
html[data-vtop-dark="true"] #core-container [style*="background:#c"],
html[data-vtop-dark="true"] #core-container [style*="background-color: #d"],
html[data-vtop-dark="true"] #core-container [style*="background-color:#d"],
html[data-vtop-dark="true"] #core-container [style*="background: #d"],
html[data-vtop-dark="true"] #core-container [style*="background:#d"],
html[data-vtop-dark="true"] #core-container [style*="background-color: #e"],
html[data-vtop-dark="true"] #core-container [style*="background-color:#e"],
html[data-vtop-dark="true"] #core-container [style*="background: #e"],
html[data-vtop-dark="true"] #core-container [style*="background:#e"],
html[data-vtop-dark="true"] #core-container [style*="background-color: #f"],
html[data-vtop-dark="true"] #core-container [style*="background-color:#f"],
html[data-vtop-dark="true"] #core-container [style*="background: #f"],
html[data-vtop-dark="true"] #core-container [style*="background:#f"] {
  background-color: var(--vh-surface) !important;
  background-image: none !important;
  color: var(--vh-text) !important;
}

/* Force crisp accessible light text on headings, labels, and dark utility classes */
html[data-vtop-dark="true"] h1,
html[data-vtop-dark="true"] h2,
html[data-vtop-dark="true"] h3,
html[data-vtop-dark="true"] h4,
html[data-vtop-dark="true"] h5,
html[data-vtop-dark="true"] h6,
html[data-vtop-dark="true"] .h1,
html[data-vtop-dark="true"] .h2,
html[data-vtop-dark="true"] .h3,
html[data-vtop-dark="true"] .h4,
html[data-vtop-dark="true"] .h5,
html[data-vtop-dark="true"] .h6,
html[data-vtop-dark="true"] label,
html[data-vtop-dark="true"] .form-label,
html[data-vtop-dark="true"] .control-label,
html[data-vtop-dark="true"] legend,
html[data-vtop-dark="true"] caption,
html[data-vtop-dark="true"] .box-title,
html[data-vtop-dark="true"] .card-title,
html[data-vtop-dark="true"] .card-subtitle,
html[data-vtop-dark="true"] .card-text,
html[data-vtop-dark="true"] .modal-title,
html[data-vtop-dark="true"] .text-dark,
html[data-vtop-dark="true"] .text-black,
html[data-vtop-dark="true"] .text-black-50,
html[data-vtop-dark="true"] .text-body,
html[data-vtop-dark="true"] .fg-black {
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] .text-primary,
html[data-vtop-dark="true"] .text-info,
html[data-vtop-dark="true"] .textColor1,
html[data-vtop-dark="true"] .textColor2 {
  color: #7dd3fc !important;
}

html[data-vtop-dark="true"] .text-muted,
html[data-vtop-dark="true"] .text-secondary,
html[data-vtop-dark="true"] .form-text {
  color: var(--vh-text-muted) !important;
}

/* Override inline dark colors (black/navy/dark-blue/dark-grey hexes) inside VTOP content */
html[data-vtop-dark="true"] #core-container [style*="color:#0"],
html[data-vtop-dark="true"] #core-container [style*="color: #0"],
html[data-vtop-dark="true"] #core-container [style*="color:#1"],
html[data-vtop-dark="true"] #core-container [style*="color: #1"],
html[data-vtop-dark="true"] #core-container [style*="color:#2"],
html[data-vtop-dark="true"] #core-container [style*="color: #2"],
html[data-vtop-dark="true"] #core-container [style*="color:#3"],
html[data-vtop-dark="true"] #core-container [style*="color: #3"],
html[data-vtop-dark="true"] #core-container [style*="color:#4"],
html[data-vtop-dark="true"] #core-container [style*="color: #4"],
html[data-vtop-dark="true"] #core-container [style*="color:#5"],
html[data-vtop-dark="true"] #core-container [style*="color: #5"],
html[data-vtop-dark="true"] #core-container [style*="color:#6"],
html[data-vtop-dark="true"] #core-container [style*="color: #6"],
html[data-vtop-dark="true"] #core-container [style*="color: black"],
html[data-vtop-dark="true"] #core-container [style*="color:black"],
html[data-vtop-dark="true"] #core-container [style*="color: gray"],
html[data-vtop-dark="true"] #core-container [style*="color: grey"],
html[data-vtop-dark="true"] #core-container [style*="color: navy"],
html[data-vtop-dark="true"] #core-container [style*="color:navy"],
html[data-vtop-dark="true"] #core-container [style*="color: darkblue"],
html[data-vtop-dark="true"] #core-container [style*="color:darkblue"],
html[data-vtop-dark="true"] #core-container [style*="color: blue"],
html[data-vtop-dark="true"] #core-container [style*="color:blue"],
html[data-vtop-dark="true"] #core-container [style*="color: rgb(0"],
html[data-vtop-dark="true"] #core-container [style*="color:rgb(0"],
html[data-vtop-dark="true"] #core-container [style*="color: rgb(3"],
html[data-vtop-dark="true"] #core-container [style*="color: rgb(5"],
html[data-vtop-dark="true"] #core-container [style*="color: rgb(6"],
html[data-vtop-dark="true"] #core-container [style*="color: rgb(8"],
html[data-vtop-dark="true"] #core-container font[color] {
  color: var(--vh-text) !important;
}

/* Brighten red/green status text and dark red/blue Spotlight accents */
html[data-vtop-dark="true"] #core-container [style*="color: green"],
html[data-vtop-dark="true"] #core-container [style*="color:green"] {
  color: var(--vh-success) !important;
}

html[data-vtop-dark="true"] .text-danger,
html[data-vtop-dark="true"] .link-danger,
html[data-vtop-dark="true"] a.text-danger,
html[data-vtop-dark="true"] #core-container [style*="color: red"],
html[data-vtop-dark="true"] #core-container [style*="color:red"],
html[data-vtop-dark="true"] #core-container [style*="color: darkred"],
html[data-vtop-dark="true"] #core-container [style*="color:darkred"],
html[data-vtop-dark="true"] #core-container [style*="color: maroon"],
html[data-vtop-dark="true"] #core-container [style*="color:maroon"],
html[data-vtop-dark="true"] #core-container [style*="color:#8b"],
html[data-vtop-dark="true"] #core-container [style*="color: #8b"],
html[data-vtop-dark="true"] #core-container [style*="color:#9"],
html[data-vtop-dark="true"] #core-container [style*="color: #9"],
html[data-vtop-dark="true"] #core-container [style*="color:#a"],
html[data-vtop-dark="true"] #core-container [style*="color: #a"],
html[data-vtop-dark="true"] #core-container [style*="color:#b"],
html[data-vtop-dark="true"] #core-container [style*="color: #b"],
html[data-vtop-dark="true"] #core-container [style*="color:#c"],
html[data-vtop-dark="true"] #core-container [style*="color: #c"],
html[data-vtop-dark="true"] #core-container [style*="color:#d"],
html[data-vtop-dark="true"] #core-container [style*="color: #d"] {
  color: #fb7185 !important;
}

/* Badges & pills */
html[data-vtop-dark="true"] .badge.bg-light,
html[data-vtop-dark="true"] .badge.bg-white,
html[data-vtop-dark="true"] .badge.text-bg-light,
html[data-vtop-dark="true"] .badge.bg-secondary {
  background-color: var(--vh-surface-alt) !important;
  color: var(--vh-text) !important;
  border: 1px solid var(--vh-border) !important;
}

html[data-vtop-dark="true"] .badge.bg-primary {
  background-color: rgba(56, 189, 248, 0.2) !important;
  color: #7dd3fc !important;
  border: 1px solid rgba(56, 189, 248, 0.35) !important;
}

html[data-vtop-dark="true"] .badge.bg-info,
html[data-vtop-dark="true"] .badge.text-bg-info {
  background-color: rgba(56, 189, 248, 0.2) !important;
  color: #7dd3fc !important;
  border: 1px solid rgba(56, 189, 248, 0.35) !important;
}

html[data-vtop-dark="true"] .badge.bg-success,
html[data-vtop-dark="true"] .badge.text-bg-success {
  background-color: rgba(74, 222, 128, 0.2) !important;
  color: #86efac !important;
  border: 1px solid rgba(74, 222, 128, 0.35) !important;
}

html[data-vtop-dark="true"] .badge.bg-warning,
html[data-vtop-dark="true"] .badge.text-bg-warning {
  background-color: rgba(251, 191, 36, 0.2) !important;
  color: #fde68a !important;
  border: 1px solid rgba(251, 191, 36, 0.35) !important;
}

html[data-vtop-dark="true"] .badge.bg-danger,
html[data-vtop-dark="true"] .badge.text-bg-danger {
  background-color: rgba(248, 113, 113, 0.2) !important;
  color: #fca5a5 !important;
  border: 1px solid rgba(248, 113, 113, 0.35) !important;
}

/* Tables & VTOP grids (override Bootstrap 5 table variables & B3/B5 cells completely) */
html[data-vtop-dark="true"] .table {
  --bs-table-bg: #1e293b;
  --bs-table-striped-bg: #162032;
  --bs-table-hover-bg: #273549;
  --bs-table-active-bg: #273549;
  --bs-table-color: #f1f5f9;
  --bs-table-striped-color: #f1f5f9;
  --bs-table-hover-color: #f1f5f9;
  --bs-table-active-color: #f1f5f9;
  --bs-table-border-color: #334155;
  --bs-table-accent-bg: transparent;
}

html[data-vtop-dark="true"] table,
html[data-vtop-dark="true"] thead,
html[data-vtop-dark="true"] tbody,
html[data-vtop-dark="true"] tfoot,
html[data-vtop-dark="true"] tr,
html[data-vtop-dark="true"] td,
html[data-vtop-dark="true"] th,
html[data-vtop-dark="true"] .table,
html[data-vtop-dark="true"] .table > :not(caption) > * > *,
html[data-vtop-dark="true"] .table-light,
html[data-vtop-dark="true"] .table-light > th,
html[data-vtop-dark="true"] .table-light > td,
html[data-vtop-dark="true"] .table-secondary,
html[data-vtop-dark="true"] .table-secondary > th,
html[data-vtop-dark="true"] .table-secondary > td,
html[data-vtop-dark="true"] .table-default,
html[data-vtop-dark="true"] .table-active,
html[data-vtop-dark="true"] .table-info,
html[data-vtop-dark="true"] .table-warning,
html[data-vtop-dark="true"] .table-success,
html[data-vtop-dark="true"] .table-danger,
html[data-vtop-dark="true"] .bootstrap3-iso table,
html[data-vtop-dark="true"] .bootstrap3-iso thead,
html[data-vtop-dark="true"] .bootstrap3-iso tbody,
html[data-vtop-dark="true"] .bootstrap3-iso tr,
html[data-vtop-dark="true"] .bootstrap3-iso td,
html[data-vtop-dark="true"] .bootstrap3-iso th,
html[data-vtop-dark="true"] .customTable,
html[data-vtop-dark="true"] .customTable tr,
html[data-vtop-dark="true"] .customTable td,
html[data-vtop-dark="true"] .customTable-level1,
html[data-vtop-dark="true"] .customTable-level1 tr,
html[data-vtop-dark="true"] .customTable-level1 td,
html[data-vtop-dark="true"] .tableContent,
html[data-vtop-dark="true"] .tableContent > td,
html[data-vtop-dark="true"] .tableContent-level1,
html[data-vtop-dark="true"] .tableContent-level1 > td,
html[data-vtop-dark="true"] td[bgcolor],
html[data-vtop-dark="true"] th[bgcolor],
html[data-vtop-dark="true"] tr[bgcolor],
html[data-vtop-dark="true"] table[bgcolor] {
  background-color: var(--vh-surface) !important;
  background-image: none !important;
  box-shadow: none !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] #core-container table {
  border-collapse: collapse !important;
}

html[data-vtop-dark="true"] #core-container table[border],
html[data-vtop-dark="true"] #core-container table[border] td,
html[data-vtop-dark="true"] #core-container table[border] th,
html[data-vtop-dark="true"] #core-container .table-bordered td,
html[data-vtop-dark="true"] #core-container .table-bordered th {
  border-width: 1px !important;
  border-style: solid !important;
  border-color: var(--vh-border) !important;
  padding: 8px 12px !important;
}

html[data-vtop-dark="true"] #core-container form table td,
html[data-vtop-dark="true"] #core-container form table th,
html[data-vtop-dark="true"] #core-container form label,
html[data-vtop-dark="true"] #core-container form b,
html[data-vtop-dark="true"] #core-container form strong,
html[data-vtop-dark="true"] #core-container form font {
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] tbody > tr:nth-of-type(odd),
html[data-vtop-dark="true"] tbody > tr:nth-of-type(odd) > td,
html[data-vtop-dark="true"] tbody > tr:nth-of-type(odd) > th,
html[data-vtop-dark="true"] .table-striped > tbody > tr:nth-of-type(odd) > *,
html[data-vtop-dark="true"] .customTable tr.tableContent:nth-of-type(odd),
html[data-vtop-dark="true"] .customTable tr.tableContent:nth-of-type(odd) > td,
html[data-vtop-dark="true"] .customTable-level1 tr.tableContent-level1:nth-of-type(odd),
html[data-vtop-dark="true"] .customTable-level1 tr.tableContent-level1:nth-of-type(odd) > td {
  background-color: var(--vh-surface-stripe) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] thead,
html[data-vtop-dark="true"] thead > tr,
html[data-vtop-dark="true"] thead > tr > th,
html[data-vtop-dark="true"] thead > tr > td,
html[data-vtop-dark="true"] .table > thead > tr > th,
html[data-vtop-dark="true"] .table > thead > tr > td,
html[data-vtop-dark="true"] table thead th,
html[data-vtop-dark="true"] table thead td,
html[data-vtop-dark="true"] .tableHeader,
html[data-vtop-dark="true"] .tableHeader > td,
html[data-vtop-dark="true"] .tableHeader > th,
html[data-vtop-dark="true"] .tableHeader-level1,
html[data-vtop-dark="true"] .tableHeader-level1 > td,
html[data-vtop-dark="true"] .tableHeader-level1 > th,
html[data-vtop-dark="true"] #AttendanceDetailDataTable thead tr,
html[data-vtop-dark="true"] #AttendanceDetailDataTable thead td,
html[data-vtop-dark="true"] #StudentCourseDetailDataTable thead tr,
html[data-vtop-dark="true"] #studentGradeView .table thead tr {
  background-color: var(--vh-surface-alt) !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] #timeTableStyle tr,
html[data-vtop-dark="true"] #timeTableStyle td,
html[data-vtop-dark="true"] .tt-toolbar,
html[data-vtop-dark="true"] .tt-note,
html[data-vtop-dark="true"] output {
  background-color: var(--vh-surface) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] #timeTableStyle td[bgcolor="#CCFF33"] {
  background-color: #14332a !important;
  color: #86efac !important;
}

html[data-vtop-dark="true"] .table-hover > tbody > tr:hover,
html[data-vtop-dark="true"] .table-hover > tbody > tr:hover > *,
html[data-vtop-dark="true"] .dropdown-menu > li > a:hover,
html[data-vtop-dark="true"] .dropdown-item:hover {
  background-color: var(--vh-surface-alt) !important;
  color: var(--vh-text) !important;
}

/* Inputs, selects & native buttons */
html[data-vtop-dark="true"] input,
html[data-vtop-dark="true"] select,
html[data-vtop-dark="true"] textarea,
html[data-vtop-dark="true"] .form-control,
html[data-vtop-dark="true"] .form-select {
  background-color: var(--vh-surface-alt) !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] select option {
  background-color: var(--vh-surface) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] input::placeholder,
html[data-vtop-dark="true"] textarea::placeholder {
  color: var(--vh-text-muted) !important;
}

html[data-vtop-dark="true"] .btn-light,
html[data-vtop-dark="true"] .btn-default,
html[data-vtop-dark="true"] .btn-outline-dark,
html[data-vtop-dark="true"] .btn-outline-secondary,
html[data-vtop-dark="true"] #core-container input[type="button"],
html[data-vtop-dark="true"] #core-container input[type="reset"] {
  background-color: var(--vh-surface-alt) !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] #core-container input[type="submit"],
html[data-vtop-dark="true"] #core-container button[type="submit"],
html[data-vtop-dark="true"] #core-container .btn-primary,
html[data-vtop-dark="true"] #core-container .btn-success {
  background-color: #0284c7 !important;
  background-image: none !important;
  border: 1px solid #38bdf8 !important;
  border-radius: 6px !important;
  color: #ffffff !important;
  font-weight: 600 !important;
  padding: 6px 16px !important;
  box-shadow: none !important;
}

html[data-vtop-dark="true"] #core-container input[type="submit"]:hover,
html[data-vtop-dark="true"] #core-container button[type="submit"]:hover {
  background-color: #0369a1 !important;
}

html[data-vtop-dark="true"] a:not(.btn),
html[data-vtop-dark="true"] a:not(.btn):visited {
  color: #38bdf8 !important;
}

html[data-vtop-dark="true"] a:not(.btn):hover {
  color: #7dd3fc !important;
}

html[data-vtop-dark="true"] a.text-danger,
html[data-vtop-dark="true"] #core-container a[style*="color: red"],
html[data-vtop-dark="true"] #core-container a[style*="color:red"],
html[data-vtop-dark="true"] #core-container a[style*="color: darkred"],
html[data-vtop-dark="true"] #core-container a[style*="color:darkred"],
html[data-vtop-dark="true"] #core-container a[style*="color: maroon"] {
  color: #fb7185 !important;
}

html[data-vtop-dark="true"] hr,
html[data-vtop-dark="true"] .border,
html[data-vtop-dark="true"] .border-bottom,
html[data-vtop-dark="true"] .border-top {
  border-color: var(--vh-border) !important;
}
`;
