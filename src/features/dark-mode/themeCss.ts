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
  --vh-nav-pill-bg: rgba(17, 24, 39, 0.72);
  --vh-nav-pill-border: rgba(148, 163, 184, 0.22);
}

html[data-vtop-dark="true"] {
  color-scheme: dark;
  --vh-bg: #090d16;
  --vh-surface: #111827;
  --vh-surface-alt: #1e293b;
  --vh-surface-stripe: #0d1320;
  --vh-glass: rgba(17, 24, 39, 0.78);
  --vh-hover: rgba(148, 163, 184, 0.08);
  --vh-border: rgba(148, 163, 184, 0.14);
  --vh-text: #f1f5f9;
  --vh-text-muted: #94a3b8;
  --vh-accent: #38bdf8;
  --vh-accent-contrast: #090d16;
  --vh-success: #22c55e;
  --vh-warning: #fbbf24;
  --vh-danger: #fb7185;
  --vh-nav-pill-bg: rgba(17, 24, 39, 0.72);
  --vh-nav-pill-border: rgba(148, 163, 184, 0.22);
  --bs-body-bg: #090d16;
  --bs-body-color: #f1f5f9;
  --bs-white: #111827;
  --bs-light: #1e293b;
  --bs-secondary-bg: #111827;
  --bs-tertiary-bg: #1e293b;
  --bs-light-bg-subtle: #1e293b;
  --bs-border-color: rgba(148, 163, 184, 0.14);
  --bs-card-bg: #111827;
  --bs-card-cap-bg: #161f30;
  --bs-card-color: #f1f5f9;
  --bs-card-border-color: rgba(148, 163, 184, 0.16);
  --bs-list-group-bg: #111827;
  --bs-list-group-color: #f1f5f9;
  --bs-list-group-border-color: rgba(148, 163, 184, 0.14);
  --bs-modal-bg: #111827;
  --bs-modal-color: #f1f5f9;
  --bs-dropdown-bg: rgba(17, 24, 39, 0.94);
  --bs-dropdown-color: #f1f5f9;
  --bs-dropdown-link-color: #f1f5f9;
  --bs-dropdown-link-hover-bg: rgba(148, 163, 184, 0.08);
  --bs-table-bg: #111827;
  --bs-table-striped-bg: #0d1320;
  --bs-table-hover-bg: rgba(148, 163, 184, 0.08);
  --bs-table-active-bg: rgba(148, 163, 184, 0.12);
  --bs-table-color: #f1f5f9;
  --bs-table-striped-color: #f1f5f9;
  --bs-table-hover-color: #f1f5f9;
  --bs-table-active-color: #f1f5f9;
  --bs-table-border-color: rgba(148, 163, 184, 0.14);
  background-color: var(--vh-bg) !important;
  color: var(--vh-text) !important;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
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

/* Frosted translucent glass #vtopHeader */
html[data-vtop-dark="true"] #vtopHeader,
html[data-vtop-dark="true"] #vtopHeader.bg-light,
html[data-vtop-dark="true"] #vtopHeader.navbar-light,
html[data-vtop-dark="true"] #vtopHeader.headerBackgroundColor,
html[data-vtop-dark="true"] .navbar,
html[data-vtop-dark="true"] .navbar-default,
html[data-vtop-dark="true"] .navbar-static-top,
html[data-vtop-dark="true"] .headerBackgroundColor,
html[data-vtop-dark="true"] header {
  background: rgba(9, 13, 22, 0.78) !important;
  background-color: rgba(9, 13, 22, 0.78) !important;
  background-image: none !important;
  backdrop-filter: blur(16px) saturate(160%) !important;
  -webkit-backdrop-filter: blur(16px) saturate(160%) !important;
  border-bottom: 1px solid rgba(148, 163, 184, 0.16) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] #vtopHeader {
  box-shadow: 0 8px 32px rgba(2, 6, 23, 0.48) !important;
  padding-top: 6px !important;
  padding-bottom: 6px !important;
}

html[data-vtop-dark="true"] #vtopHeader .dropdown-menu,
html[data-vtop-dark="true"] #vtopHeader .headerBackgroundColor.dropdownMenuBoxWidth {
  background: rgba(17, 24, 39, 0.94) !important;
  backdrop-filter: blur(16px) !important;
  -webkit-backdrop-filter: blur(16px) !important;
  border: 1px solid rgba(148, 163, 184, 0.16) !important;
  border-radius: 12px !important;
  padding: 8px !important;
  box-shadow: 0 16px 36px rgba(2, 6, 23, 0.55) !important;
}

/* Futuristic dark glass sidebar & flyout navigation rail */
html[data-vtop-dark="true"] .sidebar,
html[data-vtop-dark="true"] #sidePanel,
html[data-vtop-dark="true"] .btnBarColor,
html[data-vtop-dark="true"] #expandedSideBar,
html[data-vtop-dark="true"] .offcanvas,
html[data-vtop-dark="true"] .offcanvas-body,
html[data-vtop-dark="true"] aside {
  background-color: rgba(11, 17, 32, 0.92) !important;
  background-image: none !important;
  backdrop-filter: blur(16px) !important;
  -webkit-backdrop-filter: blur(16px) !important;
  border-color: rgba(148, 163, 184, 0.14) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] #sidePanel,
html[data-vtop-dark="true"] #expandedSideBar {
  border-right: 1px solid rgba(148, 163, 184, 0.14) !important;
}

/* Navbar container alignment parity across Light & Dark modes (never shrink-wrap after VTOP scripts) */
nav#vtopHeader#vtopHeader,
#vtopHeader {
  display: flex !important;
  align-items: center !important;
  justify-content: flex-start !important;
  flex-wrap: nowrap !important;
  width: 100% !important;
  max-width: none !important;
  min-width: 0 !important;
  box-sizing: border-box !important;
}

nav#vtopHeader#vtopHeader.fixed-top {
  left: 0 !important;
  right: 0 !important;
}

nav#vtopHeader#vtopHeader > div,
nav#vtopHeader#vtopHeader > .container-fluid,
nav#vtopHeader#vtopHeader .container-fluid,
#vtopHeader > div,
#vtopHeader > .container-fluid,
#vtopHeader .container-fluid {
  display: flex !important;
  justify-content: flex-start !important;
  align-items: center !important;
  flex-wrap: nowrap !important;
  flex: 1 1 auto !important;
  width: 100% !important;
  max-width: none !important;
  min-width: 0 !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
  box-sizing: border-box !important;
}

