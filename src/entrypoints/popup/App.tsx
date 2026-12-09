import { useEffect } from 'preact/hooks';
import { browser } from 'wxt/browser';
import {
  AttendanceDefaultsFields,
  ExtensionFooter,
  FeatureToggleList,
  getExtensionVersion,
  openVtopPortal,
  useExtensionSettings,
} from '../../features/shared/useExtensionSettings';

export function PopupApp() {
  const { settings, toggleFeature, patchSettings } = useExtensionSettings();
  const version = getExtensionVersion();

  useEffect(() => {
    document.documentElement.dataset.theme = settings.features.darkMode ? 'dark' : 'light';
  }, [settings.features.darkMode]);

  const openOptions = () => {
    if (typeof browser?.runtime?.openOptionsPage === 'function') {
      void browser.runtime.openOptionsPage();
    }
  };

  return (
    <main className="vh-shell vh-popup-shell">
      <header className="vh-header">
        <div className="vh-header-copy">
          <h1 className="vh-title">V+</h1>
          <p className="vh-subtitle">Local-only • Offline • v{version}</p>
        </div>
        <div className="vh-header-actions">
          <button
            type="button"
            className="vh-btn vh-btn-primary"
            onClick={openVtopPortal}
          >
            Open VTOP
          </button>
          <button type="button" className="vh-btn" onClick={openOptions}>
            Options
          </button>
        </div>
      </header>

      <section className="vh-card">
        <FeatureToggleList
          settings={settings}
          onToggle={toggleFeature}
          compact
        />
      </section>

      <section className="vh-card">
        <AttendanceDefaultsFields
          idPrefix="popup"
          settings={settings}
          onPatch={patchSettings}
          ninePointerLabel="9-Pointer Mode"
        />
      </section>

      <ExtensionFooter />
    </main>
  );
}

export default PopupApp;
