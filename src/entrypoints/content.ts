import { defineContentScript } from 'wxt/utils/define-content-script';
import { vitapAdapter } from '../adapters/vitap';
import { startVtopRouter } from '../core/router';
import { getSettings, watchSettings } from '../core/storage/client';
import type { ExtensionSettings } from '../core/storage/schema';
import { applyDarkMode } from '../features/dark-mode';
import { mountStandaloneLogout } from '../features/logout';
import { applyPrivacyMode } from '../features/privacy-mode';
import {
  mountQuickBar,
  type QuickBarMountHandle,
} from '../features/quick-bar';

export default defineContentScript({
  matches: ['https://vtop.vitap.ac.in/*'],
  runAt: 'document_idle',
  async main(ctx) {
    let currentSettings: ExtensionSettings = await getSettings();
    let invalidated = false;
    let quickBarHandle: QuickBarMountHandle | null = null;
    let standaloneLogoutCleanup: (() => void) | null = null;
    let shellSyncQueue: Promise<void> = Promise.resolve();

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

    const syncShellUi = (loggedIn: boolean): void => {
      shellSyncQueue = shellSyncQueue
        .catch(() => {})
        .then(async () => {
          if (invalidated) {
            return;
          }
          const wantQuickBar = loggedIn && currentSettings.features.quickBar;
          const wantStandaloneLogout =
            loggedIn &&
            currentSettings.features.logout &&
            !currentSettings.features.quickBar;

          if (wantQuickBar) {
            if (quickBarHandle) {
              quickBarHandle.update(currentSettings);
            } else {
              quickBarHandle = await mountQuickBar(
                ctx,
                document,
                vitapAdapter,
                currentSettings,
              );
            }
          } else if (quickBarHandle) {
            quickBarHandle.unmount();
            quickBarHandle = null;
          }

          if (wantStandaloneLogout) {
            if (!standaloneLogoutCleanup) {
              standaloneLogoutCleanup = await mountStandaloneLogout(
                ctx,
                document,
                vitapAdapter,
              );
            }
          } else if (standaloneLogoutCleanup) {
            standaloneLogoutCleanup();
            standaloneLogoutCleanup = null;
          }
        });
    };

    const router = startVtopRouter({
      doc: document,
      adapter: vitapAdapter,
      isOwnNode: (node) =>
        node instanceof HTMLElement && node.dataset.vtopHelperHost === 'true',
      onRouteChange: (route) => {
        syncNativeOverlays();
        syncShellUi(route.loggedIn);
        // Timetable, Attendance Calculator, and CGPA Calculator panels mount here
        // once tests/fixtures/timetable.html, attendance.html, and grade-history.html are provided.
      },
    });

    const unwatch = watchSettings((next) => {
      currentSettings = next;
      syncNativeOverlays();
      syncShellUi(vitapAdapter.isLoggedIn(document));
      router.refresh();
    });

    ctx.onInvalidated(() => {
      invalidated = true;
      unwatch();
      router.stop();
      quickBarHandle?.unmount();
      quickBarHandle = null;
      standaloneLogoutCleanup?.();
      standaloneLogoutCleanup = null;
    });
  },
});
