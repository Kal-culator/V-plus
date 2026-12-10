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

/* Collapsed sidebar flyout positioning, frosted glass surfaces & dead-zone hover bridge across Light and Dark modes */
#sidePanel,
#sidePanel .btn-toolbar,
#sidePanel .btn-group-vertical,
#sidePanel .btn-group.dropend {
  overflow: visible !important;
}

#sidePanel#sidePanel .btn-group.dropend {
  position: relative !important;
}

#sidePanel#sidePanel .SideBarMenuDropDown,
#sidePanel#sidePanel .btn-group.dropend > .dropdown-menu {
  position: absolute !important;
  margin-left: 10px !important;
  margin-top: var(--vh-flyout-shift, 0px) !important;
  padding: 6px !important;
  min-width: 220px !important;
  max-height: calc(100vh - 82px) !important;
  overflow-y: auto !important;
  overflow-x: hidden !important;
  overscroll-behavior: contain !important;
  scrollbar-width: thin;
  scrollbar-color: rgba(148, 163, 184, 0.35) transparent;
  border-radius: 12px !important;
  z-index: 1090 !important;
  background: rgba(255, 255, 255, 0.88) !important;
  background-color: rgba(255, 255, 255, 0.88) !important;
  background-image: none !important;
  backdrop-filter: blur(16px) saturate(150%) !important;
  -webkit-backdrop-filter: blur(16px) saturate(150%) !important;
  border: 1px solid rgba(15, 23, 42, 0.12) !important;
  color: #0f172a !important;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.14) !important;
}

#sidePanel#sidePanel :is(.SideBarMenuDropDown, .btn-group.dropend > .dropdown-menu)::-webkit-scrollbar {
  width: 6px;
}

#sidePanel#sidePanel :is(.SideBarMenuDropDown, .btn-group.dropend > .dropdown-menu)::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.35);
  border-radius: 999px;
}

#sidePanel#sidePanel .SideBarMenuDropDown::before,
#sidePanel#sidePanel .btn-group.dropend > .dropdown-menu::before {
  content: '' !important;
  position: absolute !important;
  top: -8px !important;
  bottom: -8px !important;
  left: -16px !important;
  width: 18px !important;
  background: transparent !important;
  pointer-events: auto !important;
}

#sidePanel#sidePanel .btn-group.dropend:is(:hover, :focus-within)::after {
  content: '' !important;
  position: absolute !important;
  top: -8px !important;
  bottom: -8px !important;
  right: -20px !important;
  width: 24px !important;
  background: transparent !important;
  pointer-events: auto !important;
  z-index: 1089 !important;
}

#sidePanel#sidePanel .btn-group.dropend:is(:hover, :focus-within) > .dropdown-menu,
#sidePanel#sidePanel .btn-group.dropend:is(:hover, :focus-within) > .SideBarMenuDropDown,
#sidePanel#sidePanel .btn-group.dropend > .dropdown-menu:hover,
#sidePanel#sidePanel .btn-group.dropend > .SideBarMenuDropDown:hover {
  display: block !important;
  opacity: 1 !important;
  visibility: visible !important;
  pointer-events: auto !important;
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
  padding: 6px 10px !important;
  margin-bottom: 3px !important;
  border-radius: 8px !important;
  text-align: left !important;
  background-color: rgba(15, 23, 42, 0.05) !important;
  color: #0f172a !important;
}

#sidePanel#sidePanel .SideBarMenuDropDown :is(.accordion, .accordion-item, .accordion-body, .accordion-collapse) {
  background: transparent !important;
  background-color: transparent !important;
  border-color: rgba(15, 23, 42, 0.1) !important;
}

#sidePanel#sidePanel .SideBarMenuDropDown :is(.dropdown-item, a.systemBtnMenu, .accordion-button) {
  border-radius: 8px !important;
  padding: 6px 10px !important;
  margin: 1px 0 !important;
  font-size: 13px !important;
  line-height: 1.35 !important;
  color: #0f172a !important;
  background-color: transparent !important;
  box-shadow: none !important;
  transition: background-color 150ms ease, color 150ms ease !important;
}

#sidePanel#sidePanel .SideBarMenuDropDown :is(.dropdown-item, a.systemBtnMenu, .accordion-button):hover,
#sidePanel#sidePanel .SideBarMenuDropDown :is(.dropdown-item, a.systemBtnMenu, .accordion-button):focus-visible {
  background-color: rgba(2, 132, 199, 0.12) !important;
  color: #0369a1 !important;
}

html[data-vtop-dark="true"] #sidePanel#sidePanel .SideBarMenuDropDown,
html[data-vtop-dark="true"] #sidePanel#sidePanel .btn-group.dropend > .dropdown-menu {
  background: rgba(15, 23, 42, 0.86) !important;
  background-color: rgba(15, 23, 42, 0.86) !important;
  background-image: none !important;
  backdrop-filter: blur(16px) saturate(150%) !important;
  -webkit-backdrop-filter: blur(16px) saturate(150%) !important;
  border: 1px solid rgba(148, 163, 184, 0.24) !important;
  color: #f1f5f9 !important;
  box-shadow: 0 18px 42px rgba(2, 6, 23, 0.62) !important;
}