nav#vtopHeader#vtopHeader > .container-fluid > :is(.navbar-brand, .navbar-text, button, a) {
  flex: 0 0 auto !important;
}

nav#vtopHeader#vtopHeader > div > :has(#vtopHeaderBarControl),
nav#vtopHeader#vtopHeader > .container-fluid > :has(#vtopHeaderBarControl),
nav#vtopHeader#vtopHeader #vtopHeaderBarControl#vtopHeaderBarControl,
nav#vtopHeader#vtopHeader .navbar-collapse#vtopHeaderBarControl#vtopHeaderBarControl,
#vtopHeader #vtopHeaderBarControl,
#vtopHeader .navbar-collapse#vtopHeaderBarControl {
  display: flex !important;
  justify-content: flex-start !important;
  align-items: center !important;
  flex-wrap: nowrap !important;
  flex: 1 1 auto !important;
  width: 100% !important;
  min-width: 0 !important;
  max-width: none !important;
  box-sizing: border-box !important;
}

nav#vtopHeader#vtopHeader #vtopHeaderBarControl#vtopHeaderBarControl > #vh-next-class:not(.show),
#vtopHeader #vtopHeaderBarControl > #vh-next-class:not(.show),
#vh-next-class:not(.show) {
  display: none !important;
  margin-left: 0 !important;
}

nav#vtopHeader#vtopHeader #vtopHeaderBarControl#vtopHeaderBarControl > vtop-helper-nav-actions,
#vtopHeader #vtopHeaderBarControl > vtop-helper-nav-actions {
  margin-left: auto !important;
  margin-right: 4px !important;
}

@media (min-width: 992px) {
  nav#vtopHeader#vtopHeader #vtopHeaderBarControl#vtopHeaderBarControl > #vh-next-class.show,
  #vtopHeader #vtopHeaderBarControl > #vh-next-class.show {
    margin-left: auto !important;
    margin-right: 10px !important;
  }

  nav#vtopHeader#vtopHeader #vtopHeaderBarControl#vtopHeaderBarControl > #vh-next-class.show ~ vtop-helper-nav-actions,
  #vtopHeader #vtopHeaderBarControl > #vh-next-class.show ~ vtop-helper-nav-actions {
    margin-left: 0 !important;
  }
}

/* Collapsed sidebar flyout positioning & opaque surface across Light and Dark modes */
#sidePanel,
#sidePanel .btn-toolbar,
#sidePanel .btn-group-vertical,
#sidePanel .btn-group.dropend {
  overflow: visible !important;
}

#sidePanel#sidePanel .SideBarMenuDropDown,
#sidePanel#sidePanel .btn-group.dropend > .dropdown-menu {
  position: absolute !important;
  margin-left: 10px !important;
  margin-top: 0 !important;
  padding: 8px !important;
  min-width: 220px !important;
  border-radius: 12px !important;
  z-index: 1090 !important;
  background-color: #ffffff !important;
  background-image: none !important;
  border: 1px solid #cbd5e1 !important;
  color: #0f172a !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16) !important;
}

#sidePanel#sidePanel .SideBarMenuDropDown:not([data-popper-placement]),
#sidePanel#sidePanel .btn-group.dropend > .dropdown-menu:not([data-popper-placement]) {
  top: 0 !important;
  left: calc(100% + 10px) !important;
  right: auto !important;
  bottom: auto !important;
  margin-left: 0 !important;
}

#sidePanel .SideBarMenuDropDown .menuHeaderColor {
  padding: 8px 12px !important;
  margin-bottom: 4px !important;
  border-radius: 8px !important;
  text-align: left !important;
}

html[data-vtop-dark="true"] #sidePanel#sidePanel .SideBarMenuDropDown,
html[data-vtop-dark="true"] #sidePanel#sidePanel .btn-group.dropend > .dropdown-menu {
  background-color: #0f172a !important;
  background-image: none !important;
  border: 1px solid rgba(148, 163, 184, 0.24) !important;
  color: #f1f5f9 !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  box-shadow: 0 18px 42px rgba(2, 6, 23, 0.68) !important;
}

html[data-vtop-dark="true"] #sidePanel#sidePanel .SideBarMenuDropDown .menuHeaderColor {
  background-color: rgba(148, 163, 184, 0.1) !important;
  color: #f8fafc !important;
}

html[data-vtop-dark="true"] .SideBarMenuDropDown,
html[data-vtop-dark="true"] .dropdown-menu,
html[data-vtop-dark="true"] .list-group {
  background-color: rgba(17, 24, 39, 0.94) !important;
  background-image: none !important;
  backdrop-filter: blur(16px) !important;
  -webkit-backdrop-filter: blur(16px) !important;
  border: 1px solid rgba(148, 163, 184, 0.16) !important;
  border-radius: 12px !important;
  padding: 6px !important;
  box-shadow: 0 16px 36px rgba(2, 6, 23, 0.48) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] .SideBarMenuBtn,
html[data-vtop-dark="true"] .menuFontStyle,
html[data-vtop-dark="true"] .accordion-button,
html[data-vtop-dark="true"] .accordion-button:not(.collapsed) {
  background-color: transparent !important;
  color: var(--vh-text) !important;
  border-radius: 8px !important;
  box-shadow: none !important;
  transition: background-color 150ms ease, color 150ms ease !important;
}

html[data-vtop-dark="true"] .SideBarMenuBtn:hover,
html[data-vtop-dark="true"] .accordion-button:hover {
  background-color: var(--vh-hover) !important;
  color: #7dd3fc !important;
}

html[data-vtop-dark="true"] #sidePanel .dropdown-item,
html[data-vtop-dark="true"] #expandedSideBar .dropdown-item,
html[data-vtop-dark="true"] #expandedSideBar a.systemMainMenu,
html[data-vtop-dark="true"] #sidePanel a.systemBtnMenu,
html[data-vtop-dark="true"] .SideBarMenuDropDown .dropdown-item,
html[data-vtop-dark="true"] .dropdown-menu .dropdown-item,
html[data-vtop-dark="true"] .nav .nav-link,
html[data-vtop-dark="true"] .list-group .list-group-item {
  border-radius: 8px !important;
  padding: 8px 12px !important;
  margin: 2px 0 !important;
  border-color: rgba(148, 163, 184, 0.12) !important;
  color: #e2e8f0 !important;
  background-color: transparent !important;
  transition: background-color 150ms ease, color 150ms ease, box-shadow 150ms ease !important;
}

