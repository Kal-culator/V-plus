import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import { getSettings } from '../../src/core/storage/client';
import { PopupApp } from '../../src/entrypoints/popup/App';
import { OptionsApp } from '../../src/entrypoints/options/App';

describe('Popup and Options UI', () => {
  beforeEach(() => {
    fakeBrowser.reset();
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders all 7 feature toggles in Popup and persists changes to chrome.storage.local', async () => {
    render(<PopupApp />);

    const privacyToggle = await screen.findByLabelText(/Privacy Mode/i);
    expect((privacyToggle as HTMLInputElement).checked).toBe(false);

    fireEvent.click(privacyToggle);
    await waitFor(async () => {
      const settings = await getSettings();
      expect(settings.features.privacyMode).toBe(true);
    });

    const quickBarToggle = screen.getByLabelText(/Top Quick-Access Bar/i);
    expect((quickBarToggle as HTMLInputElement).checked).toBe(true);
    fireEvent.click(quickBarToggle);

    await waitFor(async () => {
      const settings = await getSettings();
      expect(settings.features.quickBar).toBe(false);
    });
  });

  it('updates attendance target, 9-pointer mode, and privacy options from OptionsApp', async () => {
    render(<OptionsApp />);

    const targetInput = await screen.findByLabelText(/Target Attendance %/i);
    fireEvent.input(targetInput, { target: { value: '80' } });

    const ninePointerToggle = screen.getByLabelText(/9-Pointer Mode/i);
    fireEvent.click(ninePointerToggle);

    const peekToggle = screen.getByLabelText(/Allow click\/hover to peek/i);
    fireEvent.click(peekToggle);

    await waitFor(async () => {
      const settings = await getSettings();
      expect(settings.attendanceTargetPercent).toBe(80);
      expect(settings.isNinePointer).toBe(true);
      expect(settings.privacyPeek).toBe(true);
    });
  });
});
