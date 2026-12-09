import '../features/timetable-tools';
import '../features/insights';
import '../features/next-class';
import '../features/remember-semester';
import '../features/command-palette';
import '../features/dark-mode/avatarFix';
import '../features/semester-filter';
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
  ensureBaseLayoutFix,
  syncSidePanelClearance,
} from '../features/shared/layoutFix';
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

function getPageAnchorAndSignature(
  doc: Document,
  page: VtopPageKind,
): { anchor: Element; signature: string } | null {
  if (page === 'timetable') {
    const anchor = doc.querySelector('#ttview');
    if (!anchor) {
      return null;
    }
    return { anchor, signature: `tt:${anchor.querySelectorAll('tr, td').length}` };
  }
  if (page === 'attendance') {
    const anchor = doc.querySelector('#AttendanceDetailDataTable');
    if (!anchor) {
      return null;
    }
    return { anchor, signature: `att:${anchor.querySelectorAll('tbody tr').length}` };
  }
  if (page === 'grade-history') {
    const anchor = doc.querySelector('#studentGradeView .box, #studentGradeView');
    if (!anchor) {
      return null;
    }
    return { anchor, signature: `cgpa:${anchor.querySelectorAll('tr').length}` };
  }
  return null;
}

function isHandleConnected(handle: PageMountHandle): boolean {
  if ('isConnected' in handle && typeof handle.isConnected === 'function') {
    return handle.isConnected();
  }
  return true;
}

export default defineContentScript({
  matches: ['https://vtop.vitap.ac.in/*'],
  runAt: 'document_idle',
  async main(ctx) {
    let currentSettings: ExtensionSettings = await getSettings();
    let invalidated = false;
    let quickBarHandle: QuickBarMountHandle | null = null;
    let standaloneLogoutCleanup: (() => void) | null = null;
    let activePageHandle: PageMountHandle | null = null;
    let activePageKey: VtopPageKind | null = null;
    let activePageAnchor: Element | null = null;
    let activePageSignature: string | null = null;
    let pageMountSeq = 0;
    let shellSyncQueue: Promise<void> = Promise.resolve();
    let pageSyncQueue: Promise<void> = Promise.resolve();

    const clearActivePage = () => {
      activePageHandle?.unmount();
      activePageHandle = null;
      activePageKey = null;
      activePageAnchor = null;
      activePageSignature = null;
    };

    const syncPageUi = (page: VtopPageKind): void => {
      pageSyncQueue = pageSyncQueue
        .catch(() => {})
        .then(async () => {
          if (invalidated) {
            return;
          }
          const entry = PAGE_FEATURE_MOUNT[page];
          const enabled = Boolean(entry && currentSettings.features[entry.feature]);
          const viewInfo =
            enabled && entry ? getPageAnchorAndSignature(document, page) : null;

          if (
            activePageHandle &&
            enabled &&
            viewInfo &&
            activePageKey === page &&
            activePageAnchor === viewInfo.anchor &&
            activePageSignature === viewInfo.signature &&
            isHandleConnected(activePageHandle)
          ) {
            activePageHandle.update(currentSettings);
            return;
          }

          clearActivePage();
          if (!entry || !enabled || !viewInfo) {
            return;
          }

          const seq = ++pageMountSeq;
          const handle = await entry.mount(ctx, document, currentSettings);
          if (!handle) {
            return;
          }
          if (invalidated || seq !== pageMountSeq) {
            handle.unmount();
            return;
          }
          activePageHandle = handle;
          activePageKey = page;
          activePageAnchor = viewInfo.anchor;
          activePageSignature = viewInfo.signature;
        });
    };

    const syncNativeOverlays = () => {
      ensureBaseLayoutFix(document);
      syncSidePanelClearance(document);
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

    const syncShellUi = (loggedIn: boolean, activePage?: VtopPageKind): void => {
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
            if (quickBarHandle && quickBarHandle.isConnected()) {
              quickBarHandle.update(currentSettings, activePage);
            } else {
              if (quickBarHandle) {
                quickBarHandle.unmount();
                quickBarHandle = null;
              }
              quickBarHandle = await mountQuickBar(
                ctx,
                document,
                vitapAdapter,
                currentSettings,
                activePage,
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
        node instanceof HTMLElement &&
        (/^VTOP-HELPER-/i.test(node.tagName) ||
          node.hasAttribute('wxt-shadow-root-document-styles') ||
          node.dataset.vtopHelperHost === 'true' ||
          node.dataset.vtopHelperStyle !== undefined ||
          (node !== document.documentElement &&
            node
              .getAttributeNames()
              .some(
                (attr) =>
                  attr.startsWith('data-vtop-privacy-') ||
                  attr.startsWith('data-vtop-dark-'),
              ))),
      onRouteChange: (route) => {
        syncNativeOverlays();
        syncShellUi(route.loggedIn, route.page);
        syncPageUi(route.page);
      },
    });

    const unwatch = watchSettings((next, prev) => {
      currentSettings = next;
      router.suppress(() => {
        syncNativeOverlays();
      });
      syncShellUi(
        vitapAdapter.isLoggedIn(document),
        vitapAdapter.detectPage(document),
      );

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

    const handleResize = () => {
      if (invalidated) {
        return;
      }
      router.suppress(() => {
        syncSidePanelClearance(document);
      });
    };
    window.addEventListener('resize', handleResize);

    ctx.onInvalidated(() => {
      invalidated = true;
      pageMountSeq += 1;
      window.removeEventListener('resize', handleResize);
      unwatch();
      router.stop();
      quickBarHandle?.unmount();
      quickBarHandle = null;
      standaloneLogoutCleanup?.();
      standaloneLogoutCleanup = null;
      clearActivePage();
    });
  },
});
