import type { ContentScriptContext } from 'wxt/utils/content-script-context';

export interface ManagedMountHandle<TSettings> {
  update: (nextSettings: TSettings) => void;
  unmount: () => void;
  isConnected: () => boolean;
}

export interface DocumentMountState {
  tokens: WeakMap<Document, number>;
  queues: WeakMap<Document, Promise<void>>;
  activeCleanups: WeakMap<Document, () => void>;
}

export function createDocumentMountState(): DocumentMountState {
  return {
    tokens: new WeakMap(),
    queues: new WeakMap(),
    activeCleanups: new WeakMap(),
  };
}

export interface MountedShadowInstance<TSettings> {
  mount: () => void;
  remove: () => void;
  isConnected: () => boolean;
  update: (nextSettings: TSettings) => void;
}

/**
 * Serialize async Shadow DOM mounts per Document so concurrent or repeated route
 * evaluations never stack duplicate UI hosts.
 */
export function mountDocumentSingleton<TSettings>(
  state: DocumentMountState,
  hostTagName: string,
  ctx: ContentScriptContext,
  doc: Document,
  buildInstance: (
    isStale: () => boolean,
  ) => Promise<MountedShadowInstance<TSettings> | null>,
): Promise<ManagedMountHandle<TSettings> | null> {
  const token = (state.tokens.get(doc) ?? 0) + 1;
  state.tokens.set(doc, token);

  const isStale = (): boolean => ctx.isInvalid || state.tokens.get(doc) !== token;
  const prior = state.queues.get(doc) ?? Promise.resolve();
  let handle: ManagedMountHandle<TSettings> | null = null;

  const task = prior
    .catch(() => {})
    .then(async () => {
      if (isStale()) {
        return;
      }

      state.activeCleanups.get(doc)?.();
      state.activeCleanups.delete(doc);

      for (const stale of doc.querySelectorAll(hostTagName)) {
        stale.remove();
      }

      const instance = await buildInstance(isStale);
      if (!instance || isStale()) {
        instance?.remove();
        return;
      }

      let unmounted = false;
      instance.mount();

      const unmount = () => {
        if (unmounted) {
          return;
        }
        unmounted = true;
        instance.remove();
        if (state.activeCleanups.get(doc) === unmount) {
          state.activeCleanups.delete(doc);
        }
      };

      state.activeCleanups.set(doc, unmount);

      handle = {
        update: (nextSettings) => {
          if (!unmounted) {
            instance.update(nextSettings);
          }
        },
        unmount,
        isConnected: () => !unmounted && instance.isConnected(),
      };
    });

  state.queues.set(doc, task);
  return task.then(() => handle);
}
