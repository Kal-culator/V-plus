import { defineContentScript } from 'wxt/utils/define-content-script';
import {
  getSettings,
  readEarlyPaintMirrors,
  syncEarlyPaintMirrors,
  watchSettings,
} from '../core/storage/client';
import { applyDarkMode } from '../features/dark-mode';
import { applyEarlyPrivacyAttributes } from '../features/privacy-mode';

export default defineContentScript({
  matches: ['https://vtop.vitap.ac.in/*'],
  runAt: 'document_start',
  main(ctx) {
    // Synchronous mirror read avoids white flash before async chrome.storage.local resolves.
    const mirror = readEarlyPaintMirrors();
    applyDarkMode(document, mirror.darkMode);
    applyEarlyPrivacyAttributes(document, mirror.privacyMode, false);

    const syncFromSettings = (
      settings: Awaited<ReturnType<typeof getSettings>>,
    ) => {
      syncEarlyPaintMirrors({
        darkMode: settings.features.darkMode,
        privacyMode: settings.features.privacyMode,
      });
      applyDarkMode(document, settings.features.darkMode);
      applyEarlyPrivacyAttributes(
        document,
        settings.features.privacyMode,
        settings.privacyPeek,
      );
    };

    void getSettings().then(syncFromSettings).catch(() => {});
    const unwatch = watchSettings((next) => {
      syncFromSettings(next);
    });
    ctx.onInvalidated(unwatch);
  },
});