html[data-vtop-dark="true"] #sidePanel#sidePanel .SideBarMenuDropDown .menuHeaderColor {
  background-color: rgba(148, 163, 184, 0.12) !important;
  color: #f8fafc !important;
}

html[data-vtop-dark="true"] #sidePanel#sidePanel .SideBarMenuDropDown :is(.accordion, .accordion-item, .accordion-body, .accordion-collapse) {
  background: transparent !important;
  background-color: transparent !important;
  border-color: rgba(148, 163, 184, 0.14) !important;
}

html[data-vtop-dark="true"] #sidePanel#sidePanel .SideBarMenuDropDown :is(.dropdown-item, a.systemBtnMenu, .accordion-button) {
  color: #e2e8f0 !important;
  background-color: transparent !important;
}

html[data-vtop-dark="true"] #sidePanel#sidePanel .SideBarMenuDropDown :is(.dropdown-item, a.systemBtnMenu, .accordion-button):hover,
html[data-vtop-dark="true"] #sidePanel#sidePanel .SideBarMenuDropDown :is(.dropdown-item, a.systemBtnMenu, .accordion-button):focus-visible {
  background-color: rgba(148, 163, 184, 0.14) !important;
  color: #7dd3fc !important;
  box-shadow: inset 3px 0 0 #38bdf8 !important;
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

html[data-vtop-dark="true"] #core-container .nav-tabs,
html[data-vtop-dark="true"] #core-container .nav-pills {
  border-bottom: 1px solid var(--vh-border) !important;
  gap: 6px !important;
  padding-bottom: 6px !important;
}

html[data-vtop-dark="true"] .nav-link.active,
html[data-vtop-dark="true"] .nav-tabs .nav-link.active,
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

