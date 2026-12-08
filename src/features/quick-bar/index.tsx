import { render } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import type { ContentScriptContext } from 'wxt/utils/content-script-context';
import {
  createShadowRootUi,
  type ShadowRootContentScriptUi,
} from 'wxt/utils/content-script-ui/shadow-root';
import type { VitapAdapter, VtopNavTarget } from '../../adapters/vitap';
import { setFeatureEnabled } from '../../core/storage/client';
import type { ExtensionSettings } from '../../core/storage/schema';
import { LogoutButton } from '../logout';

const QUICKBAR_LIGHT_DOM_STYLE_ATTR = 'data-vtop-helper-style';
const QUICKBAR_LIGHT_DOM_STYLE_VAL = 'quickbar-nav';
const QUICKLINKS_REPLACED_ATTR = 'data-vtop-helper-replaced';

const QUICKBAR_LIGHT_CSS = `
#vtopHeader > .container-fluid {
  display: flex !important;
  flex-wrap: nowrap !important;
  align-items: center !important;
}

#vtopHeader #vtopHeaderBarControl,
#vtopHeaderBarControl {
  display: flex !important;
  flex-wrap: nowrap !important;
  align-items: center !important;
  justify-content: flex-start !important;
  flex: 1 1 auto !important;
  min-width: 0 !important;
  gap: 6px !important;
}

#vtopHeader #quickLinks,
#vtopHeaderBarControl #quickLinks,
#vtopHeader .d-inline-block#quickLinks,
#vtopHeader #quickLinks[${QUICKLINKS_REPLACED_ATTR}="true"] {
  display: none !important;
  visibility: hidden !important;
}

#vtopHeader #vtopHeaderBarControl > vtop-helper-quick-bar,
#vtopHeader vtop-helper-quick-bar,
vtop-helper-quick-bar {
  display: inline-flex !important;
  visibility: visible !important;
  opacity: 1 !important;
  align-items: center !important;
  flex: 0 0 auto !important;
}

#vtopHeader #vtopHeaderBarControl > .navbar-nav.ms-auto,
#vtopHeader #vtopHeaderBarControl > ul.navbar-nav,
#vtopHeader .navbar-nav.ms-auto {
  margin-left: 12px !important;
  margin-right: 0 !important;
  flex: 0 0 auto !important;
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
}

#vtopHeader #vtopHeaderBarControl > vtop-helper-nav-logout,
#vtopHeader vtop-helper-nav-logout,
vtop-helper-nav-logout {
  display: inline-flex !important;
  visibility: visible !important;
  align-items: center !important;
  margin-left: auto !important;
  margin-right: 0 !important;
  flex: 0 0 auto !important;
}
`;

const LOGOUT_PILL_SHADOW_CSS = `
  :host {
    display: inline-flex !important;
    visibility: visible !important;
    align-items: center !important;
    flex: 0 0 auto !important;
    margin-left: auto !important;
    vertical-align: middle !important;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  .vh-qbar-btn {
    height: 26px;
    padding: 0 10px;
    border-radius: 999px;
    border: 1px solid rgba(248, 113, 113, 0.55);
    background: rgba(248, 113, 113, 0.16);
    color: #fecaca;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 11px;
    font-weight: 600;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    transition: background-color 150ms ease, border-color 150ms ease, transform 100ms ease;
  }

  .vh-qbar-btn:hover {
    border-color: #ef4444;
    background: #dc2626;
    color: #ffffff;
  }

  .vh-qbar-btn:active {
    transform: translateY(1px);
  }
`;

