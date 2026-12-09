const LAYOUT_STYLE_ATTR = 'data-vtop-helper-style';
const LAYOUT_STYLE_VAL = 'layout-fix';
const CLEARANCE_ATTR = 'data-vtop-helper-clearance';

export const BASE_LAYOUT_FIX_CSS = `
#page_outline {
  padding-left: 0 !important;
  padding-right: 0 !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
  max-width: 100vw !important;
  overflow-x: hidden !important;
}

body > .container-fluid {
  padding-left: 0 !important;
  padding-right: 0 !important;
}

.row:has(> #page_outline) {
  margin-left: 0 !important;
  margin-right: 0 !important;
}

.hstack {
  display: flex !important;
  align-items: stretch !important;
  width: 100% !important;
  max-width: 100% !important;
}

#sidePanel {
  flex: 0 0 auto !important;
  z-index: 1030 !important;
}

.hstack > #core-container,
.hstack > #core-container.vw-100 {
  width: auto !important;
  flex: 1 1 0% !important;
  min-width: 0 !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}

#b3wrapper,
#b5wrapper {
  padding-left: 0 !important;
  padding-right: 0 !important;
  box-sizing: border-box !important;
}

#page-wrapper,
#b5-pagewrapper {
  padding: 16px 20px !important;
  box-sizing: border-box !important;
  width: 100% !important;
  max-width: 100% !important;
}

#main-section,
#core-container section.content {
  padding-left: 0 !important;
  padding-right: 0 !important;
  box-sizing: border-box !important;
  width: 100% !important;
  max-width: 100% !important;
}

#core-container .row {
  margin-left: 0 !important;
  margin-right: 0 !important;
}

#core-container .dataTables_wrapper {
  padding-left: 0 !important;
  padding-right: 0 !important;
  max-width: 100% !important;
  overflow-x: auto !important;
}

#core-container .fixedTableContainer,
#core-container .table-responsive {
  max-width: 100%;
  overflow-x: auto;
}
`;

export function ensureBaseLayoutFix(doc: Document): void {
  const targetParent = doc.head ?? doc.documentElement;
  if (!targetParent) {
    return;
  }
  const existing = doc.querySelector(
    `style[${LAYOUT_STYLE_ATTR}="${LAYOUT_STYLE_VAL}"]`,
  );
  if (existing) {
    if (existing.textContent !== BASE_LAYOUT_FIX_CSS) {
      existing.textContent = BASE_LAYOUT_FIX_CSS;
    }
    return;
  }
  const style = doc.createElement('style');
  style.setAttribute(LAYOUT_STYLE_ATTR, LAYOUT_STYLE_VAL);
  style.textContent = BASE_LAYOUT_FIX_CSS;
  targetParent.appendChild(style);
}

/**
 * Measure whether VTOP's collapsed #sidePanel overlaps #core-container (e.g. when
 * styled with position: fixed) and apply exact left clearance without double-padding
 * pages that already sit to the right of #sidePanel in flex flow.
 */
export function syncSidePanelClearance(doc: Document): void {
  const win = doc.defaultView ?? (typeof window !== 'undefined' ? window : null);
  const coreContainer = doc.querySelector('#core-container');
  if (!win || !(coreContainer instanceof HTMLElement)) {
    return;
  }

  if (coreContainer.hasAttribute(CLEARANCE_ATTR)) {
    coreContainer.style.removeProperty('padding-left');
    coreContainer.removeAttribute(CLEARANCE_ATTR);
  }

  const sidePanel = doc.querySelector('#sidePanel');
  if (!(sidePanel instanceof HTMLElement)) {
    return;
  }

  const sideStyle = win.getComputedStyle(sidePanel);
  if (sideStyle.display === 'none' || sideStyle.visibility === 'hidden') {
    return;
  }

  const sideRect = sidePanel.getBoundingClientRect();
  const toolbar = sidePanel.querySelector('.btn-toolbar, .btn-group-vertical');
  const toolbarRect =
    toolbar instanceof HTMLElement ? toolbar.getBoundingClientRect() : null;

  const sideWidth =
    sideRect.width > 0
      ? sideRect.width
      : toolbarRect && toolbarRect.width > 0 && toolbarRect.width < 260
        ? toolbarRect.width
        : 0;

  if (sideWidth <= 0 || sideWidth >= 260) {
    return;
  }

  const sidebarRight = Math.max(
    sideRect.width > 0 ? sideRect.right : 0,
    toolbarRect && toolbarRect.width > 0 && toolbarRect.width < 260
      ? toolbarRect.right
      : 0,
  );
  const coreRect = coreContainer.getBoundingClientRect();

  if (sidebarRight > coreRect.left + 1) {
    const overlapPx = Math.ceil(sidebarRight - coreRect.left);
    coreContainer.style.setProperty('padding-left', `${overlapPx}px`, 'important');
    coreContainer.setAttribute(CLEARANCE_ATTR, String(overlapPx));
  }
}
