const S = 'html[data-vtop-dark="true"]';
const LIGHT = 'html:not([data-vtop-dark="true"])';
const NAV = 'nav#vtopHeader#vtopHeader';
const RAIL = '#sidePanel#sidePanel';
const ITEM = `${RAIL} .btn-group-vertical > :is(a, button, .btn)`;

export const CHROME_CSS = `
/* ---------- top bar & sidebar geometry parity (Light + Dark) ---------- */
body:has(${NAV}.fixed-top),
body:has(${RAIL}),
${S} body {
  padding-top: 66px !important;
  margin-top: 0 !important;
}
${NAV} {
  height: 66px !important;
  min-height: 66px !important;
  padding-top: 6px !important;
  padding-bottom: 6px !important;
  box-sizing: border-box !important;
}
${NAV} > * { align-self: center; }
${NAV} img {
  width: auto !important;
  height: auto !important;
  max-height: 42px !important;
}
${NAV} .nav-link {
  padding-top: 0.5rem !important;
  padding-bottom: 0.5rem !important;
}

/* ---------- sidebar (52px, flush under #vtopHeader in Light & Dark) ---------- */
@media (min-width: 576px) {
  ${RAIL} {
    position: fixed !important;
    left: 0 !important;
    top: 66px !important;
    bottom: 0 !important;
    height: calc(100vh - 66px) !important;
  }

  body:has(${RAIL}) #core-container,
  body:has(${RAIL}) #core-container#core-container.vw-100,
  body:has(${RAIL}) :is(#pageHolder, #page-holder):not(:has(${RAIL})):not(#core-container *),
  body:has(${RAIL}) #page-wrapper:not(#core-container *),
  body:has(${RAIL}) #b5-pagewrapper:not(#core-container *),
  body:has(${RAIL}) .main-content:not(:has(${RAIL})):not(#core-container *):not(#pageHolder *):not(#page-holder *) {
    padding-left: 68px !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
  }

  body:has(${RAIL}) #core-container :is(#page-wrapper, #b5-pagewrapper, #pageHolder, #page-holder, .main-content) {
    padding: 22px 24px 28px 20px !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
  }
}

#expandedSideBar#expandedSideBar {
  width: 264px !important;
  max-width: 82vw !important;
}

@media (min-width: 992px) {
  body:has(#expandedSideBar.show) #core-container,
  body:has(#expandedSideBar.show) :is(#pageHolder, #page-holder):not(:has(${RAIL})):not(#core-container *),
  body:has(#expandedSideBar.show) #page-wrapper:not(#core-container *),
  body:has(#expandedSideBar.show) #b5-pagewrapper:not(#core-container *),
  body:has(#expandedSideBar.show) .main-content:not(:has(${RAIL})):not(#core-container *):not(#pageHolder *):not(#page-holder *),
  body:has(#sidePanel:is(.show, .expanded)) #core-container,
  body:has(#sidePanel:is(.show, .expanded)) :is(#pageHolder, #page-holder):not(:has(${RAIL})):not(#core-container *),
  body:has(#sidePanel:is(.show, .expanded)) #page-wrapper:not(#core-container *),
  body:has(#sidePanel:is(.show, .expanded)) #b5-pagewrapper:not(#core-container *),
  body:has(#sidePanel:is(.show, .expanded)) .main-content:not(:has(${RAIL})):not(#core-container *):not(#pageHolder *):not(#page-holder *) {
    padding-left: 280px !important;
  }
}

${RAIL} {
  width: 52px !important;
  min-width: 52px !important;
  margin-top: 0 !important;
  top: 66px !important;
  box-sizing: border-box !important;
  padding: 10px 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  z-index: 1030 !important;
}
${LIGHT} ${RAIL} {
  background: rgba(255, 255, 255, 0.94) !important;
  background-image: none !important;
  backdrop-filter: blur(14px) saturate(140%) !important;
  -webkit-backdrop-filter: blur(14px) saturate(140%) !important;
  border-right: 1px solid #e2e8f0 !important;
  box-shadow: 4px 0 18px rgba(15, 23, 42, 0.06) !important;
}
${S} ${RAIL} {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.012)),
    rgba(12, 19, 38, 0.72) !important;
  border-right: 1px solid rgba(255, 255, 255, 0.09) !important;
  box-shadow: inset -1px 0 0 rgba(255, 255, 255, 0.06), 8px 0 28px rgba(0, 0, 0, 0.32) !important;
}
${RAIL} .btn-toolbar {
  margin: 0 !important;
  width: 100% !important;
  justify-content: center !important;
  background: transparent !important;
}
${RAIL} .btn-group-vertical {
  width: 100% !important;
  align-items: center !important;
  background: transparent !important;
}
${ITEM} {
  display: flex !important;
  align-items: center;
  justify-content: center;
  width: 40px !important;
  height: 40px !important;
  margin: 0 auto !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 12px !important;
  background: transparent !important;
  font-size: 18px !important;
  box-shadow: none !important;
  transition: background 150ms ease, color 150ms ease, box-shadow 150ms ease;
}
${LIGHT} ${ITEM} { color: #475569 !important; }
${LIGHT} ${ITEM}:hover,
${LIGHT} ${ITEM}:focus-visible {
  background: rgba(2, 132, 199, 0.1) !important;
  color: #0284c7 !important;
  outline: 0;
}
${LIGHT} ${ITEM}[aria-expanded="true"] {
  background: rgba(2, 132, 199, 0.14) !important;
  color: #0284c7 !important;
}
${S} ${ITEM} { color: #a9b6d0 !important; }
${S} ${ITEM}:hover,
${S} ${ITEM}:focus-visible {
  background: rgba(70, 196, 184, 0.16) !important;
  color: #7ee8dc !important;
  box-shadow: 0 0 18px rgba(70, 196, 184, 0.24) !important;
  outline: 0;
}
${S} ${ITEM}[aria-expanded="true"] {
  background: rgba(70, 196, 184, 0.2) !important;
  color: #7ee8dc !important;
}
${ITEM} i { font-size: 18px !important; color: inherit !important; }
${ITEM} svg { width: 19px !important; height: 19px !important; color: inherit !important; }

/* ---------- top-right: profile photo + username ---------- */
${NAV} img[data-vh-avatar] {
  width: 38px !important;
  height: 38px !important;
  min-width: 38px !important;
  max-width: 38px !important;
  max-height: 38px !important;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  object-position: center top;
  border-radius: 50% !important;
  border: 1px solid rgba(255, 255, 255, 0.22) !important;
  flex: 0 0 auto;
}
${S} ${NAV} img[data-vh-avatar] {
  box-shadow: 0 0 0 2px rgba(70, 196, 184, 0.18);
}
${NAV} :is(.dropdown-toggle, .nav-link) {
  display: inline-flex !important;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  line-height: 1.2 !important;
  transform: none !important;
  font-stretch: normal;
}

/* ---------- Bootstrap 3 isolated wrapper (.bootstrap3-iso) clear & full-width fixes ---------- */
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

@media (prefers-reduced-motion: reduce) {
  ${ITEM} { transition: none; }
}
`;
