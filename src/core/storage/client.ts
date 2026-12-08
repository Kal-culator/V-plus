import { storage } from 'wxt/utils/storage';
import {
  DEFAULT_SETTINGS,
  normalizeSettings,
  type CachedGradeSummary,
  type CachedTimetable,
  type ExtensionSettings,
  type FeatureKey,
  type SettingsPatch,
} from './schema';

const SETTINGS_STORAGE_KEY = 'local:vtop_settings_v1';
const TIMETABLE_STORAGE_KEY = 'local:vtop_timetable_v1';
const GRADE_SUMMARY_STORAGE_KEY = 'local:vtop_grade_summary_v1';

const MIRROR_DARK_KEY = 'vtop_helper_dark';
const MIRROR_PRIVACY_KEY = 'vtop_helper_privacy';

export interface EarlyPaintMirrors {
  darkMode: boolean;
  privacyMode: boolean;
}

const settingsItem = storage.defineItem<ExtensionSettings>(SETTINGS_STORAGE_KEY, {
  fallback: DEFAULT_SETTINGS,
});

const timetableItem = storage.defineItem<CachedTimetable | null>(TIMETABLE_STORAGE_KEY, {
  fallback: null,
});

const gradeSummaryItem = storage.defineItem<CachedGradeSummary | null>(
  GRADE_SUMMARY_STORAGE_KEY,
  {
    fallback: null,
  },
);

let settingsWriteQueue: Promise<ExtensionSettings> = Promise.resolve(DEFAULT_SETTINGS);

function resolveLocalStorage(customStorage?: Storage): Storage | null {
  if (customStorage) {
    return customStorage;
  }
  if (typeof globalThis.localStorage !== 'undefined') {
    return globalThis.localStorage;
  }
  return null;
}

/** Synchronously mirror non-sensitive dark/privacy booleans to localStorage to prevent FOUC at document_start. */
export function syncEarlyPaintMirrors(
  mirrors: EarlyPaintMirrors,
  storageImpl?: Storage,
): void {
  const target = resolveLocalStorage(storageImpl);
  if (!target) {
    return;
  }
  try {
    target.setItem(MIRROR_DARK_KEY, mirrors.darkMode ? '1' : '0');
    target.setItem(MIRROR_PRIVACY_KEY, mirrors.privacyMode ? '1' : '0');
  } catch {
    // Ignore restricted/private storage errors cleanly.
  }
}

/** Read synchronous early-paint booleans, falling back to schema defaults on missing or restricted storage. */
export function readEarlyPaintMirrors(storageImpl?: Storage): EarlyPaintMirrors {
  const target = resolveLocalStorage(storageImpl);
  if (!target) {
    return {
      darkMode: DEFAULT_SETTINGS.features.darkMode,
      privacyMode: DEFAULT_SETTINGS.features.privacyMode,
    };
  }
  try {
    const darkRaw = target.getItem(MIRROR_DARK_KEY);
    const privacyRaw = target.getItem(MIRROR_PRIVACY_KEY);
    return {
      darkMode:
        darkRaw === null ? DEFAULT_SETTINGS.features.darkMode : darkRaw === '1',
      privacyMode:
        privacyRaw === null ? DEFAULT_SETTINGS.features.privacyMode : privacyRaw === '1',
    };
  } catch {
    return {
      darkMode: DEFAULT_SETTINGS.features.darkMode,
      privacyMode: DEFAULT_SETTINGS.features.privacyMode,
    };
  }
}

/** Read normalized settings from chrome.storage.local. */
export async function getSettings(): Promise<ExtensionSettings> {
  const raw = await settingsItem.getValue();
  return normalizeSettings(raw);
}

/** Merge and persist a partial settings update sequentially, keeping early-paint mirrors in sync. */
export function updateSettings(patch: SettingsPatch): Promise<ExtensionSettings> {
  const nextWrite = settingsWriteQueue
    .catch(() => DEFAULT_SETTINGS)
    .then(async () => {
      const current = await getSettings();
      const next = normalizeSettings({
        ...current,
        ...patch,
        features: {
          ...current.features,
          ...(patch.features ?? {}),
        },
      });
      await settingsItem.setValue(next);
      syncEarlyPaintMirrors({
        darkMode: next.features.darkMode,
        privacyMode: next.features.privacyMode,
      });
      return next;
    });

  settingsWriteQueue = nextWrite;
  return nextWrite;
}

/** Toggle a single feature flag cleanly in chrome.storage.local. */
export async function setFeatureEnabled(
  feature: FeatureKey,
  enabled: boolean,
): Promise<ExtensionSettings> {
  return updateSettings({
    features: { [feature]: enabled },
  });
}

/** Subscribe to settings changes across popup, options, and content scripts. */
export function watchSettings(
  callback: (next: ExtensionSettings, prev: ExtensionSettings) => void,
): () => void {
  return settingsItem.watch((newValue, oldValue) => {
    callback(normalizeSettings(newValue), normalizeSettings(oldValue));
  });
}

/** Read cached parsed timetable from chrome.storage.local. */
export async function getCachedTimetable(): Promise<CachedTimetable | null> {
  return timetableItem.getValue();
}

/** Persist parsed timetable data to chrome.storage.local. */
export async function setCachedTimetable(
  timetable: CachedTimetable | null,
): Promise<void> {
  await timetableItem.setValue(timetable);
}

/** Read cached parsed CGPA & completed credits from chrome.storage.local. */
export async function getCachedGradeSummary(): Promise<CachedGradeSummary | null> {
  return gradeSummaryItem.getValue();
}

/** Persist parsed CGPA & completed credits summary to chrome.storage.local. */
export async function setCachedGradeSummary(
  summary: CachedGradeSummary | null,
): Promise<void> {
  await gradeSummaryItem.setValue(summary);
}
