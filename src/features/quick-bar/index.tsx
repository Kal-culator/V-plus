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
const QUICKBAR_LIGHT_DOM_STYLE_VAL = 'quickbar-offset';

const QUICKBAR_OFFSET_CSS = `
html[data-vtop-quickbar="true"] #vtopHeader.fixed-top {
  top: 42px !important;
}
html[data-vtop-quickbar="true"] #expandedSideBar {
  top: 42px !important;
}
html[data-vtop-quickbar="true"] body {
  margin-top: 42px !important;
}
`;

const QUICKBAR_SHADOW_CSS = `
  .vh-qbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 42px;
    z-index: 1060;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 0 14px;
    background: var(--vh-surface, #161b22);
    border-bottom: 1px solid var(--vh-border, #30363d);
    color: var(--vh-text, #e6edf3);
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
    box-sizing: border-box;
  }

  .vh-qbar-group {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .vh-qbar-brand {
    font-weight: 700;
    color: var(--vh-accent, #58a6ff);
    margin-right: 6px;
    letter-spacing: 0.02em;
  }

  .vh-qbar-btn {
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-surface-alt, #1f2631);
    color: var(--vh-text, #e6edf3);
    border-radius: 6px;
    padding: 5px 10px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .vh-qbar-btn:hover {
    border-color: var(--vh-accent, #58a6ff);
  }

  .vh-qbar-btn[aria-pressed="true"] {
    border-color: var(--vh-accent, #58a6ff);
    background: rgba(88, 166, 255, 0.16);
  }

  .vh-qbar-danger {
    border-color: var(--vh-danger, #f85149);
    color: var(--vh-danger, #f85149);
  }

  .vh-qbar-danger:hover {
    background: var(--vh-danger, #f85149);
    color: #ffffff;
  }

  .vh-dropdown {
    position: relative;
  }

  .vh-dropdown-menu {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    min-width: 140px;
    padding: 4px;
    border-radius: 8px;
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-surface, #161b22);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
    display: flex;
    flex-direction: column;
    gap: 2px;
    z-index: 1070;
  }

  .vh-dropdown-item {
    border: 0;
    background: transparent;
    color: var(--vh-text, #e6edf3);
    text-align: left;
    padding: 6px 10px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
  }

  .vh-dropdown-item:hover {
    background: var(--vh-surface-alt, #1f2631);
    color: var(--vh-accent, #58a6ff);
  }
`;

const PRIMARY_NAV_ITEMS: ReadonlyArray<{ label: string; target: VtopNavTarget }> = [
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
}

/** Sticky top Quick-Access Bar rendered inside Shadow DOM on logged-in VTOP pages. */
export function QuickBar({ doc, adapter, settings }: QuickBarProps) {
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
        <span className="vh-qbar-brand">VTOP+</span>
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
          onClick={() => {
            void setFeatureEnabled('darkMode', !settings.features.darkMode);
          }}
        >
          {settings.features.darkMode ? 'Dark Mode: On' : 'Dark Mode: Off'}
        </button>

        <button
          type="button"
          className="vh-qbar-btn"
          aria-pressed={settings.features.privacyMode}
          onClick={() => {
            void setFeatureEnabled('privacyMode', !settings.features.privacyMode);
          }}
        >
          {settings.features.privacyMode ? 'Privacy: On' : 'Privacy: Off'}
        </button>

        {settings.features.logout && (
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

function setQuickBarOffset(doc: Document, active: boolean): void {
  if (active) {
    if (
      !doc.querySelector(
        `style[${QUICKBAR_LIGHT_DOM_STYLE_ATTR}="${QUICKBAR_LIGHT_DOM_STYLE_VAL}"]`,
      )
    ) {
      const style = doc.createElement('style');
      style.setAttribute(QUICKBAR_LIGHT_DOM_STYLE_ATTR, QUICKBAR_LIGHT_DOM_STYLE_VAL);
      style.textContent = QUICKBAR_OFFSET_CSS;
      (doc.head ?? doc.documentElement).appendChild(style);
    }
    doc.documentElement.dataset.vtopQuickbar = 'true';
  } else {
    delete doc.documentElement.dataset.vtopQuickbar;
  }
}

export interface QuickBarMountHandle {
  update: (nextSettings: ExtensionSettings) => void;
  unmount: () => void;
}

/** Mount Top Quick-Access Bar inside Shadow DOM with reactive settings updates. */
export async function mountQuickBar(
  ctx: ContentScriptContext,
  doc: Document,
  adapter: VitapAdapter,
  initialSettings: ExtensionSettings,
): Promise<QuickBarMountHandle> {
  let latestSettings = initialSettings;
  let rootContainer: HTMLElement | null = null;

  const renderBar = () => {
    if (!rootContainer) {
      return;
    }
    render(
      <QuickBar doc={doc} adapter={adapter} settings={latestSettings} />,
      rootContainer,
    );
  };

  const ui: ShadowRootContentScriptUi<HTMLElement> = await createShadowRootUi(ctx, {
    name: 'vtop-helper-quick-bar',
    position: 'inline',
    anchor: 'body',
    append: 'first',
    css: QUICKBAR_SHADOW_CSS,
    isolateEvents: true,
    onMount(container, _shadow, shadowHost) {
      shadowHost.dataset.vtopHelperHost = 'true';
      rootContainer = container;
      setQuickBarOffset(doc, true);
      renderBar();
      return container;
    },
    onRemove(container) {
      setQuickBarOffset(doc, false);
      if (container) {
        render(null, container);
      }
      rootContainer = null;
    },
  });

  ui.mount();

  return {
    update: (nextSettings) => {
      latestSettings = nextSettings;
      renderBar();
    },
    unmount: () => {
      ui.remove();
    },
  };
}