const QUICKBAR_SHADOW_CSS = `
  :host {
    display: inline-flex !important;
    visibility: visible !important;
    opacity: 1 !important;
    align-items: center !important;
    flex: 0 0 auto !important;
    margin: 0 4px !important;
    box-sizing: border-box !important;
    vertical-align: middle !important;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  .vh-qbar {
    display: inline-flex;
    align-items: center;
    flex-wrap: nowrap;
    white-space: nowrap;
    gap: 5px;
    padding: 0;
    color: #f8fafc;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 11px;
  }

  .vh-qbar-group {
    display: inline-flex;
    align-items: center;
    flex-wrap: nowrap;
    gap: 4px;
  }

  .vh-qbar-btn {
    height: 26px;
    padding: 0 9px;
    border-radius: 999px;
    border: 1px solid var(--vh-nav-pill-border, rgba(255, 255, 255, 0.24));
    background: var(--vh-nav-pill-bg, rgba(15, 23, 42, 0.28));
    color: #f8fafc;
    font-size: 11.5px;
    font-weight: 600;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    transition: background-color 150ms ease, border-color 150ms ease, transform 100ms ease;
  }

  .vh-qbar-btn:hover {
    border-color: #38bdf8;
    background: rgba(56, 189, 248, 0.22);
    color: #ffffff;
  }

  .vh-qbar-btn:active {
    transform: translateY(1px);
  }

  .vh-qbar-btn[aria-pressed="true"] {
    border-color: #38bdf8;
    background: rgba(56, 189, 248, 0.24);
    color: #ffffff;
  }

  .vh-dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: rgba(248, 250, 252, 0.45);
    flex-shrink: 0;
  }

  .vh-qbar-btn[aria-pressed="true"] .vh-dot {
    background: #38bdf8;
    box-shadow: 0 0 6px rgba(56, 189, 248, 0.8);
  }

  .vh-qbar-danger {
    border-color: rgba(248, 113, 113, 0.55);
    background: rgba(248, 113, 113, 0.14);
    color: #fecaca;
  }

  .vh-qbar-danger:hover {
    border-color: #ef4444;
    background: #dc2626;
    color: #ffffff;
  }

  .vh-dropdown {
    position: relative;
  }

  .vh-dropdown-menu {
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    min-width: 148px;
    padding: 6px;
    border-radius: 10px;
    border: 1px solid var(--vh-border, #334155);
    background: var(--vh-surface, #1e293b);
    color: var(--vh-text, #f1f5f9);
    box-shadow: 0 12px 28px rgba(2, 6, 23, 0.42);
    display: flex;
    flex-direction: column;
    gap: 3px;
    z-index: 1080;
  }

  .vh-dropdown-item {
    border: 0;
    background: transparent;
    color: var(--vh-text, #f1f5f9);
    text-align: left;
    padding: 7px 10px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 140ms ease, color 140ms ease;
  }

  .vh-dropdown-item:hover {
    background: var(--vh-surface-alt, #273549);
    color: var(--vh-accent, #38bdf8);
  }
`;

const PRIMARY_NAV_ITEMS: ReadonlyArray<{ label: string; target: VtopNavTarget }> = [
  { label: 'Timetable', target: 'timetable' },
  { label: 'Marks', target: 'marks' },
  { label: 'Grades', target: 'grades' },
  { label: 'Attendance', target: 'attendance' },
];

const OUTING_NAV_ITEMS: ReadonlyArray<{ label: string; target: VtopNavTarget }> = [
  { label: 'Weekend', target: 'outing-weekend' },
  { label: 'General', target: 'outing-general' },
];

export interface QuickBarProps {
  doc: Document;
  adapter: VitapAdapter;
  settings: ExtensionSettings;
  showLogout?: boolean;
}

