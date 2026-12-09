import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/preact';
import { ContentScriptContext } from 'wxt/utils/content-script-context';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import { getSettings } from '../../src/core/storage/client';
import {
  DEFAULT_SETTINGS,
  type ExtensionSettings,
} from '../../src/core/storage/schema';
import {
  AttendanceCalcPanel,
  mountAttendanceCalcUi,
} from '../../src/features/attendance-calc';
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

  it('locks target to 75% (no 80% preset or custom input), toggles 9-pointer mode, and uses obsidian design tokens', async () => {
    const data = loadParsedAttendance();
    let currentSettings: ExtensionSettings = { ...DEFAULT_SETTINGS, attendanceTargetPercent: 80 };

    const { rerender } = render(
      <AttendanceCalcPanel data={data} settings={currentSettings} />,
    );

    // 80% preset and Custom % input are removed; Target: 75% badge + 9-Pointer toggle remain
    expect(screen.queryByRole('button', { name: '80%' })).toBeNull();
    expect(screen.queryByRole('button', { name: '75%' })).toBeNull();
    expect(screen.queryByLabelText(/Custom Target Attendance %/i)).toBeNull();
    expect(screen.getByText('Target: 75%')).toBeTruthy();

    // Even if legacy setting had 80, panel locks calculation to 75% (STS2011 6/8 = 75% -> On Threshold)
    const stsRow = screen.getByTestId('att-row-AP2026275000011');
    expect(within(stsRow).getByText(/On Threshold/i)).toBeTruthy();

    // Toggle 9-pointer mode
    fireEvent.click(screen.getByLabelText(/9-Pointer/i));
    await waitFor(async () => {
      const updated = await getSettings();
      expect(updated.isNinePointer).toBe(true);
    });

    currentSettings = await getSettings();
    rerender(<AttendanceCalcPanel data={data} settings={currentSettings} />);
    // Shows ONE 9-pointer exempt pill in the toolbar rather than repeating Exempt on every row
    expect(screen.getAllByText(/9-Pointer — Exempt from 75%/i)).toHaveLength(1);
    expect(screen.queryAllByText(/Exempt \(9-pointer\)/i)).toHaveLength(0);
  });

  it('places target controls in a dedicated wrapping horizontal toolbar above course list with strict container width constraints', async () => {
    document.body.innerHTML = attendanceHtml;
    const ctx = new ContentScriptContext('test-attendance');
    const handle = await mountAttendanceCalcUi(ctx, document, DEFAULT_SETTINGS);
    expect(handle).not.toBeNull();

    const host = document.querySelector('vtop-helper-attendance-calc');
    const shadow = host?.shadowRoot;
    expect(shadow).not.toBeNull();

    const styleText = shadow?.querySelector('style')?.textContent ?? '';
    expect(styleText).toContain('width: 100% !important');
    expect(styleText).toContain('max-width: 100% !important');
    expect(styleText).toContain('box-sizing: border-box');
    expect(styleText).toContain('flex-wrap: wrap');
    expect(styleText).toContain('stroke-width: 7');
    expect(styleText).toContain('#22c55e');
    expect(styleText).toContain('#ef4444');
    expect(styleText).not.toContain('is-borderline');

    const root = shadow?.querySelector('.vh-att-root');
    const toolbar = shadow?.querySelector('.vh-att-toolbar');
    const list = shadow?.querySelector('.vh-att-list');
    expect(root).not.toBeNull();
    expect(toolbar).not.toBeNull();
    expect(list).not.toBeNull();
    expect(toolbar?.parentElement).toBe(root);
    expect(toolbar?.nextElementSibling).toBe(list);

    handle?.unmount();
    ctx.notifyInvalidated();
    document.body.innerHTML = '';
  });

  it('places a large dynamic right-side circular ring with binary green (>=75%) / red (<75%), keeps Reset always visible, and locks Lab=2 / Theory=1', () => {
    const data = loadParsedAttendance();
    render(<AttendanceCalcPanel data={data} settings={DEFAULT_SETTINGS} />);

    // Manual 1x / 2x toggle buttons must be removed.
    expect(screen.queryByRole('button', { name: /^[12]x$/i })).toBeNull();
    expect(screen.queryByTitle(/Toggle 1x\/2x/i)).toBeNull();

    // Every row renders Reset button ALWAYS (disabled when unmodified, enabled when modified)
    const thresholdRow = screen.getByTestId('att-row-AP2026275000011'); // STS2011: 6/8 = 75.0%
    const initialReset = within(thresholdRow).getByRole('button', { name: /Reset/i }) as HTMLButtonElement;
    expect(initialReset.disabled).toBe(true);

    // Circular ring sits on the RIGHT side inside .vh-att-right after .vh-att-actions
    const rightGroup = thresholdRow.querySelector('.vh-att-right');
    expect(rightGroup).not.toBeNull();
    expect(thresholdRow.lastElementChild).toBe(rightGroup);
    expect(rightGroup?.lastElementChild?.classList.contains('vh-att-ring')).toBe(true);

    // Exact 75.0% is binary GREEN (is-safe, NO yellow/amber is-borderline state!) and flips directly to RED (<75%)
    const ringCircle = thresholdRow.querySelector('svg circle.vh-ring-progress') as SVGCircleElement;
    expect(ringCircle.classList.contains('is-safe')).toBe(true);
    expect(ringCircle.classList.contains('is-borderline')).toBe(false);
    const thresholdBadge = within(thresholdRow).getByText(/On Threshold/i);
    expect(thresholdBadge.classList.contains('is-safe') || thresholdBadge.classList.contains('status-safe')).toBe(true);
    const offsetAt75 = parseFloat(ringCircle.style.strokeDashoffset || '0');

    // Click Skip - (Theory: -1 class -> 6/9 = 66.7% < 75%) -> RED (is-shortage)
    fireEvent.click(within(thresholdRow).getByRole('button', { name: /Skip -/i }));
    const updatedCircle = thresholdRow.querySelector('svg circle.vh-ring-progress') as SVGCircleElement;
    expect(updatedCircle.classList.contains('is-shortage')).toBe(true);
    const offsetAt66 = parseFloat(updatedCircle.style.strokeDashoffset || '0');
    expect(offsetAt66).toBeGreaterThan(offsetAt75);
    expect(initialReset.disabled).toBe(false);

    // Clicking Reset restores 75% GREEN (is-safe) and disables Reset again
    fireEvent.click(initialReset);
    expect(
      (thresholdRow.querySelector('svg circle.vh-ring-progress') as SVGCircleElement).classList.contains('is-safe'),
    ).toBe(true);
    expect(initialReset.disabled).toBe(true);

    // Even in 9-Pointer mode, attendance < 75% forces red ring stroke (is-shortage)
    const { rerender } = render(
      <AttendanceCalcPanel
        data={data}
        settings={{ ...DEFAULT_SETTINGS, isNinePointer: true }}
      />,
    );
    const shortageRow = screen.getAllByTestId('att-row-AP2026275000387')[1]!;
    expect(shortageRow.querySelector('svg circle.vh-ring-progress.is-shortage')).not.toBeNull();

    // Lab course MAT1010 (L3+L4, 2/2) increments/decrements by +2 / -2 per click
    const labRow = screen.getAllByTestId('att-row-AP2026275001461')[0]!;
    expect(within(labRow).getByText('LAB')).toBeTruthy();
    fireEvent.click(within(labRow).getByRole('button', { name: /Skip -/i }));
    expect(within(labRow).getByText(/2\/4 \(50\.0%\)/)).toBeTruthy();
    fireEvent.click(within(labRow).getByRole('button', { name: /Attend \+/i }));
    expect(within(labRow).getByText(/4\/6 \(66\.7%\)/)).toBeTruthy();
    rerender(<AttendanceCalcPanel data={data} settings={DEFAULT_SETTINGS} />);
  });

  it('prevents duplicate mounts when mountAttendanceCalcUi is invoked concurrently or repeatedly', async () => {
    const parsedDoc = new DOMParser().parseFromString(attendanceHtml, 'text/html');
    document.body.innerHTML = parsedDoc.body.innerHTML;

    const ctx = new ContentScriptContext('test-attendance-dedupe');
    const handles = await Promise.all([
      mountAttendanceCalcUi(ctx, document, DEFAULT_SETTINGS),
      mountAttendanceCalcUi(ctx, document, DEFAULT_SETTINGS),
    ]);

    expect(document.querySelectorAll('vtop-helper-attendance-calc')).toHaveLength(1);
    const fresh = await mountAttendanceCalcUi(ctx, document, DEFAULT_SETTINGS);
    expect(document.querySelectorAll('vtop-helper-attendance-calc')).toHaveLength(1);
    expect(fresh?.isConnected()).toBe(true);

    for (const h of handles) {
      h?.unmount();
    }
    fresh?.unmount();
    ctx.notifyInvalidated();
    document.body.innerHTML = '';
  });
});
