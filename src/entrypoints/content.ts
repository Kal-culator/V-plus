import type { ContentScriptContext } from 'wxt/utils/content-script-context';
import { defineContentScript } from 'wxt/utils/define-content-script';
import { vitapAdapter, type VtopPageKind } from '../adapters/vitap';
import { startVtopRouter } from '../core/router';
import { getSettings, watchSettings } from '../core/storage/client';
import type { ExtensionSettings } from '../core/storage/schema';
import {
  mountAttendanceCalcUi,
  type AttendanceCalcMountHandle,
} from '../features/attendance-calc';
import {
  mountCgpaCalcUi,
  type CgpaCalcMountHandle,
} from '../features/cgpa-calc';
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

type PageMountHandle =
  | TimetableMountHandle
  | AttendanceCalcMountHandle
  | CgpaCalcMountHandle;

type PageFeatureKey = 'timetable' | 'attendanceCalc' | 'cgpaCalc';

const PAGE_FEATURE_MOUNT: Partial<
  Record<
    VtopPageKind,
    {
      feature: PageFeatureKey;
      mount: (
        ctx: ContentScriptContext,
        doc: Document,
        settings: ExtensionSettings,
      ) => Promise<PageMountHandle | null>;
    }
  >
> = {
  timetable: { feature: 'timetable', mount: mountTimetableUi },
  attendance: { feature: 'attendanceCalc', mount: mountAttendanceCalcUi },
  'grade-history': { feature: 'cgpaCalc', mount: mountCgpaCalcUi },
};

export default defineContentScript({
  matches: ['https://vtop.vitap.ac.in/*'],
  runAt: 'document_idle',
  async main(ctx) {
    let currentSettings: ExtensionSettings = await getSettings();
    let invalidated = false;
    let quickBarHandle: QuickBarMountHandle | null = null;
    let standaloneLogoutCleanup: (() => void) | null = null;
    let activePageHandle: PageMountHandle | null = null;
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
        const entry = PAGE_FEATURE_MOUNT[route.page];

        if (entry && currentSettings.features[entry.feature]) {
          void entry.mount(ctx, document, currentSettings).then((handle) => {
            if (!handle) {
              return;
            }
            if (cancelled || invalidated) {
              handle.unmount();
              return;
            }
            activePageHandle = handle;
            activeUnmount = () => {
              if (activePageHandle === handle) {
                activePageHandle = null;
              }
              handle.unmount();
            };
          });
        }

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
        activePageHandle?.update(next);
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
      activePageHandle?.unmount();
      activePageHandle = null;
    });
  },
});
