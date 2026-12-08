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
import {
  mountTimetableUi,
  type TimetableMountHandle,
} from '../features/timetable';

export default defineContentScript({
  matches: ['https://vtop.vitap.ac.in/*'],
  runAt: 'document_idle',
  async main(ctx) {
    let currentSettings: ExtensionSettings = await getSettings();
    let invalidated = false;
    let quickBarHandle: QuickBarMountHandle | null = null;
    let standaloneLogoutCleanup: (() => void) | null = null;
    let timetableHandle: TimetableMountHandle | null = null;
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

        let cancelled = false;
        let activeUnmount: (() => void) | null = null;

        if (route.page === 'timetable' && currentSettings.features.timetable) {
          void mountTimetableUi(ctx, document, currentSettings).then((handle) => {
            if (!handle) {
              return;
            }
            if (cancelled || invalidated) {
              handle.unmount();
              return;
            }
            timetableHandle = handle;
            activeUnmount = () => {
              if (timetableHandle === handle) {
                timetableHandle = null;
              }
              handle.unmount();
            };
          });
        }

        // Attendance Calculator & CGPA Calculator mount here once
        // tests/fixtures/attendance.html and grade-history.html are supplied.

        return () => {
          cancelled = true;
          activeUnmount?.();
          activeUnmount = null;
        };
      },
    });

    const unwatch = watchSettings((next, prev) => {
      currentSettings = next;
      syncNativeOverlays();
      syncShellUi(vitapAdapter.isLoggedIn(document));

      const pageFeatureChanged =
        next.features.timetable !== prev.features.timetable ||
        next.features.attendanceCalc !== prev.features.attendanceCalc ||
        next.features.cgpaCalc !== prev.features.cgpaCalc;

      if (pageFeatureChanged) {
        router.refresh();
      } else {
        timetableHandle?.update(next);
      }
    });

    ctx.onInvalidated(() => {
      invalidated = true;
      unwatch();
      router.stop();
      quickBarHandle?.unmount();
      quickBarHandle = null;
      standaloneLogoutCleanup?.();
      standaloneLogoutCleanup = null;
      timetableHandle?.unmount();
      timetableHandle = null;
    });
  },
});