/** Unified Quick-Access controls rendered inside VTOP's native #vtopHeader navbar via Shadow DOM. */
export function QuickBar({
  doc,
  adapter,
  settings,
  showLogout = true,
}: QuickBarProps) {
  const [outingOpen, setOutingOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!outingOpen) {
      return;
    }
    const handlePointerDown = (event: MouseEvent) => {
      if (!dropdownRef.current) {
        return;
      }
      const path =
        typeof event.composedPath === 'function' ? event.composedPath() : [];
      const clickedInside =
        path.includes(dropdownRef.current) ||
        (event.target instanceof Node &&
          dropdownRef.current.contains(event.target));
      if (!clickedInside) {
        setOutingOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOutingOpen(false);
      }
    };
    doc.addEventListener('mousedown', handlePointerDown);
    doc.addEventListener('keydown', handleKeyDown);
    return () => {
      doc.removeEventListener('mousedown', handlePointerDown);
      doc.removeEventListener('keydown', handleKeyDown);
    };
  }, [doc, outingOpen]);

  const navigate = (target: VtopNavTarget) => {
    setOutingOpen(false);
    adapter.triggerNav(doc, target);
  };

  return (
    <nav className="vh-qbar" aria-label="VTOP Quick Access">
      <div className="vh-qbar-group">
        {PRIMARY_NAV_ITEMS.map((item) => (
          <button
            key={item.target}
            type="button"
            className="vh-qbar-btn"
            onClick={() => navigate(item.target)}
          >
            {item.label}
          </button>
        ))}

        <div className="vh-dropdown" ref={dropdownRef}>
          <button
            type="button"
            className="vh-qbar-btn"
            aria-haspopup="menu"
            aria-expanded={outingOpen}
            onClick={() => setOutingOpen((prev) => !prev)}
          >
            Outing ▾
          </button>
          {outingOpen && (
            <div className="vh-dropdown-menu" role="menu">
              {OUTING_NAV_ITEMS.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  role="menuitem"
                  className="vh-dropdown-item"
                  onClick={() => navigate(item.target)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="vh-qbar-group">
        <button
          type="button"
          className="vh-qbar-btn"
          aria-pressed={settings.features.darkMode}
          aria-label={`Dark Mode: ${settings.features.darkMode ? 'On' : 'Off'}`}
          onClick={() => {
            void setFeatureEnabled('darkMode', !settings.features.darkMode);
          }}
        >
          <span className="vh-dot" aria-hidden="true" />
          Dark
        </button>

        <button
          type="button"
          className="vh-qbar-btn"
          aria-pressed={settings.features.privacyMode}
          aria-label={`Privacy Mode: ${settings.features.privacyMode ? 'On' : 'Off'}`}
          onClick={() => {
            void setFeatureEnabled('privacyMode', !settings.features.privacyMode);
          }}
        >
          <span className="vh-dot" aria-hidden="true" />
          Privacy
        </button>

        {showLogout && settings.features.logout && (
          <LogoutButton
            doc={doc}
            adapter={adapter}
            className="vh-qbar-btn vh-qbar-danger"
          />
        )}
      </div>
    </nav>
  );
}

export interface QuickBarMountTarget {
  anchor: Element;
  append: 'first' | 'last' | 'before' | 'after';
  hiddenQuickLinksEl: HTMLElement | null;
  rightLogoutAnchor: Element | null;
}

/** Resolve the native #vtopHeader control target so Quick-Access mounts directly in #vtopHeaderBarControl without anchoring to #quickLinks. */
export function resolveQuickBarMountTarget(doc: Document): QuickBarMountTarget | null {
  const barControl = doc.querySelector('#vtopHeaderBarControl');
  if (barControl) {
    const profileNav = barControl.querySelector('.navbar-nav.ms-auto');
    const rightLogoutAnchor = profileNav ? barControl : null;
    const rawQuickLinks = doc.querySelector('#vtopHeader #quickLinks');
    const hiddenQuickLinksEl =
      rawQuickLinks instanceof HTMLElement ? rawQuickLinks : null;

    let lastLeftIcon: Element | null = null;
    for (const child of barControl.children) {
      if (child === profileNav) {
        break;
      }
      if (/^VTOP-HELPER-/i.test(child.tagName)) {
        continue;
      }
      if (
        child === hiddenQuickLinksEl ||
        child.id === 'quickLinks' ||
        (hiddenQuickLinksEl && child.contains(hiddenQuickLinksEl))
      ) {
        continue;
      }
      lastLeftIcon = child;
    }

    if (lastLeftIcon) {
      return {
        anchor: lastLeftIcon,
        append: 'after',
        hiddenQuickLinksEl,
        rightLogoutAnchor,
      };
    }

    if (profileNav instanceof HTMLElement && profileNav.parentElement === barControl) {
      return {
        anchor: profileNav,
        append: 'before',
        hiddenQuickLinksEl,
        rightLogoutAnchor,
      };
    }

    return {
      anchor: barControl,
      append: 'first',
      hiddenQuickLinksEl,
      rightLogoutAnchor,
    };
  }

  const headerContainer = doc.querySelector('#vtopHeader .container-fluid, #vtopHeader');
  if (headerContainer) {
    return {
      anchor: headerContainer,
      append: 'last',
      hiddenQuickLinksEl: null,
      rightLogoutAnchor: null,
    };
  }

  return null;
}

function ensureQuickBarLightStyle(doc: Document): void {
  if (
    doc.querySelector(
      `style[${QUICKBAR_LIGHT_DOM_STYLE_ATTR}="${QUICKBAR_LIGHT_DOM_STYLE_VAL}"]`,
    )
  ) {
    return;
  }
  const style = doc.createElement('style');
  style.setAttribute(QUICKBAR_LIGHT_DOM_STYLE_ATTR, QUICKBAR_LIGHT_DOM_STYLE_VAL);
  style.textContent = QUICKBAR_LIGHT_CSS;
  (doc.head ?? doc.documentElement).appendChild(style);
}

export interface QuickBarMountHandle {
  update: (nextSettings: ExtensionSettings) => void;
  unmount: () => void;
  isConnected: () => boolean;
}

const mountTokenByDoc = new WeakMap<Document, number>();
const mountQueueByDoc = new WeakMap<Document, Promise<void>>();
const activeCleanupByDoc = new WeakMap<Document, () => void>();

function removeStaleNavbarHosts(doc: Document): void {
  for (const stale of doc.querySelectorAll(
    'vtop-helper-quick-bar, vtop-helper-nav-logout',
  )) {
    stale.remove();
  }
}

/** Mount Quick-Access pills directly inside VTOP's #vtopHeader via Shadow DOM, deduplicated per Document. */
export function mountQuickBar(
  ctx: ContentScriptContext,
  doc: Document,
  adapter: VitapAdapter,
  initialSettings: ExtensionSettings,
): Promise<QuickBarMountHandle | null> {
  const token = (mountTokenByDoc.get(doc) ?? 0) + 1;
  mountTokenByDoc.set(doc, token);

  const priorQueue = mountQueueByDoc.get(doc) ?? Promise.resolve();
  let resultingHandle: QuickBarMountHandle | null = null;

  const task = priorQueue
    .catch(() => {})
    .then(async () => {
      if (ctx.isInvalid || mountTokenByDoc.get(doc) !== token) {
        return;
      }

      activeCleanupByDoc.get(doc)?.();
      activeCleanupByDoc.delete(doc);
      removeStaleNavbarHosts(doc);

      const target = resolveQuickBarMountTarget(doc);
      if (!target) {
        return;
      }

      let latestSettings = initialSettings;
      let rootContainer: HTMLElement | null = null;
      let logoutContainer: HTMLElement | null = null;
      let hostEl: HTMLElement | null = null;
      let logoutHostEl: HTMLElement | null = null;
      let unmounted = false;

      const hasRightLogoutSlot = target.rightLogoutAnchor !== null;

      const renderBar = () => {
        if (unmounted) {
          return;
        }
        if (rootContainer) {
          render(
            <QuickBar
              doc={doc}
              adapter={adapter}
              settings={latestSettings}
              showLogout={!hasRightLogoutSlot}
            />,
            rootContainer,
          );
        }
        if (logoutContainer) {
          render(
            latestSettings.features.logout ? (
              <LogoutButton
                doc={doc}
                adapter={adapter}
                className="vh-qbar-btn vh-qbar-danger"
              />
            ) : null,
            logoutContainer,
          );
        }
      };

      const ui: ShadowRootContentScriptUi<HTMLElement> = await createShadowRootUi(ctx, {
        name: 'vtop-helper-quick-bar',
        position: 'inline',
        anchor: target.anchor,
        append: target.append,
        css: QUICKBAR_SHADOW_CSS,
        isolateEvents: true,
        onMount(container, _shadow, shadowHost) {
          shadowHost.dataset.vtopHelperHost = 'true';
          hostEl = shadowHost;
          rootContainer = container;
          ensureQuickBarLightStyle(doc);
          if (target.hiddenQuickLinksEl) {
            target.hiddenQuickLinksEl.setAttribute(QUICKLINKS_REPLACED_ATTR, 'true');
          }
          renderBar();
          return container;
        },
        onRemove(container) {
          if (target.hiddenQuickLinksEl) {
            target.hiddenQuickLinksEl.removeAttribute(QUICKLINKS_REPLACED_ATTR);
          }
          if (container) {
            render(null, container);
          }
          rootContainer = null;
          hostEl = null;
        },
      });

      if (ctx.isInvalid || mountTokenByDoc.get(doc) !== token) {
        return;
      }

      ui.mount();

      let logoutUi: ShadowRootContentScriptUi<HTMLElement> | null = null;
      if (target.rightLogoutAnchor) {
        logoutUi = await createShadowRootUi(ctx, {
          name: 'vtop-helper-nav-logout',
          position: 'inline',
          anchor: target.rightLogoutAnchor,
          append: 'last',
          css: LOGOUT_PILL_SHADOW_CSS,
          isolateEvents: true,
          onMount(container, _shadow, shadowHost) {
            shadowHost.dataset.vtopHelperHost = 'true';
            logoutHostEl = shadowHost;
            logoutContainer = container;
            renderBar();
            return container;
          },
          onRemove(container) {
            if (container) {
              render(null, container);
            }
            logoutContainer = null;
            logoutHostEl = null;
          },
        });

        if (ctx.isInvalid || mountTokenByDoc.get(doc) !== token) {
          ui.remove();
          return;
        }
        logoutUi.mount();
      }

      const unmount = () => {
        if (unmounted) {
          return;
        }
        unmounted = true;
        logoutUi?.remove();
        ui.remove();
        if (activeCleanupByDoc.get(doc) === unmount) {
          activeCleanupByDoc.delete(doc);
        }
      };

      activeCleanupByDoc.set(doc, unmount);

      resultingHandle = {
        update: (nextSettings) => {
          latestSettings = nextSettings;
          renderBar();
        },
        unmount,
        isConnected: () =>
          !unmounted &&
          (hostEl?.isConnected ?? false) &&
          (!hasRightLogoutSlot || (logoutHostEl?.isConnected ?? false)),
      };
    });

  mountQueueByDoc.set(doc, task);
  return task.then(() => resultingHandle);
}