html[data-vtop-dark="true"] #sidePanel .dropdown-item:hover,
html[data-vtop-dark="true"] #expandedSideBar .dropdown-item:hover,
html[data-vtop-dark="true"] #expandedSideBar a.systemMainMenu:hover,
html[data-vtop-dark="true"] #sidePanel a.systemBtnMenu:hover,
html[data-vtop-dark="true"] .SideBarMenuDropDown .dropdown-item:hover,
html[data-vtop-dark="true"] .dropdown-menu .dropdown-item:hover,
html[data-vtop-dark="true"] .dropdown-menu > li > a:hover,
html[data-vtop-dark="true"] .nav .nav-link:hover,
html[data-vtop-dark="true"] .list-group .list-group-item:hover {
  background-color: var(--vh-hover) !important;
  color: #7dd3fc !important;
  box-shadow: inset 3px 0 0 #38bdf8 !important;
}

html[data-vtop-dark="true"] .nav-link.active,
html[data-vtop-dark="true"] .nav-pills .nav-link.active,
html[data-vtop-dark="true"] .list-group-item.active {
  background-color: rgba(56, 189, 248, 0.16) !important;
  border-color: rgba(56, 189, 248, 0.35) !important;
  color: #f8fafc !important;
  box-shadow: inset 3px 0 0 #38bdf8 !important;
}

/* Cards, Bootstrap 5 surfaces, modals, list groups & Hostel Leave Outings cards */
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
html[data-vtop-dark="true"] .bg-white:not(img),
html[data-vtop-dark="true"] .bg-light:not(img),
html[data-vtop-dark="true"] .bg-light-subtle,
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
html[data-vtop-dark="true"] #core-container .card,
html[data-vtop-dark="true"] #core-container .card-body,
html[data-vtop-dark="true"] #core-container .card-footer,
html[data-vtop-dark="true"] #core-container .card[class*="bg-"],
html[data-vtop-dark="true"] #core-container [class*="bg-white"]:not(img),
html[data-vtop-dark="true"] #core-container [class*="bg-light"]:not(img) {
  background-color: var(--vh-surface) !important;
  background-image: none !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] #core-container .card,
html[data-vtop-dark="true"] #core-container .box,
html[data-vtop-dark="true"] #core-container .panel,
html[data-vtop-dark="true"] #core-container .modal-content {
  border-radius: 14px !important;
  border: 1px solid rgba(148, 163, 184, 0.15) !important;
  box-shadow: 0 12px 32px rgba(2, 6, 23, 0.34) !important;
}

html[data-vtop-dark="true"] #core-container .card-body,
html[data-vtop-dark="true"] #core-container .card-footer {
  border-radius: 0 0 14px 14px !important;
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

/* Credits banner (Timetable) & status strips */
html[data-vtop-dark="true"] #core-container .tt-credits,
html[data-vtop-dark="true"] .tt-credits {
  background: rgba(56, 189, 248, 0.12) !important;
  background-color: rgba(56, 189, 248, 0.12) !important;
  background-image: none !important;
  color: #38bdf8 !important;
  border: 1px solid rgba(56, 189, 248, 0.28) !important;
  border-radius: 10px !important;
  padding: 10px 16px !important;
  margin: 10px 0 14px !important;
  font-weight: 600 !important;
}

html[data-vtop-dark="true"] .tt-credits b,
html[data-vtop-dark="true"] .tt-credits strong {
  color: #f8fafc !important;
  font-variant-numeric: tabular-nums;
}

html[data-vtop-dark="true"] .card-header,
html[data-vtop-dark="true"] .panel-heading,
html[data-vtop-dark="true"] .modal-header,
html[data-vtop-dark="true"] .modal-footer,
html[data-vtop-dark="true"] .menuHeaderColor,
html[data-vtop-dark="true"] .offcanvas-header,
html[data-vtop-dark="true"] .box-header {
  background-color: #161f30 !important;
  background-image: none !important;
  border-color: var(--vh-border) !important;
  color: var(--vh-text) !important;
}

/* Keep colorful top icon headers on Hostel Leave Outings tasteful */
html[data-vtop-dark="true"] #core-container .card-header.bg-primary,
html[data-vtop-dark="true"] #core-container .card-header.text-bg-primary {
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.36), rgba(56, 189, 248, 0.22)) !important;
  border-bottom: 1px solid rgba(56, 189, 248, 0.28) !important;
  color: #f8fafc !important;
}

html[data-vtop-dark="true"] #core-container .card-header.bg-success,
html[data-vtop-dark="true"] #core-container .card-header.text-bg-success {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.34), rgba(5, 150, 105, 0.22)) !important;
  border-bottom: 1px solid rgba(52, 211, 153, 0.28) !important;
  color: #f8fafc !important;
}

html[data-vtop-dark="true"] #core-container .card-header.bg-info,
html[data-vtop-dark="true"] #core-container .card-header.text-bg-info {
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.34), rgba(56, 189, 248, 0.22)) !important;
  border-bottom: 1px solid rgba(34, 211, 238, 0.28) !important;
  color: #f8fafc !important;
}

html[data-vtop-dark="true"] #core-container .card-header.bg-warning,
html[data-vtop-dark="true"] #core-container .card-header.text-bg-warning {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.32), rgba(217, 119, 6, 0.22)) !important;
  border-bottom: 1px solid rgba(251, 191, 36, 0.28) !important;
  color: #f8fafc !important;
}

html[data-vtop-dark="true"] #core-container .card-header.bg-danger,
html[data-vtop-dark="true"] #core-container .card-header.text-bg-danger {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.32), rgba(225, 29, 72, 0.22)) !important;
  border-bottom: 1px solid rgba(248, 113, 113, 0.28) !important;
  color: #f8fafc !important;
}