/* SweetAlert v1 & v2 obsidian Dark Mode */
html[data-vtop-dark="true"] .swal-overlay,
html[data-vtop-dark="true"] .swal2-container {
  background: rgba(2, 6, 23, 0.72) !important;
  background-color: rgba(2, 6, 23, 0.72) !important;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

html[data-vtop-dark="true"] .sweet-alert,
html[data-vtop-dark="true"] .swal-modal,
html[data-vtop-dark="true"] .swal2-popup {
  background: #0f172a !important;
  background-color: #0f172a !important;
  background-image: none !important;
  border: 1px solid rgba(148, 163, 184, 0.22) !important;
  border-radius: 14px !important;
  color: #e2e8f0 !important;
  box-shadow: 0 24px 60px rgba(2, 6, 23, 0.74) !important;
}

html[data-vtop-dark="true"] .sweet-alert h2,
html[data-vtop-dark="true"] .swal-title,
html[data-vtop-dark="true"] .swal2-title,
html[data-vtop-dark="true"] .sweet-alert p,
html[data-vtop-dark="true"] .sweet-alert span:not([class*="sa-"]):not([class*="swal"]),
html[data-vtop-dark="true"] .swal-text,
html[data-vtop-dark="true"] .swal2-html-container,
html[data-vtop-dark="true"] .swal-content,
html[data-vtop-dark="true"] :is(.sweet-alert, .swal-modal, .swal2-popup) :is(
  h1, h2, h3, h4, h5, h6, p, span, font, div, b, strong, em, i, small, mark, code, pre, label, li, a
):not([class*="sa-"]):not([class*="swal-icon"]):not([class*="swal2-icon"]):not([class*="swal2-success"]):not([class*="swal2-x-mark"]):not([class*="swal2-actions"]):not([class*="swal-footer"]):not(button),
html[data-vtop-dark="true"] body [data-vtop-dark-surface="transparent"] {
  color: #e2e8f0 !important;
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
}

html[data-vtop-dark="true"] .sweet-alert .sa-button-container,
html[data-vtop-dark="true"] .sweet-alert .sa-confirm-button-container {
  background: transparent !important;
  background-color: transparent !important;
}

html[data-vtop-dark="true"] .sa-icon,
html[data-vtop-dark="true"] .swal-icon,
html[data-vtop-dark="true"] .swal2-icon {
  background: transparent !important;
  background-color: transparent !important;
}

html[data-vtop-dark="true"] .sa-icon.sa-error,
html[data-vtop-dark="true"] .swal-icon--error,
html[data-vtop-dark="true"] .swal2-error {
  border-color: #f87171 !important;
}

html[data-vtop-dark="true"] .sa-icon.sa-error .sa-line,
html[data-vtop-dark="true"] .sa-icon.sa-error .sa-left,
html[data-vtop-dark="true"] .sa-icon.sa-error .sa-right,
html[data-vtop-dark="true"] .swal-icon--error__line,
html[data-vtop-dark="true"] .swal2-x-mark-line-left,
html[data-vtop-dark="true"] .swal2-x-mark-line-right {
  background: #f87171 !important;
  background-color: #f87171 !important;
}

html[data-vtop-dark="true"] .sa-icon.sa-success,
html[data-vtop-dark="true"] .swal-icon--success,
html[data-vtop-dark="true"] .swal2-success {
  border-color: rgba(74, 222, 128, 0.35) !important;
}

html[data-vtop-dark="true"] .sa-icon.sa-success .sa-line,
html[data-vtop-dark="true"] .sa-icon.sa-success .sa-tip,
html[data-vtop-dark="true"] .sa-icon.sa-success .sa-long,
html[data-vtop-dark="true"] .swal-icon--success__line,
html[data-vtop-dark="true"] .swal2-success-line-tip,
html[data-vtop-dark="true"] .swal2-success-line-long {
  background: #4ade80 !important;
  background-color: #4ade80 !important;
}

html[data-vtop-dark="true"] .sa-icon.sa-success::before,
html[data-vtop-dark="true"] .sa-icon.sa-success::after,
html[data-vtop-dark="true"] .sa-icon.sa-success .sa-fix,
html[data-vtop-dark="true"] .swal-icon--success::before,
html[data-vtop-dark="true"] .swal-icon--success::after,
html[data-vtop-dark="true"] .swal-icon--success__hide-corners,
html[data-vtop-dark="true"] .swal2-success-circular-line-left,
html[data-vtop-dark="true"] .swal2-success-circular-line-right,
html[data-vtop-dark="true"] .swal2-success-fix {
  background: #0f172a !important;
  background-color: #0f172a !important;
}

html[data-vtop-dark="true"] .sa-icon.sa-warning,
html[data-vtop-dark="true"] .swal-icon--warning,
html[data-vtop-dark="true"] .swal2-warning {
  border-color: #fbbf24 !important;
  color: #fbbf24 !important;
}

html[data-vtop-dark="true"] .sa-icon.sa-warning .sa-body,
html[data-vtop-dark="true"] .sa-icon.sa-warning .sa-dot,
html[data-vtop-dark="true"] .swal-icon--warning__body,
html[data-vtop-dark="true"] .swal-icon--warning__dot {
  background: #fbbf24 !important;
  background-color: #fbbf24 !important;
}

html[data-vtop-dark="true"] .sa-icon.sa-info,
html[data-vtop-dark="true"] .swal-icon--info,
html[data-vtop-dark="true"] .swal2-info {
  border-color: #38bdf8 !important;
  color: #38bdf8 !important;
}

html[data-vtop-dark="true"] .sa-icon.sa-info::before,
html[data-vtop-dark="true"] .sa-icon.sa-info::after,
html[data-vtop-dark="true"] .swal-icon--info::before,
html[data-vtop-dark="true"] .swal-icon--info::after {
  background: #38bdf8 !important;
  background-color: #38bdf8 !important;
}

html[data-vtop-dark="true"] .swal-footer,
html[data-vtop-dark="true"] .swal2-actions {
  background: transparent !important;
  border-top-color: rgba(148, 163, 184, 0.14) !important;
}

html[data-vtop-dark="true"] .swal-button,
html[data-vtop-dark="true"] .swal-button--confirm,
html[data-vtop-dark="true"] .swal2-confirm,
html[data-vtop-dark="true"] .sweet-alert button.confirm,
html[data-vtop-dark="true"] .sweet-alert .sa-confirm-button-container > button,
html[data-vtop-dark="true"] .sweet-alert button:not(.cancel) {
  background: #2563eb !important;
  background-color: #2563eb !important;
  background-image: none !important;
  border: 1px solid #3b82f6 !important;
  border-radius: 9px !important;
  color: #ffffff !important;
  font-weight: 600 !important;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.34) !important;
}

html[data-vtop-dark="true"] .swal-button:hover,
html[data-vtop-dark="true"] .swal-button--confirm:hover,
html[data-vtop-dark="true"] .swal2-confirm:hover,
html[data-vtop-dark="true"] .sweet-alert button.confirm:hover,
html[data-vtop-dark="true"] .sweet-alert .sa-confirm-button-container > button:hover,
html[data-vtop-dark="true"] .sweet-alert button:not(.cancel):hover {
  background: #1d4ed8 !important;
  background-color: #1d4ed8 !important;
}

html[data-vtop-dark="true"] .swal-button--cancel,
html[data-vtop-dark="true"] .swal2-cancel,
html[data-vtop-dark="true"] .sweet-alert button.cancel {
  background: #162033 !important;
  background-color: #162033 !important;
  background-image: none !important;
  border: 1px solid rgba(148, 163, 184, 0.24) !important;
  border-radius: 9px !important;
  color: #e2e8f0 !important;
  font-weight: 600 !important;
  box-shadow: none !important;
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

/* Semantic Dark Mode alert banners & pastel warning boxes (after generic inline resets) */
html[data-vtop-dark="true"] .alert,
html[data-vtop-dark="true"] .alert-light,
html[data-vtop-dark="true"] .alert-secondary,
html[data-vtop-dark="true"] .alert-primary,
html[data-vtop-dark="true"] .callout,
html[data-vtop-dark="true"] #core-container :is(.alert, .alert-light, .alert-secondary, .alert-primary, .callout) {
  background: rgba(30, 41, 59, 0.72) !important;
  background-color: rgba(30, 41, 59, 0.72) !important;
  background-image: none !important;
  border: 1px solid rgba(148, 163, 184, 0.24) !important;
  border-radius: 12px !important;
  color: #cbd5e1 !important;
}

