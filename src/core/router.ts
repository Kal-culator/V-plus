import type { VitapAdapter, VtopPageKind } from '../adapters/vitap';

export interface RouteContext {
  loggedIn: boolean;
  page: VtopPageKind;
  contentRoot: HTMLElement | null;
}

export type RouteCleanup = () => void;

export interface RouterOptions {
  doc: Document;
  adapter: VitapAdapter;
  onRouteChange: (ctx: RouteContext) => RouteCleanup | void;
  isOwnNode?: (node: Node) => boolean;
  debounceMs?: number;
}

export interface VtopRouterHandle {
  refresh(): void;
  stop(): void;
}

function isInsideOwnNode(
  node: Node | null,
  isOwnNode?: (node: Node) => boolean,
): boolean {
  if (!node || !isOwnNode) {
    return false;
  }
  let current: Node | null = node;
  while (current) {
    if (isOwnNode(current)) {
      return true;
    }
    current = current.parentNode;
  }
  return false;
}

function recordBelongsOnlyToExtension(
  record: MutationRecord,
  isOwnNode?: (node: Node) => boolean,
): boolean {
  if (!isOwnNode) {
    return false;
  }
  if (isInsideOwnNode(record.target, isOwnNode)) {
    return true;
  }
  const nodes = [...record.addedNodes, ...record.removedNodes];
  return nodes.length > 0 && nodes.every((n) => isInsideOwnNode(n, isOwnNode));
}

/**
 * Observe VTOP's SPA content swaps safely and run cleanup before each route re-mount.
 */
export function startVtopRouter(options: RouterOptions): VtopRouterHandle {
  const { doc, adapter, onRouteChange, isOwnNode, debounceMs = 60 } = options;

  let activeCleanup: RouteCleanup | undefined;
  let debounceTimer: ReturnType<typeof setTimeout> | undefined;
  let stopped = false;

  const runCleanup = (): void => {
    if (!activeCleanup) {
      return;
    }
    try {
      activeCleanup();
    } catch {
      // Never let UI cleanup errors disrupt native VTOP.
    } finally {
      activeCleanup = undefined;
    }
  };

  const evaluateRoute = (): void => {
    if (stopped) {
      return;
    }
    runCleanup();
    const ctx: RouteContext = {
      loggedIn: adapter.isLoggedIn(doc),
      page: adapter.detectPage(doc),
      contentRoot: adapter.getContentRoot(doc),
    };
    try {
      const cleanup = onRouteChange(ctx);
      if (typeof cleanup === 'function') {
        activeCleanup = cleanup;
      }
    } catch {
      // Graceful fallback: keep native VTOP untouched if feature mounting fails.
    }
  };

  const scheduleRefresh = (): void => {
    if (stopped) {
      return;
    }
    if (debounceTimer !== undefined) {
      clearTimeout(debounceTimer);
    }
    debounceTimer = setTimeout(() => {
      debounceTimer = undefined;
      evaluateRoute();
    }, debounceMs);
  };

  evaluateRoute();

  const observeTarget = doc.body ?? doc.documentElement;
  const observer = new MutationObserver((records) => {
    const hasRelevantChange = records.some(
      (record) => !recordBelongsOnlyToExtension(record, isOwnNode),
    );
    if (hasRelevantChange) {
      scheduleRefresh();
    }
  });

  if (observeTarget) {
    observer.observe(observeTarget, { childList: true, subtree: true });
  }

  return {
    refresh: evaluateRoute,
    stop: () => {
      stopped = true;
      if (debounceTimer !== undefined) {
        clearTimeout(debounceTimer);
        debounceTimer = undefined;
      }
      observer.disconnect();
      runCleanup();
    },
  };
}
