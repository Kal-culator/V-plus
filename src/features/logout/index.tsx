import { render } from 'preact';
import type { ContentScriptContext } from 'wxt/utils/content-script-context';
import {
  createShadowRootUi,
  type ShadowRootContentScriptUi,
} from 'wxt/utils/content-script-ui/shadow-root';
import type { VitapAdapter } from '../../adapters/vitap';

const LOGOUT_SHADOW_CSS = `
  .vh-logout-wrap {
    position: fixed;
    right: 16px;
    bottom: 16px;
    z-index: 1060;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
  }

  .vh-logout-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    border-radius: 10px;
    border: 1px solid rgba(248, 113, 113, 0.42);
    background: rgba(17, 24, 39, 0.88);
    backdrop-filter: blur(12px);
    color: var(--vh-danger, #fca5a5);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 8px 24px rgba(2, 6, 23, 0.45);
    transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
  }

  .vh-logout-pill:hover {
    background: rgba(239, 68, 68, 0.22);
    border-color: rgba(248, 113, 113, 0.7);
    color: #ffffff;
  }
`;

export function LogoutIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

export interface LogoutButtonProps {
  doc: Document;
  adapter: VitapAdapter;
  className?: string;
  iconOnly?: boolean;
}

/** Shared button component safely invoking VTOP's native logout form/button. */
export function LogoutButton({
  doc,
  adapter,
  className,
  iconOnly = false,
}: LogoutButtonProps) {
  return (
    <button
      type="button"
      className={className ?? 'vh-btn vh-btn-danger'}
      aria-label="Logout"
      title="Logout"
      onClick={() => {
        adapter.triggerLogout(doc);
      }}
    >
      {iconOnly ? <LogoutIcon /> : 'Logout'}
    </button>
  );
}

export interface StandaloneLogoutProps {
  doc: Document;
  adapter: VitapAdapter;
}

/** Standalone floating Logout pill shown when Quick Bar is disabled. */
export function StandaloneLogout({ doc, adapter }: StandaloneLogoutProps) {
  return (
    <div className="vh-logout-wrap">
      <LogoutButton doc={doc} adapter={adapter} className="vh-logout-pill" />
    </div>
  );
}

/** Mount standalone Logout pill inside Shadow DOM and return a cleanup callback. */
export async function mountStandaloneLogout(
  ctx: ContentScriptContext,
  doc: Document,
  adapter: VitapAdapter,
): Promise<() => void> {
  const ui: ShadowRootContentScriptUi<HTMLElement> = await createShadowRootUi(ctx, {
    name: 'vtop-helper-logout',
    position: 'inline',
    anchor: 'body',
    css: LOGOUT_SHADOW_CSS,
    isolateEvents: true,
    onMount(container, _shadow, shadowHost) {
      shadowHost.dataset.vtopHelperHost = 'true';
      render(<StandaloneLogout doc={doc} adapter={adapter} />, container);
      return container;
    },
    onRemove(container) {
      if (container) {
        render(null, container);
      }
    },
  });

  ui.mount();
  return () => {
    ui.remove();
  };
}