html[data-vtop-dark="true"] .alert-info,
html[data-vtop-dark="true"] .callout-info,
html[data-vtop-dark="true"] .note-box,
html[data-vtop-dark="true"] #core-container :is(.alert-info, .callout-info, .note-box) {
  background: rgba(56, 189, 248, 0.12) !important;
  background-color: rgba(56, 189, 248, 0.12) !important;
  background-image: none !important;
  border: 1px solid rgba(56, 189, 248, 0.28) !important;
  border-left: 3px solid #38bdf8 !important;
  border-radius: 12px !important;
  color: #bae6fd !important;
}

html[data-vtop-dark="true"] .alert-warning,
html[data-vtop-dark="true"] .callout-warning,
html[data-vtop-dark="true"] #core-container :is(.alert-warning, .callout-warning),
html[data-vtop-dark="true"] #core-container [style*="background-color: #fff3cd" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: #fef3c7" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: #fcf8e3" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: #ffffcc" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: #fff8dc" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: lightyellow" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: beige" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: cornsilk" i],
html[data-vtop-dark="true"] #core-container [style*="background-color: lemonchiffon" i],
html[data-vtop-dark="true"] #core-container [style*="background: #fff3cd" i],
html[data-vtop-dark="true"] #core-container [style*="background: #fcf8e3" i],
html[data-vtop-dark="true"] #core-container [style*="background: lightyellow" i],
html[data-vtop-dark="true"] #core-container [style*="rgb(255, 243, 205)" i],
html[data-vtop-dark="true"] #core-container [style*="rgb(254, 243, 199)" i],
html[data-vtop-dark="true"] #core-container [style*="rgb(252, 248, 227)" i] {
  background: rgba(245, 158, 11, 0.14) !important;
  background-color: rgba(245, 158, 11, 0.14) !important;
  background-image: none !important;
  border: 1px solid rgba(245, 158, 11, 0.34) !important;
  border-left: 3px solid #fbbf24 !important;
  border-radius: 12px !important;
  color: #fde68a !important;
}

html[data-vtop-dark="true"] .alert-warning :is(strong, b, p, span, font, h1, h2, h3, h4, h5) {
  color: #fde68a !important;
}

html[data-vtop-dark="true"] .alert-success,
html[data-vtop-dark="true"] #core-container .alert-success {
  background: rgba(34, 197, 94, 0.14) !important;
  background-color: rgba(34, 197, 94, 0.14) !important;
  background-image: none !important;
  border: 1px solid rgba(34, 197, 94, 0.32) !important;
  border-left: 3px solid #4ade80 !important;
  border-radius: 12px !important;
  color: #bbf7d0 !important;
}

html[data-vtop-dark="true"] .alert-danger,
html[data-vtop-dark="true"] #core-container .alert-danger {
  background: rgba(244, 63, 94, 0.14) !important;
  background-color: rgba(244, 63, 94, 0.14) !important;
  background-image: none !important;
  border: 1px solid rgba(244, 63, 94, 0.34) !important;
  border-left: 3px solid #fb7185 !important;
  border-radius: 12px !important;
  color: #fecdd3 !important;
}

/* Cream / ivory / off-white instruction banners (e.g. ECS HOW TO REGISTER strip) */
html[data-vtop-dark="true"] #core-container :is(
  [style*="#fffbeb" i],
  [style*="#fefce8" i],
  [style*="#fdf6e3" i],
  [style*="#fff8e1" i],
  [style*="#fffff0" i],
  [style*="rgb(255, 251" i],
  [style*="rgb(254, 252" i],
  [style*="rgb(253, 246" i],
  [style*="rgb(255, 248" i],
  [style*="ivory" i],
  [data-vtop-dark-surface="banner"]
),
html[data-vtop-dark="true"] body [data-vtop-dark-surface="banner"] {
  background: rgba(30, 41, 59, 0.85) !important;
  background-color: rgba(30, 41, 59, 0.85) !important;
  background-image: none !important;
  border: 1px solid rgba(148, 163, 184, 0.25) !important;
  border-radius: 12px !important;
  color: #e2e8f0 !important;
}

html[data-vtop-dark="true"] body [data-vtop-dark-surface="banner"] :is(p, span, font, b, strong, h1, h2, h3, h4, li, a):not(.btn):not(.badge) {
  color: #e2e8f0 !important;
}