/* Override inline white, off-white, silver, and light-grey backgrounds inside VTOP pages (case-insensitive) */
html[data-vtop-dark="true"] #core-container [style*="background-color: white" i],
html[data-vtop-dark="true"] #core-container [style*="background-color:white" i],
html[data-vtop-dark="true"] #core-container [style*="background: white" i],
html[data-vtop-dark="true"] #core-container [style*="background:white" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: lightgrey" i],
html[data-vtop-dark="true"] #core-container [style*="background-color:lightgrey" i],
html[data-vtop-dark="true"] #core-container [style*="background: lightgrey" i],
html[data-vtop-dark="true"] #core-container [style*="background:lightgrey" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: lightgray" i],
html[data-vtop-dark="true"] #core-container [style*="background-color:lightgray" i],
html[data-vtop-dark="true"] #core-container [style*="background: lightgray" i],
html[data-vtop-dark="true"] #core-container [style*="background:lightgray" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: silver" i],
html[data-vtop-dark="true"] #core-container [style*="background: silver" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: gainsboro" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: whitesmoke" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: aliceblue" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: ghostwhite" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: snow" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: #fff" i],
html[data-vtop-dark="true"] #core-container [style*="background-color:#fff" i],
html[data-vtop-dark="true"] #core-container [style*="background: #fff" i],
html[data-vtop-dark="true"] #core-container [style*="background:#fff" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: rgb(2" i],
html[data-vtop-dark="true"] #core-container [style*="background-color:rgb(2" i],
html[data-vtop-dark="true"] #core-container [style*="background: rgb(2" i],
html[data-vtop-dark="true"] #core-container [style*="background:rgb(2" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: rgba(25" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: rgba(24" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: rgba(23" i],
html[data-vtop-dark="true"] #core-container [style*="background: rgba(25" i],
html[data-vtop-dark="true"] #core-container [style*="background: rgba(24" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: #c" i],
html[data-vtop-dark="true"] #core-container [style*="background-color:#c" i],
html[data-vtop-dark="true"] #core-container [style*="background: #c" i],
html[data-vtop-dark="true"] #core-container [style*="background:#c" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: #d" i],
html[data-vtop-dark="true"] #core-container [style*="background-color:#d" i],
html[data-vtop-dark="true"] #core-container [style*="background: #d" i],
html[data-vtop-dark="true"] #core-container [style*="background:#d" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: #e" i],
html[data-vtop-dark="true"] #core-container [style*="background-color:#e" i],
html[data-vtop-dark="true"] #core-container [style*="background: #e" i],
html[data-vtop-dark="true"] #core-container [style*="background:#e" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: #f" i],
html[data-vtop-dark="true"] #core-container [style*="background-color:#f" i],
html[data-vtop-dark="true"] #core-container [style*="background: #f" i],
html[data-vtop-dark="true"] #core-container [style*="background:#f" i] {
  background-color: var(--vh-surface) !important;
  background-image: none !important;
  color: var(--vh-text) !important;
}

/* Force crisp accessible light text on headings, labels, card titles, and dark utility classes */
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
html[data-vtop-dark="true"] .fg-black,
html[data-vtop-dark="true"] #core-container .card h1,
html[data-vtop-dark="true"] #core-container .card h2,
html[data-vtop-dark="true"] #core-container .card h3,
html[data-vtop-dark="true"] #core-container .card h4,
html[data-vtop-dark="true"] #core-container .card h5,
html[data-vtop-dark="true"] #core-container .card h6,
html[data-vtop-dark="true"] #core-container .card .card-title {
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
html[data-vtop-dark="true"] .form-text,
html[data-vtop-dark="true"] #core-container .card-subtitle,
html[data-vtop-dark="true"] #core-container .card .text-muted {
  color: var(--vh-text-muted) !important;
}

/* Override inline dark colors (black/navy/dark-blue/dark-grey hexes) inside VTOP content */
html[data-vtop-dark="true"] #core-container [style*="color:#0" i],
html[data-vtop-dark="true"] #core-container [style*="color: #0" i],
html[data-vtop-dark="true"] #core-container [style*="color:#1" i],
html[data-vtop-dark="true"] #core-container [style*="color: #1" i],
html[data-vtop-dark="true"] #core-container [style*="color:#2" i],
html[data-vtop-dark="true"] #core-container [style*="color: #2" i],
html[data-vtop-dark="true"] #core-container [style*="color:#3" i],
html[data-vtop-dark="true"] #core-container [style*="color: #3" i],
html[data-vtop-dark="true"] #core-container [style*="color:#4" i],
html[data-vtop-dark="true"] #core-container [style*="color: #4" i],
html[data-vtop-dark="true"] #core-container [style*="color:#5" i],
html[data-vtop-dark="true"] #core-container [style*="color: #5" i],
html[data-vtop-dark="true"] #core-container [style*="color:#6" i],
html[data-vtop-dark="true"] #core-container [style*="color: #6" i],
html[data-vtop-dark="true"] #core-container [style*="color: black" i],
html[data-vtop-dark="true"] #core-container [style*="color:black" i],
html[data-vtop-dark="true"] #core-container [style*="color: gray" i],
html[data-vtop-dark="true"] #core-container [style*="color: grey" i],
html[data-vtop-dark="true"] #core-container [style*="color: navy" i],
html[data-vtop-dark="true"] #core-container [style*="color:navy" i],
html[data-vtop-dark="true"] #core-container [style*="color: darkblue" i],
html[data-vtop-dark="true"] #core-container [style*="color:darkblue" i],
html[data-vtop-dark="true"] #core-container [style*="color: blue" i],
html[data-vtop-dark="true"] #core-container [style*="color:blue" i],
html[data-vtop-dark="true"] #core-container [style*="color: rgb(0" i],
html[data-vtop-dark="true"] #core-container [style*="color:rgb(0" i],
html[data-vtop-dark="true"] #core-container [style*="color: rgb(3" i],
html[data-vtop-dark="true"] #core-container [style*="color: rgb(5" i],
html[data-vtop-dark="true"] #core-container [style*="color: rgb(6" i],
html[data-vtop-dark="true"] #core-container [style*="color: rgb(8" i],
html[data-vtop-dark="true"] #core-container font[color] {
  color: var(--vh-text) !important;
}

/* Brighten red/green status text (e.g., Subject to Offering) */
html[data-vtop-dark="true"] #core-container [style*="color: green" i],
html[data-vtop-dark="true"] #core-container [style*="color:green" i] {
  color: #4ade80 !important;
}

