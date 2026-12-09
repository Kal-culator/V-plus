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
  suppress(fn: () => void): void;
  stop(): void;
}

function isExtensionMutatedAttr(attr: string): boolean {
  return (
    attr.startsWith('data-vtop-privacy-') ||
    attr.startsWith('data-vtop-dark-') ||
    attr.startsWith('data-vh-') ||
    attr === 'data-vtop-helper-clearance'
  );
}

function hasExtensionAttr(node: Node): boolean {
  if (!(node instanceof Element) || node === node.ownerDocument?.documentElement) {
    return false;
  }
  return node.getAttributeNames().some(isExtensionMutatedAttr);
}

function isInsideOwnNode(
  node: Node | null,
  isOwnNode?: (node: Node) => boolean,
): boolean {
  if (!node) {
    return false;
  }
  const rootEl = node.ownerDocument?.documentElement ?? null;
  let current: Node | null = node;
  while (current) {
    if (current !== rootEl && (hasExtensionAttr(current) || isOwnNode?.(current))) {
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
  if (
    record.type === 'attributes' &&
    record.attributeName !== null &&
    isExtensionMutatedAttr(record.attributeName)
  ) {
    return true;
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

  const observeTarget = doc.body ?? doc.documentElement;
  const observer = new MutationObserver((records) => {
    const hasRelevantChange = records.some(
      (record) => !recordBelongsOnlyToExtension(record, isOwnNode),
    );
    if (hasRelevantChange) {
      scheduleRefresh();
    }
  });

  const startObserving = (): void => {
    if (stopped || !observeTarget) {
      return;
    }
    observer.observe(observeTarget, { childList: true, subtree: true });
  };

  const suppress = (fn: () => void): void => {
    observer.disconnect();
    observer.takeRecords();
    try {
      fn();
    } finally {
      observer.takeRecords();
      startObserving();
    }
  };

  const evaluateRoute = (): void => {
    if (stopped) {
      return;
    }
    suppress(() => {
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
    });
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

  return {
    refresh: () => {
      if (debounceTimer !== undefined) {
        clearTimeout(debounceTimer);
        debounceTimer = undefined;
      }
      evaluateRoute();
    },
    suppress,
    stop: () => {
      stopped = true;
      if (debounceTimer !== undefined) {
        clearTimeout(debounceTimer);
        debounceTimer = undefined;
      }
      observer.disconnect();
      observer.takeRecords();
      runCleanup();
    },
  };
}