/* Loading & "Processing..." overlays (blockUI, DataTables processing, VTOP spinners) */
html[data-vtop-dark="true"] .blockUI.blockOverlay,
html[data-vtop-dark="true"] .spinner-overlay {
  background: rgba(2, 6, 23, 0.72) !important;
  background-color: rgba(2, 6, 23, 0.72) !important;
  opacity: 1 !important;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

html[data-vtop-dark="true"] .blockUI.blockMsg,
html[data-vtop-dark="true"] .blockUI.blockPage,
html[data-vtop-dark="true"] .blockUI.blockElement,
html[data-vtop-dark="true"] .dataTables_processing,
html[data-vtop-dark="true"] #loader,
html[data-vtop-dark="true"] #loading,
html[data-vtop-dark="true"] .loading,
html[data-vtop-dark="true"] #ajaxLoader,
html[data-vtop-dark="true"] body [data-vtop-dark-surface="loader"] {
  background: rgba(15, 23, 42, 0.94) !important;
  background-color: rgba(15, 23, 42, 0.94) !important;
  background-image: none !important;
  color: #e2e8f0 !important;
  border: 1px solid rgba(148, 163, 184, 0.22) !important;
  border-radius: 12px !important;
  box-shadow: 0 20px 50px rgba(2, 6, 23, 0.72) !important;
}

html[data-vtop-dark="true"] :is(.blockUI.blockMsg, .blockUI.blockPage, .dataTables_processing, #loader, #loading, .loading, #ajaxLoader, [data-vtop-dark-surface="loader"]) :is(h1, h2, h3, h4, p, span, div, strong, b, small) {
  background: transparent !important;
  background-color: transparent !important;
  color: #e2e8f0 !important;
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

html[data-vtop-dark="true"] #core-container table:not(#timeTableStyle) td,
html[data-vtop-dark="true"] #core-container table:not(#timeTableStyle) th {
  padding: 12px 14px !important;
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
  padding: 12px 14px !important;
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

html[data-vtop-dark="true"] body [data-vtop-dark-surface="warning"] {
  background: rgba(245, 158, 11, 0.14) !important;
  background-color: rgba(245, 158, 11, 0.14) !important;
  background-image: none !important;
  border: 1px solid rgba(245, 158, 11, 0.34) !important;
  border-left: 3px solid #fbbf24 !important;
  color: #fde68a !important;
}

html[data-vtop-dark="true"] body [data-vtop-dark-surface="warning"] :is(span, p, font, b, strong) {
  color: #fde68a !important;
}

html[data-vtop-dark="true"] body [data-vtop-dark-text="light"] {
  color: #f1f5f9 !important;
}

html[data-vtop-dark="true"] body [data-vtop-dark-surface="banner"] {
  background: rgba(30, 41, 59, 0.85) !important;
  background-color: rgba(30, 41, 59, 0.85) !important;
  background-image: none !important;
  border: 1px solid rgba(148, 163, 184, 0.25) !important;
  border-radius: 12px !important;
  color: #e2e8f0 !important;
}

html[data-vtop-dark="true"] body :is(
  .blockUI.blockMsg,
  .blockUI.blockPage,
  .blockUI.blockElement,
  .dataTables_processing,
  #loader,
  #loading,
  .loading,
  #ajaxLoader,
  [data-vtop-dark-surface="loader"]
) {
  background: rgba(15, 23, 42, 0.94) !important;
  background-color: rgba(15, 23, 42, 0.94) !important;
  background-image: none !important;
  color: #e2e8f0 !important;
  border: 1px solid rgba(148, 163, 184, 0.22) !important;
  border-radius: 12px !important;
  box-shadow: 0 20px 50px rgba(2, 6, 23, 0.72) !important;
}

/* Academic Regulation PDF viewer: stack vertically, hide uninitialized empty viewers, expand active PDFs */
#core-container :is(.row, .card-body, .box-body, form, div):has(
  > embed,
  > object[type*="pdf" i],
  > iframe[src*="pdf" i],
  > iframe[id*="pdf" i],
  > div > embed,
  > div > object[type*="pdf" i],
  > div > iframe[src*="pdf" i],
  > [class*="col-"] > embed,
  > [class*="col-"] > object[type*="pdf" i],
  > [class*="col-"] > iframe[src*="pdf" i]
):not(:has(.g-recaptcha)):not(:has(iframe[src*="recaptcha" i])) {
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  gap: 16px !important;
  width: 100% !important;
  max-width: 100% !important;
}

#core-container :is(.row, .card-body, .box-body, form, div):has(
  embed,
  object[type*="pdf" i],
  iframe[src*="pdf" i],
  iframe[id*="pdf" i]
) > :is([class*="col-"], div, p, center) {
  width: 100% !important;
  max-width: 100% !important;
  flex: 0 0 auto !important;
  text-align: center;
}

#core-container :is(
  iframe:not([src]),
  iframe[src=""],
  iframe[src="about:blank"],
  iframe[src="#"],
  iframe[src^="javascript:" i],
  embed:not([src]),
  embed[src=""],
  embed[src="about:blank"],
  embed[src="#"],
  object:not([data]),
  object[data=""],
  object[data="about:blank"],
  object[data="#"]
) {
  display: none !important;
  height: 0 !important;
  min-height: 0 !important;
}

#core-container div:has(
  > :is(
    iframe:not([src]),
    iframe[src=""],
    iframe[src="about:blank"],
    iframe[src="#"],
    embed:not([src]),
    embed[src=""],
    embed[src="about:blank"],
    object:not([data]),
    object[data=""],
    object[data="about:blank"]
  )
):not(:has(button, a, input, select, textarea, table)) {
  display: none !important;
  min-height: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
}