html[data-vtop-dark="true"] .text-danger,
html[data-vtop-dark="true"] .link-danger,
html[data-vtop-dark="true"] a.text-danger,
html[data-vtop-dark="true"] #core-container [style*="color: red" i],
html[data-vtop-dark="true"] #core-container [style*="color:red" i],
html[data-vtop-dark="true"] #core-container [style*="color: darkred" i],
html[data-vtop-dark="true"] #core-container [style*="color:darkred" i],
html[data-vtop-dark="true"] #core-container [style*="color: maroon" i],
html[data-vtop-dark="true"] #core-container [style*="color:maroon" i],
html[data-vtop-dark="true"] #core-container [style*="color:#8b" i],
html[data-vtop-dark="true"] #core-container [style*="color: #8b" i],
html[data-vtop-dark="true"] #core-container [style*="color:#9" i],
html[data-vtop-dark="true"] #core-container [style*="color: #9" i],
html[data-vtop-dark="true"] #core-container [style*="color:#a" i],
html[data-vtop-dark="true"] #core-container [style*="color: #a" i],
html[data-vtop-dark="true"] #core-container [style*="color:#b" i],
html[data-vtop-dark="true"] #core-container [style*="color: #b" i],
html[data-vtop-dark="true"] #core-container [style*="color:#c" i],
html[data-vtop-dark="true"] #core-container [style*="color: #c" i],
html[data-vtop-dark="true"] #core-container [style*="color:#d" i],
html[data-vtop-dark="true"] #core-container [style*="color: #d" i],
html[data-vtop-dark="true"] #core-container [style*="color:#f00" i],
html[data-vtop-dark="true"] #core-container [style*="color: #f00" i],
html[data-vtop-dark="true"] #core-container [style*="color:#ff0000" i],
html[data-vtop-dark="true"] #core-container [style*="color: #ff0000" i] {
  color: #fb7185 !important;
}

/* Badges & counter pills (including Hostel Leave Outing counter pills) */
html[data-vtop-dark="true"] #core-container .badge,
html[data-vtop-dark="true"] #core-container .rounded-pill,
html[data-vtop-dark="true"] #core-container .card [class*="rounded-pill"],
html[data-vtop-dark="true"] .badge.bg-light,
html[data-vtop-dark="true"] .badge.bg-white,
html[data-vtop-dark="true"] .badge.text-bg-light,
html[data-vtop-dark="true"] .badge.bg-secondary,
html[data-vtop-dark="true"] .rounded-pill.bg-white,
html[data-vtop-dark="true"] .rounded-pill.bg-light,
html[data-vtop-dark="true"] #core-container .badge.bg-white,
html[data-vtop-dark="true"] #core-container .badge.bg-light,
html[data-vtop-dark="true"] #core-container .badge.text-bg-light,
html[data-vtop-dark="true"] #core-container .rounded-pill.bg-white,
html[data-vtop-dark="true"] #core-container .rounded-pill.bg-light,
html[data-vtop-dark="true"] #core-container [class*="badge"][class*="light"],
html[data-vtop-dark="true"] #core-container [class*="pill"][class*="white"] {
  background-color: #0f172a !important;
  color: #f1f5f9 !important;
  border: 1px solid #334155 !important;
  border-radius: 999px !important;
}

html[data-vtop-dark="true"] #core-container .badge.bg-primary,
html[data-vtop-dark="true"] .badge.bg-primary {
  background-color: rgba(56, 189, 248, 0.2) !important;
  color: #7dd3fc !important;
  border: 1px solid rgba(56, 189, 248, 0.35) !important;
}

html[data-vtop-dark="true"] #core-container .badge.bg-info,
html[data-vtop-dark="true"] #core-container .badge.text-bg-info,
html[data-vtop-dark="true"] .badge.bg-info,
html[data-vtop-dark="true"] .badge.text-bg-info {
  background-color: rgba(56, 189, 248, 0.2) !important;
  color: #7dd3fc !important;
  border: 1px solid rgba(56, 189, 248, 0.35) !important;
}

html[data-vtop-dark="true"] #core-container .badge.bg-success,
html[data-vtop-dark="true"] #core-container .badge.text-bg-success,
html[data-vtop-dark="true"] .badge.bg-success,
html[data-vtop-dark="true"] .badge.text-bg-success {
  background-color: rgba(34, 197, 94, 0.2) !important;
  color: #86efac !important;
  border: 1px solid rgba(34, 197, 94, 0.35) !important;
}

html[data-vtop-dark="true"] #core-container .badge.bg-warning,
html[data-vtop-dark="true"] #core-container .badge.text-bg-warning,
html[data-vtop-dark="true"] .badge.bg-warning,
html[data-vtop-dark="true"] .badge.text-bg-warning {
  background-color: rgba(251, 191, 36, 0.2) !important;
  color: #fde68a !important;
  border: 1px solid rgba(251, 191, 36, 0.35) !important;
}

html[data-vtop-dark="true"] #core-container .badge.bg-danger,
html[data-vtop-dark="true"] #core-container .badge.text-bg-danger,
html[data-vtop-dark="true"] .badge.bg-danger,
html[data-vtop-dark="true"] .badge.text-bg-danger {
  background-color: rgba(248, 113, 113, 0.2) !important;
  color: #fca5a5 !important;
  border: 1px solid rgba(248, 113, 113, 0.35) !important;
}

/* Tables, elevated table cards & Weekend Outing form tables */
html[data-vtop-dark="true"] .table {
  --bs-table-bg: #111827;
  --bs-table-striped-bg: #0d1320;
  --bs-table-hover-bg: rgba(148, 163, 184, 0.08);
  --bs-table-active-bg: rgba(148, 163, 184, 0.12);
  --bs-table-color: #f1f5f9;
  --bs-table-striped-color: #f1f5f9;
  --bs-table-hover-color: #f1f5f9;
  --bs-table-active-color: #f1f5f9;
  --bs-table-border-color: rgba(148, 163, 184, 0.14);
  --bs-table-accent-bg: transparent;
}

html[data-vtop-dark="true"] #core-container .table-responsive,
html[data-vtop-dark="true"] #core-container .fixedTableContainer {
  border-radius: 12px !important;
  border: 1px solid rgba(148, 163, 184, 0.15) !important;
  background-color: #111827 !important;
  overflow-x: auto !important;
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
html[data-vtop-dark="true"] table[bgcolor],
html[data-vtop-dark="true"] #core-container table,
html[data-vtop-dark="true"] #core-container table tr,
html[data-vtop-dark="true"] #core-container table td,
html[data-vtop-dark="true"] #core-container table th {
  background-color: var(--vh-surface) !important;
  background-image: none !important;
  box-shadow: none !important;
  border-color: rgba(148, 163, 184, 0.14) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] #core-container table {
  border-collapse: collapse !important;
  border-spacing: 0 !important;
  font-variant-numeric: tabular-nums;
}

html[data-vtop-dark="true"] #core-container table td,
html[data-vtop-dark="true"] #core-container table th {
  padding: 10px 14px !important;
  border-width: 1px !important;
  border-style: solid !important;
  border-color: rgba(148, 163, 184, 0.14) !important;
}

