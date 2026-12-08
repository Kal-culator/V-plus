import { defineContentScript } from 'wxt/utils/define-content-script';
import { vitapAdapter } from '../adapters/vitap';
import { startVtopRouter } from '../core/router';
import { getSettings, watchSettings } from '../core/storage/client';
import type { ExtensionSettings } from '../core/storage/schema';
import { applyDarkMode } from '../features/dark-mode';
import { applyPrivacyMode } from '../features/privacy-mode';

export default defineContentScript({
  matches: ['https://vtop.vitap.ac.in/*'],
  runAt: 'document_idle',
  async main(ctx) {
    let currentSettings: ExtensionSettings = await getSettings();

    const syncNativeOverlays = () => {
      applyDarkMode(document, currentSettings.features.darkMode);
      applyPrivacyMode(
        document,
        {
          enabled: currentSettings.features.privacyMode,
          peek: currentSettings.privacyPeek,
          includeIdentity: currentSettings.privacyMaskIdentity,
        },
        vitapAdapter,
      );
    };

    const router = startVtopRouter({
      doc: document,
      adapter: vitapAdapter,
      isOwnNode: (node) =>
        node instanceof HTMLElement && node.dataset.vtopHelperHost === 'true',
      onRouteChange: (_route) => {
        syncNativeOverlays();
        // Milestone 4 features (quick-bar, logout, timetable, attendance-calc, cgpa-calc)
        // mount into Shadow DOM here once tests/fixtures/ HTML populates vitap.ts selectors.
      },
    });

    const unwatch = watchSettings((next) => {
      currentSettings = next;
      syncNativeOverlays();
      router.refresh();
    });

    ctx.onInvalidated(() => {
      unwatch();
      router.stop();
    });
  },
});