#core-container :is(
  embed[src]:not([src=""]):not([src="about:blank"]):not([src="#"]),
  object[data]:not([data=""]):not([data="about:blank"]):not([data="#"]),
  iframe[src*="pdf" i]:not([src=""]):not([src="about:blank"]):not([src="#"]),
  iframe[id*="pdf" i][src]:not([src=""]):not([src="about:blank"]):not([src="#"]),
  iframe[src*="Regulation" i]:not([src=""]):not([src="about:blank"]):not([src="#"]),
  iframe[src^="blob:"],
  iframe[src^="data:application/pdf"]
) {
  display: block !important;
  width: 100% !important;
  min-height: 75vh !important;
  border-radius: 12px !important;
  border: 1px solid rgba(148, 163, 184, 0.22) !important;
}

/* Light Mode modern sleek parity across Exam Schedule, My Curriculum, Credits Distribution, DYOD, Attendance, Marks, & Grades */
html:not([data-vtop-dark="true"]) body:has(#core-container),
html:not([data-vtop-dark="true"]) #page_outline,
html:not([data-vtop-dark="true"]) #page-holder,
html:not([data-vtop-dark="true"]) #core-container,
html:not([data-vtop-dark="true"]) #b3wrapper,
html:not([data-vtop-dark="true"]) #b5wrapper,
html:not([data-vtop-dark="true"]) #page-wrapper,
html:not([data-vtop-dark="true"]) #b5-pagewrapper,
html:not([data-vtop-dark="true"]) #main-section {
  background-color: #f1f5f9 !important;
  background-image: none !important;
  color: #0f172a !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.card, .box, .panel, .modal-content, .spotlight-background) {
  background-color: #ffffff !important;
  background-image: none !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 12px !important;
  color: #0f172a !important;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  transform: none !important;
  filter: none !important;
}

html:not([data-vtop-dark="true"]) :is(.blockUI.blockMsg, .blockUI.blockPage, .dataTables_processing, #loader, #loading, #ajaxLoader) {
  background: #ffffff !important;
  background-color: #ffffff !important;
  color: #0f172a !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 12px !important;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.14) !important;
}

/* Modal z-index & header clearance + Credits Distribution table vertical stacking across Light & Dark Modes */
#core-container,
#page-wrapper,
#pageHolder,
#page-holder,
#b3wrapper,
#b5wrapper,
#b5-pagewrapper,
#main-section,
#core-container .container-fluid,
#core-container :is(.card, .card-body, .panel, .panel-body, .box, .box-body):not(.ls-wrap *) {
  transform: none !important;
  filter: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  isolation: auto !important;
  contain: none !important;
}

.modal-backdrop {
  z-index: 1050 !important;
}

.modal.show,
.modal[style*="display: block" i] {
  z-index: 1060 !important;
  pointer-events: auto !important;
  padding-top: 72px !important;
  overflow-y: auto !important;
}

.modal-dialog,
.modal-content {
  pointer-events: auto !important;
}

#core-container :is(.card, .card-body, .box, .box-body, .panel, .panel-body):has(table, .fixedTableContainer, .table-responsive):not(.ls-wrap *):not(:has(.g-recaptcha)):not(:has(embed, object[type*="pdf" i], iframe[src*="pdf" i])) {
  display: block !important;
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}

#core-container :is(.row, .d-flex):has(> table, > .fixedTableContainer, > .table-responsive, > [class*="col-xs-"], > form[action*="CreditDistribution" i]):not(.ls-wrap *):not(.bootstrap3-iso *) {
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  width: 100% !important;
  max-width: 100% !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
}

#page-wrapper.bootstrap3-iso .row:not(:has(> embed, > object[type*="pdf" i], > iframe[src*="pdf" i], > [class*="col-"] > embed, > [class*="col-"] > iframe[src*="pdf" i])),
.bootstrap3-iso .row:not(:has(> embed, > object[type*="pdf" i], > iframe[src*="pdf" i], > [class*="col-"] > embed, > [class*="col-"] > iframe[src*="pdf" i])) {
  display: block !important;
  clear: both !important;
  width: 100% !important;
  max-width: 100% !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
  box-sizing: border-box !important;
}

#page-wrapper.bootstrap3-iso .row::after,
.bootstrap3-iso .row::after {
  content: "";
  display: table;
  clear: both;
}

#page-wrapper.bootstrap3-iso .col-md-12,
.bootstrap3-iso .col-md-12 {
  width: 100% !important;
  flex: 0 0 100% !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}

#page-wrapper.bootstrap3-iso :is(.box-body, .card-body, .panel-body):not(.table-responsive):not(:has(embed, object[type*="pdf" i], iframe[src*="pdf" i])),
.bootstrap3-iso :is(.box-body, .card-body, .panel-body):not(.table-responsive):not(:has(embed, object[type*="pdf" i], iframe[src*="pdf" i])),
#page-wrapper.bootstrap3-iso form,
#studentGradeView,
#studentGradeView div:has(> .row):not(.table-responsive) {
  display: flow-root !important;
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}

#core-container :is(.fixedTableContainer, .table-responsive) {
  width: 100% !important;
  max-width: 100% !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
  overflow-x: auto !important;
  box-sizing: border-box !important;
}

