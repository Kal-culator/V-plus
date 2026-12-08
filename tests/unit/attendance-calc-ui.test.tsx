import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/preact';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import { getSettings } from '../../src/core/storage/client';
import {
  DEFAULT_SETTINGS,
  type ExtensionSettings,
} from '../../src/core/storage/schema';
import { AttendanceCalcPanel } from '../../src/features/attendance-calc';
import { parseAttendance } from '../../src/parsers/attendance';
import attendanceHtml from '../fixtures/attendance.html?raw';

function loadParsedAttendance() {
  const doc = new DOMParser().parseFromString(attendanceHtml, 'text/html');
  const res = parseAttendance(doc);
  if (!res.ok) {
    throw new Error('Expected attendance fixture to parse');
  }
  return res.data;
}

describe('Attendance Calculator Shadow DOM UI', () => {
  beforeEach(() => {
    fakeBrowser.reset();
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders Can Bunk / Need status per course and supports live + / - simulation', () => {
    const data = loadParsedAttendance();
    render(<AttendanceCalcPanel data={data} settings={DEFAULT_SETTINGS} />);

    // CSE1005: 3/3 @ 75% -> Can Bunk 1
    const seRow = screen.getByTestId('att-row-AP2026275000144');
    expect(within(seRow).getByText('Can Bunk 1')).toBeTruthy();

    // CSE2007: 2/4 @ 75% -> Need 4
    const dbRow = screen.getByTestId('att-row-AP2026275000387');
    expect(within(dbRow).getByText('Need 4')).toBeTruthy();
    expect(within(dbRow).getByText(/2\/4 \(50\.0%\)/)).toBeTruthy();

    // Simulate + (attend 1) -> 3/5 (60.0%), Need 3
    fireEvent.click(within(dbRow).getByRole('button', { name: /Attend \+/i }));
    expect(within(dbRow).getByText(/3\/5 \(60\.0%\)/)).toBeTruthy();
    expect(within(dbRow).getByText('Need 3')).toBeTruthy();

    // Simulate - (skip 1) -> 3/6 (50.0%), Need 6
    fireEvent.click(within(dbRow).getByRole('button', { name: /Skip -/i }));
    expect(within(dbRow).getByText(/3\/6 \(50\.0%\)/)).toBeTruthy();
    expect(within(dbRow).getByText('Need 6')).toBeTruthy();

    // Reset row restores 2/4
    fireEvent.click(within(dbRow).getByRole('button', { name: /Reset/i }));
    expect(within(dbRow).getByText(/2\/4 \(50\.0%\)/)).toBeTruthy();
    expect(within(dbRow).getByText('Need 4')).toBeTruthy();
  });

  it('switches target (75% -> 80% / custom) and toggles 9-pointer mode with persistence', async () => {
    const data = loadParsedAttendance();
    let currentSettings: ExtensionSettings = { ...DEFAULT_SETTINGS };

    const { rerender } = render(
      <AttendanceCalcPanel data={data} settings={currentSettings} />,
    );

    // STS2011 is 6/8 (75%) -> On Threshold at 75%
    const stsRow = screen.getByTestId('att-row-AP2026275000011');
    expect(within(stsRow).getByText(/On Threshold/i)).toBeTruthy();

    // Click 80% quick switch
    fireEvent.click(screen.getByRole('button', { name: '80%' }));
    await waitFor(async () => {
      const updated = await getSettings();
      expect(updated.attendanceTargetPercent).toBe(80);
    });

    currentSettings = await getSettings();
    rerender(<AttendanceCalcPanel data={data} settings={currentSettings} />);
    // At 80%, 6/8 needs 2 -> (6+2)/(8+2) = 8/10 = 80%
    expect(within(stsRow).getByText('Need 2')).toBeTruthy();

    // Toggle 9-pointer mode
    fireEvent.click(screen.getByLabelText(/9-Pointer/i));
    await waitFor(async () => {
      const updated = await getSettings();
      expect(updated.isNinePointer).toBe(true);
    });

    currentSettings = await getSettings();
    rerender(<AttendanceCalcPanel data={data} settings={currentSettings} />);
    expect(within(stsRow).getByText(/Exempt \(9-pointer\)/i)).toBeTruthy();
  });
});