html[data-vtop-dark="true"] #core-container table[border],
html[data-vtop-dark="true"] #core-container table[border] td,
html[data-vtop-dark="true"] #core-container table[border] th,
html[data-vtop-dark="true"] #core-container .table-bordered td,
html[data-vtop-dark="true"] #core-container .table-bordered th {
  border-width: 1px !important;
  border-style: solid !important;
  border-color: rgba(148, 163, 184, 0.16) !important;
  padding: 10px 14px !important;
}

/* Weekend Outing Request & form tables: strip light backgrounds, padding strips, and floating inner boxes */
html[data-vtop-dark="true"] #core-container form table,
html[data-vtop-dark="true"] #core-container form table tbody,
html[data-vtop-dark="true"] #core-container form table tr,
html[data-vtop-dark="true"] #core-container form table td,
html[data-vtop-dark="true"] #core-container form table th {
  background-color: #111827 !important;
  background-image: none !important;
  border-color: rgba(148, 163, 184, 0.16) !important;
  color: #f1f5f9 !important;
}

html[data-vtop-dark="true"] #core-container form table tbody > tr:nth-of-type(odd),
html[data-vtop-dark="true"] #core-container form table tbody > tr:nth-of-type(odd) > td,
html[data-vtop-dark="true"] #core-container form table tbody > tr:nth-of-type(odd) > th {
  background-color: #161f30 !important;
}

html[data-vtop-dark="true"] #core-container form table td > div:not(.d-grid):not(.input-group):not(.btn-group),
html[data-vtop-dark="true"] #core-container form table td > span:not(.badge):not(.rounded-pill),
html[data-vtop-dark="true"] #core-container form table td > center,
html[data-vtop-dark="true"] #core-container form table td > p {
  background-color: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
}

html[data-vtop-dark="true"] #core-container form table td,
html[data-vtop-dark="true"] #core-container form table th,
html[data-vtop-dark="true"] #core-container form label,
html[data-vtop-dark="true"] #core-container form b,
html[data-vtop-dark="true"] #core-container form strong,
html[data-vtop-dark="true"] #core-container form font {
  color: #f1f5f9 !important;
}

html[data-vtop-dark="true"] #core-container tr.even,
html[data-vtop-dark="true"] #core-container tr.even > td {
  background-color: var(--vh-surface) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] #core-container tr.odd,
html[data-vtop-dark="true"] #core-container tr.odd > td,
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

html[data-vtop-dark="true"] #core-container tbody > tr:hover > td,
html[data-vtop-dark="true"] .table-hover > tbody > tr:hover,
html[data-vtop-dark="true"] .table-hover > tbody > tr:hover > * {
  background-color: var(--vh-hover) !important;
  color: var(--vh-text) !important;
  transition: background-color 150ms ease;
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
  background-color: #161f30 !important;
  border-color: rgba(148, 163, 184, 0.18) !important;
  color: #cbd5e1 !important;
  font-weight: 600 !important;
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
  background-color: rgba(16, 185, 129, 0.14) !important;
  color: #6ee7b7 !important;
}

/* DataTables controls: Show entries select, Search input, pagination pills */
html[data-vtop-dark="true"] .dataTables_wrapper {
  color: var(--vh-text-muted) !important;
  font-variant-numeric: tabular-nums;
}

html[data-vtop-dark="true"] .dataTables_wrapper .dataTables_length select,
html[data-vtop-dark="true"] .dataTables_wrapper .dt-length select,
html[data-vtop-dark="true"] .dataTables_wrapper .dataTables_filter input,
html[data-vtop-dark="true"] .dataTables_wrapper .dt-search input {
  background-color: #090d16 !important;
  border: 1px solid rgba(148, 163, 184, 0.2) !important;
  border-radius: 8px !important;
  color: #f1f5f9 !important;
  padding: 6px 10px !important;
  transition: border-color 150ms ease, box-shadow 150ms ease !important;
}

html[data-vtop-dark="true"] .dataTables_wrapper .dataTables_length select:focus,
html[data-vtop-dark="true"] .dataTables_wrapper .dataTables_filter input:focus,
html[data-vtop-dark="true"] .dataTables_wrapper .dt-search input:focus {
  outline: none !important;
  border-color: #38bdf8 !important;
  box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.18) !important;
}

html[data-vtop-dark="true"] .dataTables_wrapper .dataTables_paginate .paginate_button,
html[data-vtop-dark="true"] .pagination .page-link {
  border-radius: 8px !important;
  border: 1px solid rgba(148, 163, 184, 0.16) !important;
  background: #111827 !important;
  background-image: none !important;
  color: #94a3b8 !important;
  padding: 6px 12px !important;
  margin: 0 2px !important;
  transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease !important;
}

html[data-vtop-dark="true"] .dataTables_wrapper .dataTables_paginate .paginate_button:hover:not(.disabled),
html[data-vtop-dark="true"] .pagination .page-link:hover {
  border-color: rgba(56, 189, 248, 0.45) !important;
  background: rgba(56, 189, 248, 0.12) !important;
  color: #f8fafc !important;
}

html[data-vtop-dark="true"] .dataTables_wrapper .dataTables_paginate .paginate_button.current,
html[data-vtop-dark="true"] .pagination .page-item.active .page-link {
  background: rgba(56, 189, 248, 0.18) !important;
  border-color: rgba(56, 189, 248, 0.5) !important;
  color: #38bdf8 !important;
  font-weight: 600 !important;
}

/* Inputs, selects & native buttons */
html[data-vtop-dark="true"] input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]),
html[data-vtop-dark="true"] select,
html[data-vtop-dark="true"] textarea,
html[data-vtop-dark="true"] .form-control:not(img),
html[data-vtop-dark="true"] .form-select {
  background-color: #090d16 !important;
  border: 1px solid rgba(148, 163, 184, 0.2) !important;
  border-radius: 8px !important;
  color: var(--vh-text) !important;
  transition: border-color 150ms ease, box-shadow 150ms ease !important;
}

html[data-vtop-dark="true"] input:focus,
html[data-vtop-dark="true"] select:focus,
html[data-vtop-dark="true"] textarea:focus,
html[data-vtop-dark="true"] .form-control:not(img):focus,
html[data-vtop-dark="true"] .form-select:focus {
  outline: none !important;
  border-color: #38bdf8 !important;
  box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.18) !important;
}

html[data-vtop-dark="true"] select option {
  background-color: var(--vh-surface) !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] input::placeholder,
html[data-vtop-dark="true"] textarea::placeholder {
  color: var(--vh-text-muted) !important;
}