#core-container :is(.box, .card, .panel) :is(.box-body, .card-body, .panel-body).table-responsive,
#core-container :is(.box-body, .card-body, .panel-body) :is(.table-responsive, .fixedTableContainer),
html[data-vtop-dark="true"] #core-container :is(.box, .card, .panel) :is(.box-body, .card-body, .panel-body).table-responsive,
html[data-vtop-dark="true"] #core-container :is(.box-body, .card-body, .panel-body) :is(.table-responsive, .fixedTableContainer),
html:not([data-vtop-dark="true"]) #core-container :is(.box, .card, .panel) :is(.box-body, .card-body, .panel-body).table-responsive,
html:not([data-vtop-dark="true"]) #core-container :is(.box-body, .card-body, .panel-body) :is(.table-responsive, .fixedTableContainer) {
  display: block !important;
  width: 100% !important;
  max-width: 100% !important;
  padding: 0 !important;
  margin: 12px 0 0 !important;
  overflow-x: auto !important;
  background-color: transparent !important;
  box-shadow: none !important;
  border-radius: 10px !important;
  box-sizing: border-box !important;
}

#core-container :is(.fixedTableContainer, .table-responsive) > table:not(.tt-table) {
  width: 100% !important;
  max-width: 100% !important;
  margin: 0 !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.card-header, .box-header, .panel-heading):not([class*="bg-"]):not([class*="text-bg-"]):not(.ls-wrap *) {
  background-color: #f8fafc !important;
  background-image: none !important;
  border-bottom: 1px solid #e2e8f0 !important;
  border-radius: 12px 12px 0 0 !important;
  padding: 14px 20px !important;
  color: #0f172a !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.card-body, .box-body, .panel-body):not(.ls-wrap *) {
  padding: 20px 24px !important;
  box-sizing: border-box !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.card-title, .box-title, .panel-title):not(.ls-wrap *) {
  color: #0f172a !important;
  font-weight: 600 !important;
  margin-bottom: 0 !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.card, .panel, .box) :is(.row, .form-group):not(.ls-wrap *) {
  row-gap: 10px;
  align-items: center;
}

html:not([data-vtop-dark="true"]) #core-container :is(.card, .panel, .box) :is(label, .form-label, .control-label, .col-form-label):not(.ls-wrap *) {
  color: #334155 !important;
  font-weight: 500 !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.table-responsive, .fixedTableContainer) {
  width: 100% !important;
  max-width: 100% !important;
  margin-left: auto !important;
  margin-right: auto !important;
  overflow-x: auto !important;
  border-radius: 12px !important;
  border: 1px solid #e2e8f0 !important;
  background-color: #ffffff !important;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04) !important;
}

html:not([data-vtop-dark="true"]) #core-container table:not(#timeTableStyle):not([data-vh-weekend-table="true"]):not(.ls-wrap table) {
  border-collapse: collapse !important;
  border-spacing: 0 !important;
  background-color: #ffffff !important;
  color: #0f172a !important;
  font-variant-numeric: tabular-nums;
}

html:not([data-vtop-dark="true"]) #core-container table:not(#timeTableStyle):not([data-vh-weekend-table="true"]):not(.ls-wrap table) :is(th, td) {
  padding: 12px 14px !important;
  border: 1px solid #e2e8f0 !important;
  vertical-align: middle !important;
  color: #0f172a;
}

html:not([data-vtop-dark="true"]) #core-container table:not(#timeTableStyle):not([data-vh-weekend-table="true"]):not(.ls-wrap table) :is(thead > tr > th, thead > tr > td, .tableHeader, .tableHeader > td, .tableHeader > th, .tableHeader-level1, .tableHeader-level1 > td, .tableHeader-level1 > th, th) {
  background: #eff6ff !important;
  background-color: #eff6ff !important;
  background-image: none !important;
  color: #0f172a !important;
  font-size: 12.5px !important;
  font-weight: 600 !important;
  border-color: #dbeafe !important;
}

html:not([data-vtop-dark="true"]) #core-container table:not(#timeTableStyle):not([data-vh-weekend-table="true"]):not(.ls-wrap table) tbody > tr:nth-of-type(even) > td:not([bgcolor]) {
  background-color: #f8fafc !important;
}

html:not([data-vtop-dark="true"]) #core-container table:not(#timeTableStyle):not([data-vh-weekend-table="true"]):not(.ls-wrap table) tbody > tr:hover > td:not([bgcolor]) {
  background-color: rgba(2, 132, 199, 0.05) !important;
}

html:not([data-vtop-dark="true"]) #core-container .nav-tabs,
html:not([data-vtop-dark="true"]) #core-container .nav-pills {
  border-bottom: 1px solid #e2e8f0 !important;
  gap: 6px !important;
  padding-bottom: 6px !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.nav-tabs, .nav-pills) .nav-link {
  border-radius: 8px !important;
  padding: 8px 14px !important;
  border: 1px solid transparent !important;
  color: #475569 !important;
  font-weight: 500 !important;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.nav-tabs, .nav-pills) .nav-link:hover {
  background-color: #f1f5f9 !important;
  color: #0f172a !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.nav-tabs, .nav-pills) .nav-link.active {
  background-color: #eff6ff !important;
  border-color: #bae6fd !important;
  color: #0284c7 !important;
  font-weight: 600 !important;
}

