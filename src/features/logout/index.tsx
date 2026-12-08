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
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }

  .vh-logout-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    border-radius: 999px;
    border: 1px solid var(--vh-danger, #f85149);
    background: var(--vh-surface, #161b22);
    color: var(--vh-danger, #f85149);
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
  }

  .vh-logout-pill:hover {
    background: var(--vh-danger, #f85149);
    color: #ffffff;
  }
`;

export interface LogoutButtonProps {
  doc: Document;
  adapter: VitapAdapter;
  className?: string;
}

/** Shared button component safely invoking VTOP's native logout form/button. */
export function LogoutButton({ doc, adapter, className }: LogoutButtonProps) {
  return (
    <button
      type="button"
      className={className ?? 'vh-btn vh-btn-danger'}
      onClick={() => {
        adapter.triggerLogout(doc);
      }}
    >
      Logout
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
