import { browser } from 'wxt/browser';
import {
  AttendanceDefaultsFields,
  FeatureToggleList,
  useExtensionSettings,
} from '../../features/shared/useExtensionSettings';

export function PopupApp() {
  const { settings, toggleFeature, patchSettings } = useExtensionSettings();

  const openOptions = () => {
    if (typeof browser?.runtime?.openOptionsPage === 'function') {
      void browser.runtime.openOptionsPage();
    }
  };

  return (
    <main className="vh-shell">
      <header className="vh-header">
        <div>
          <h1 className="vh-title">VIT-AP VTOP Helper</h1>
          <p className="vh-subtitle">Local-only • No backend • v1.0</p>
        </div>
        <button type="button" className="vh-btn" onClick={openOptions}>
          Options
        </button>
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

      <footer className="vh-footer">
        <span>Data stored locally in chrome.storage.local</span>
      </footer>
    </main>
  );
}

export default PopupApp;