/* Dark mode input-group addon (e.g. Login page person icon) & Chrome/Firefox autofill override */
html[data-vtop-dark="true"] .input-group-text,
html[data-vtop-dark="true"] .input-group-addon {
  background-color: #162032 !important;
  background-image: none !important;
  border: 1px solid rgba(148, 163, 184, 0.2) !important;
  color: #cbd5e1 !important;
}

html[data-vtop-dark="true"] .input-group-text :is(i, svg, span),
html[data-vtop-dark="true"] .input-group-addon :is(i, svg, span) {
  color: #cbd5e1 !important;
}

/* Separate :-webkit-autofill and :autofill rule blocks so neither engine discards the rule list */
html[data-vtop-dark="true"] input:-webkit-autofill,
html[data-vtop-dark="true"] input:-webkit-autofill:hover,
html[data-vtop-dark="true"] input:-webkit-autofill:focus,
html[data-vtop-dark="true"] input:-webkit-autofill:active,
html[data-vtop-dark="true"] select:-webkit-autofill,
html[data-vtop-dark="true"] select:-webkit-autofill:hover,
html[data-vtop-dark="true"] select:-webkit-autofill:focus,
html[data-vtop-dark="true"] textarea:-webkit-autofill,
html[data-vtop-dark="true"] textarea:-webkit-autofill:hover,
html[data-vtop-dark="true"] textarea:-webkit-autofill:focus {
  box-shadow: 0 0 0 1000px #0f172a inset !important;
  background-color: #0f172a !important;
  background-image: none !important;
  -webkit-text-fill-color: #f1f5f9 !important;
  color: #f1f5f9 !important;
  caret-color: #f1f5f9 !important;
  border-color: rgba(148, 163, 184, 0.22) !important;
  filter: none !important;
  transition: background-color 99999s ease-in-out 0s;
}

html[data-vtop-dark="true"] input:autofill,
html[data-vtop-dark="true"] input:autofill:hover,
html[data-vtop-dark="true"] input:autofill:focus,
html[data-vtop-dark="true"] input:autofill:active,
html[data-vtop-dark="true"] select:autofill,
html[data-vtop-dark="true"] select:autofill:hover,
html[data-vtop-dark="true"] select:autofill:focus,
html[data-vtop-dark="true"] textarea:autofill,
html[data-vtop-dark="true"] textarea:autofill:hover,
html[data-vtop-dark="true"] textarea:autofill:focus {
  box-shadow: 0 0 0 1000px #0f172a inset !important;
  background-color: #0f172a !important;
  background-image: none !important;
  -webkit-text-fill-color: #f1f5f9 !important;
  color: #f1f5f9 !important;
  caret-color: #f1f5f9 !important;
  border-color: rgba(148, 163, 184, 0.22) !important;
  filter: none !important;
  transition: background-color 99999s ease-in-out 0s;
}

/* Protect VTOP's native image CAPTCHA from dark-mode background/filter/size overrides */
#captchaBlock img,
img[alt*="captcha" i],
img[src^="data:image"],
html[data-vtop-dark="true"] #captchaBlock img,
html[data-vtop-dark="true"] img[alt*="captcha" i],
html[data-vtop-dark="true"] img[src^="data:image"] {
  display: inline-block !important;
  width: auto !important;
  height: auto !important;
  max-width: 100% !important;
  visibility: visible !important;
  opacity: 1 !important;
  background: transparent !important;
  border: none !important;
  padding: 0 !important;
  filter: none !important;
}

/* Scope overflow/card containment strictly to Google reCAPTCHA so native #captchaBlock image CAPTCHA is untouched */
.card:has(.g-recaptcha),
.card:has(.grecaptcha-badge),
.card:has(iframe[src*="recaptcha" i]),
.card:has(iframe[title*="recaptcha" i]),
.login-box:has(.g-recaptcha),
.login-box:has(iframe[src*="recaptcha" i]),
form[action*="/vtop/login" i] .card:has(.g-recaptcha),
form[action*="/vtop/login" i] .card:has(iframe[src*="recaptcha" i]) {
  width: min(100%, 400px);
  max-width: 100% !important;
  margin-left: auto;
  margin-right: auto;
  overflow: hidden !important;
  box-sizing: border-box !important;
}

.card:has(.g-recaptcha) > .card-body,
.card:has(iframe[src*="recaptcha" i]) > .card-body,
.card-body:has(.g-recaptcha),
.card-body:has(iframe[src*="recaptcha" i]),
form[action*="/vtop/login" i]:has(.g-recaptcha),
form[action*="/vtop/login" i]:has(iframe[src*="recaptcha" i]) {
  max-width: 100% !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}

.g-recaptcha {
  container-type: inline-size;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  width: 100% !important;
  max-width: 100% !important;
  height: auto !important;
  min-height: 0 !important;
  overflow: hidden !important;
  margin: 12px auto 16px !important;
  padding: 0 !important;
  clear: both !important;
  box-sizing: border-box !important;
}

.g-recaptcha > div {
  width: min(304px, 100%) !important;
  max-width: 100% !important;
  overflow: hidden !important;
  height: auto !important;
  margin: 0 auto !important;
  box-sizing: border-box !important;
}

.g-recaptcha iframe,
iframe[src*="recaptcha" i],
iframe[title*="recaptcha" i] {
  display: block !important;
  max-width: 100% !important;
  border-radius: 6px;
}

@container (max-width: 310px) {
  .g-recaptcha > div {
    width: 304px !important;
    max-width: none !important;
    transform: scale(0.82);
    transform-origin: top center;
    margin-bottom: -14px !important;
  }
}

@media (max-width: 420px) {
  .g-recaptcha > div {
    width: 304px !important;
    max-width: none !important;
    transform: scale(0.82);
    transform-origin: top center;
    margin-bottom: -14px !important;
  }
}

[data-vh-hidden-recaptcha="true"],
.g-recaptcha[data-vh-hidden-recaptcha="true"],
.grecaptcha-badge[data-vh-hidden-recaptcha="true"],
iframe[src*="recaptcha" i][data-vh-hidden-recaptcha="true"],
iframe[title*="recaptcha" i][data-vh-hidden-recaptcha="true"],
html[data-vtop-dark="true"] [data-vh-hidden-recaptcha="true"] {
  display: none !important;
  visibility: hidden !important;
}