html:not([data-vtop-dark="true"]) #core-container .dataTables_wrapper {
  color: #475569 !important;
  font-variant-numeric: tabular-nums;
}

html:not([data-vtop-dark="true"]) #core-container :is(
  input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]),
  select,
  textarea,
  .form-control:not(img),
  .form-select,
  .dataTables_wrapper .dataTables_length select,
  .dataTables_wrapper .dt-length select,
  .dataTables_wrapper .dataTables_filter input,
  .dataTables_wrapper .dt-search input
) {
  background-color: #ffffff !important;
  border: 1px solid #cbd5e1 !important;
  border-radius: 8px !important;
  color: #0f172a !important;
  min-height: 38px;
  padding: 6px 10px !important;
  box-sizing: border-box !important;
  transition: border-color 150ms ease, box-shadow 150ms ease !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(input, select, textarea, .form-control:not(img), .form-select):focus {
  outline: none !important;
  border-color: #0284c7 !important;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.16) !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.dataTables_wrapper .dataTables_paginate .paginate_button, .pagination .page-link) {
  border-radius: 8px !important;
  border: 1px solid #cbd5e1 !important;
  background: #ffffff !important;
  background-image: none !important;
  color: #475569 !important;
  padding: 6px 12px !important;
  margin: 0 2px !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.dataTables_wrapper .dataTables_paginate .paginate_button:hover:not(.disabled), .pagination .page-link:hover) {
  border-color: #7dd3fc !important;
  background: #f0f9ff !important;
  color: #0284c7 !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.dataTables_wrapper .dataTables_paginate .paginate_button.current, .pagination .page-item.active .page-link) {
  background: #eff6ff !important;
  border-color: #0284c7 !important;
  color: #0284c7 !important;
  font-weight: 600 !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(input[type="submit"], button[type="submit"], .btn-primary):not(.ls-wrap *) {
  background-color: #0284c7 !important;
  background-image: none !important;
  border: 1px solid #0284c7 !important;
  border-radius: 9px !important;
  color: #ffffff !important;
  font-weight: 600 !important;
  padding: 8px 18px !important;
  box-shadow: none !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(input[type="submit"], button[type="submit"], .btn-primary):not(.ls-wrap *):hover {
  background-color: #0369a1 !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.btn-light, .btn-default, .btn-outline-secondary):not([data-vtop-privacy-eye]):not([data-vtop-privacy-toggle-all]):not([data-vtop-privacy-course-toggle]):not(.ls-wrap *) {
  background-color: #ffffff !important;
  background-image: none !important;
  border: 1px solid #cbd5e1 !important;
  border-radius: 8px !important;
  color: #0f172a !important;
  box-shadow: none !important;
}

html:not([data-vtop-dark="true"]) #core-container .alert-warning {
  background: #fffbeb !important;
  border: 1px solid #fde68a !important;
  border-radius: 12px !important;
  color: #92400e !important;
}

html:not([data-vtop-dark="true"]) #core-container .alert-info {
  background: #f0f9ff !important;
  border: 1px solid #bae6fd !important;
  border-radius: 12px !important;
  color: #075985 !important;
}

html:not([data-vtop-dark="true"]) #core-container :is(.alert-secondary, .alert-light) {
  background: #f8fafc !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 12px !important;
  color: #475569 !important;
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
}

#core-container table.tt-table th:last-child {
  white-space: nowrap !important;
}

#core-container table.tt-table td:last-child {
  white-space: normal !important;
  overflow-wrap: break-word !important;
  word-break: normal !important;
  min-width: 190px;
  max-width: 280px;
  line-height: 1.35 !important;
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

/* Status cells (Subject to Offering / Registered...): sleek dot + clean wrapped text across Light & Dark */
#core-container table.tt-table td:last-child > :is(span, font, div, p) {
  display: inline !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  font-size: 12.5px !important;
  font-weight: 600 !important;
  line-height: 1.35 !important;
  white-space: normal !important;
  overflow-wrap: break-word !important;
  word-break: normal !important;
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

/* Native timetable visibility toggle: must override any theme/Bootstrap display: block !important */
[data-vh-original-hidden="true"],
html[data-vtop-dark="true"] [data-vh-original-hidden="true"],
html:not([data-vtop-dark="true"]) [data-vh-original-hidden="true"],
html[data-vtop-dark="true"] #core-container [data-vh-original-hidden="true"],
html:not([data-vtop-dark="true"]) #core-container [data-vh-original-hidden="true"],
html[data-vtop-dark="true"] #core-container :is(.box-body, .card-body, .panel-body) :is(.table-responsive, .fixedTableContainer)[data-vh-original-hidden="true"],
html:not([data-vtop-dark="true"]) #core-container :is(.box-body, .card-body, .panel-body) :is(.table-responsive, .fixedTableContainer)[data-vh-original-hidden="true"] {
  display: none !important;
}
`;