html[data-vtop-dark="true"] .btn-light,
html[data-vtop-dark="true"] .btn-default,
html[data-vtop-dark="true"] .btn-outline-dark,
html[data-vtop-dark="true"] .btn-outline-secondary,
html[data-vtop-dark="true"] #core-container input[type="button"],
html[data-vtop-dark="true"] #core-container input[type="reset"] {
  background-color: var(--vh-surface-alt) !important;
  border: 1px solid rgba(148, 163, 184, 0.2) !important;
  border-radius: 8px !important;
  color: var(--vh-text) !important;
}

html[data-vtop-dark="true"] #core-container input[type="submit"],
html[data-vtop-dark="true"] #core-container button[type="submit"],
html[data-vtop-dark="true"] #core-container .btn-primary,
html[data-vtop-dark="true"] #core-container .btn-success {
  background-color: #0284c7 !important;
  background-image: none !important;
  border: 1px solid #38bdf8 !important;
  border-radius: 9px !important;
  color: #ffffff !important;
  font-weight: 600 !important;
  padding: 8px 18px !important;
  box-shadow: 0 4px 14px rgba(2, 132, 199, 0.28) !important;
  transition: background-color 150ms ease, box-shadow 150ms ease !important;
}

html[data-vtop-dark="true"] #core-container input[type="submit"]:hover,
html[data-vtop-dark="true"] #core-container button[type="submit"]:hover,
html[data-vtop-dark="true"] #core-container .btn-primary:hover {
  background-color: #0369a1 !important;
  box-shadow: 0 0 18px rgba(56, 189, 248, 0.35) !important;
}

html[data-vtop-dark="true"] a:not(.btn),
html[data-vtop-dark="true"] a:not(.btn):visited {
  color: #38bdf8 !important;
}

html[data-vtop-dark="true"] a:not(.btn):hover {
  color: #7dd3fc !important;
}

html[data-vtop-dark="true"] a.text-danger,
html[data-vtop-dark="true"] #core-container a[style*="color: red" i],
html[data-vtop-dark="true"] #core-container a[style*="color:red" i],
html[data-vtop-dark="true"] #core-container a[style*="color: darkred" i],
html[data-vtop-dark="true"] #core-container a[style*="color:darkred" i],
html[data-vtop-dark="true"] #core-container a[style*="color: maroon" i] {
  color: #fb7185 !important;
}

html[data-vtop-dark="true"] hr,
html[data-vtop-dark="true"] .border,
html[data-vtop-dark="true"] .border-bottom,
html[data-vtop-dark="true"] .border-top {
  border-color: var(--vh-border) !important;
}

/* Runtime computed-style sanitizer overrides (beats AJAX fragment <style> tags cleanly) */
html[data-vtop-dark="true"] body [data-vtop-dark-surface="elevated"] {
  background-color: #111827 !important;
  background-image: none !important;
  border-color: rgba(148, 163, 184, 0.16) !important;
  color: #f1f5f9 !important;
}

html[data-vtop-dark="true"] body [data-vtop-dark-surface="cell"] {
  background-color: #161f30 !important;
  background-image: none !important;
  border-width: 1px !important;
  border-style: solid !important;
  border-color: rgba(148, 163, 184, 0.16) !important;
  color: #f1f5f9 !important;
}

html[data-vtop-dark="true"] body tr:nth-of-type(even) > [data-vtop-dark-surface="cell"] {
  background-color: #111827 !important;
}

html[data-vtop-dark="true"] body table:has([data-vtop-dark-surface="cell"]) {
  border-collapse: collapse !important;
  border-spacing: 0 !important;
}

html[data-vtop-dark="true"] body [data-vtop-dark-text="light"] {
  color: #f1f5f9 !important;
}

/* Registered Courses table (table.tt-table on Timetable): works cleanly in BOTH Light & Dark Modes */
#core-container .table-responsive:has(table.tt-table),
#core-container #getStudentDetails .table-responsive {
  max-width: 100% !important;
  overflow-x: auto !important;
  -webkit-overflow-scrolling: touch;
  border-radius: 12px !important;
}

#core-container table.tt-table {
  width: max-content !important;
  min-width: 100% !important;
  table-layout: auto !important;
  border-collapse: collapse !important;
}

#core-container table.tt-table :is(th, td) {
  padding: 12px 14px !important;
  line-height: 1.45 !important;
  vertical-align: middle !important;
  text-align: left !important;
}

#core-container table.tt-table :is(th, td):is(:nth-child(1), :nth-child(2), :nth-child(5)) {
  text-align: center !important;
}

#core-container table.tt-table :is(th, td):is(:nth-child(2), :nth-child(5), :nth-child(8), :nth-child(9), :nth-child(11), :nth-child(12)) {
  white-space: nowrap !important;
}

#core-container table.tt-table :is(th, td):nth-child(4) {
  min-width: 240px !important;
}

#core-container table.tt-table :is(th, td):nth-child(10) {
  min-width: 190px !important;
}

#core-container table.tt-table :is(th, td):last-child {
  text-align: left !important;
  white-space: nowrap !important;
}

#core-container table.tt-table td:is(:nth-child(4), :nth-child(9), :nth-child(10)) > div:first-child {
  color: #0f172a !important;
  font-weight: 600 !important;
}

#core-container table.tt-table td:is(:nth-child(4), :nth-child(9), :nth-child(10)) > div:nth-child(n + 2) {
  color: #475569 !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  margin-top: 2px;
}

html[data-vtop-dark="true"] #core-container table.tt-table td:is(:nth-child(4), :nth-child(9), :nth-child(10)) > div:first-child {
  color: #f8fafc !important;
}

html[data-vtop-dark="true"] #core-container table.tt-table td:is(:nth-child(4), :nth-child(9), :nth-child(10)) > div:nth-child(n + 2) {
  color: #94a3b8 !important;
}

/* Status cells (Subject to Offering / Registered...): sleek dot + clean colored text across Light & Dark */
#core-container table.tt-table td:last-child > :is(span, font) {
  display: inline !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  font-size: 12.5px !important;
  font-weight: 600 !important;
  white-space: nowrap !important;
  color: #16a34a !important;
}

#core-container table.tt-table td:last-child > :is(span, font)::before {
  content: '';
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: 7px;
  border-radius: 999px;
  background: currentColor;
  vertical-align: middle;
}

#core-container table.tt-table td:last-child > :is(span[style*="red" i], font[color*="red" i]) {
  color: #dc2626 !important;
}

html[data-vtop-dark="true"] #core-container table.tt-table td:last-child > :is(span, font) {
  color: #34d399 !important;
}

html[data-vtop-dark="true"] #core-container table.tt-table td:last-child > :is(span[style*="red" i], font[color*="red" i]) {
  color: #fb7185 !important;
}
`;
