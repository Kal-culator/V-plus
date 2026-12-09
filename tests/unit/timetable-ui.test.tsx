import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { ContentScriptContext } from 'wxt/utils/content-script-context';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import { getCachedTimetable, getSettings } from '../../src/core/storage/client';
import {
  DEFAULT_SETTINGS,
  type ExtensionSettings,
} from '../../src/core/storage/schema';
import {
  TimetableGrid,
  cacheParsedTimetable,
  mountTimetableUi,
  setNativeTimetableVisibility,
} from '../../src/features/timetable';
import { parseTimetable } from '../../src/parsers/timetable';
import timetableHtml from '../fixtures/timetable.html?raw';

function makeTimetableDoc(): Document {
  return new DOMParser().parseFromString(timetableHtml, 'text/html');
}

describe('Redesigned Timetable Shadow DOM UI', () => {
  beforeEach(() => {
    fakeBrowser.reset();
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders proportional time-blocked weekly calendar with merged labs, TUE-SAT headers, 08:00-19:00 axis, per-course colors, and live time indicator', async () => {
    const doc = makeTimetableDoc();
    const parsed = parseTimetable(doc);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;

    await cacheParsedTimetable(parsed.data);
    const cached = await getCachedTimetable();
    expect(cached?.semesterLabel).toBe('Winter Semester 2026-27');
    expect(cached?.slots.length).toBe(parsed.data.slots.length);

    // Tuesday 09:15 local time -> TUE is today, A1 (09:00-09:50) is Live Now!
    const tuesdayMorning = new Date(2026, 11, 8, 9, 15, 0); // Dec 8, 2026 is Tuesday

    const { container } = render(
      <TimetableGrid
        doc={doc}
        data={parsed.data}
        settings={DEFAULT_SETTINGS}
        now={tuesdayMorning}
      />,
    );

    expect(screen.getByText(/Winter Semester 2026-27/)).toBeTruthy();
    expect(screen.getByText('Today')).toBeTruthy();

    // TUE - SAT day columns present on VIT-AP schedule
    for (const dayCode of ['TUE', 'WED', 'THU', 'FRI', 'SAT']) {
      expect(container.querySelector(`[data-day-col="${dayCode}"]`)).not.toBeNull();
    }

    // Left time axis spans 08:00 - 19:00
    for (const hourLabel of ['08:00', '09:00', '12:00', '15:00', '19:00']) {
      expect(screen.getByText(hourLabel)).toBeTruthy();
    }

    // Live current-time indicator pill & line during weekday class hours
    const nowPill = screen.getByTestId('tt-now-pill');
    expect(nowPill.textContent).toBe('09:15');
    expect(screen.getByTestId('tt-now-line')).toBeTruthy();

    // Compact Up Next / Today status pill in toolbar
    expect(screen.getByTestId('tt-status-pill').textContent).toMatch(/Live: STS2011|Up Next/i);

    // Merged 2-slot lab appears as ONE continuous block (09:50 - 11:30, 121-CB • L3+L4)
    expect(screen.getByText(/09:50 – 11:30/)).toBeTruthy();
    expect(screen.getByText(/121-CB • L3\+L4/)).toBeTruthy();

    // Proportional sizing: 100-min Lab block height is 2x 50-min Theory block height
    const theoryBlock = container.querySelector('[data-slot-id="TUE-A1-09:00"]') as HTMLElement;
    const labBlock = container.querySelector('[data-slot-id="TUE-L3+L4-09:50"]') as HTMLElement;
    expect(theoryBlock).not.toBeNull();
    expect(labBlock).not.toBeNull();
    const theoryHeight = parseFloat(theoryBlock.style.height);
    const labHeight = parseFloat(labBlock.style.height);
    expect(theoryHeight).toBeGreaterThan(0);
    expect(labHeight).toBe(theoryHeight * 2);

    // Distinct per-course color accents (STS2011 vs MAT1010 vs CSE1005)
    const seBlock = container.querySelector('[data-slot-id="TUE-A2-15:00"]') as HTMLElement;
    expect(theoryBlock.style.borderLeftColor).not.toBe('');
    expect(theoryBlock.style.borderLeftColor).not.toBe(labBlock.style.borderLeftColor);
    expect(theoryBlock.style.borderLeftColor).not.toBe(seBlock.style.borderLeftColor);

    // Blocks stay ultra-clean (no faculty clutter inside block; faculty lives in detail popover)
    expect(theoryBlock.textContent).not.toContain('FACULTY_STS');
    expect(screen.getAllByText('THEORY').length).toBeGreaterThan(0);
    expect(screen.getAllByText('LAB').length).toBeGreaterThan(0);
  });

  it('filters visible blocks via All / Theory / Lab pills and opens click-to-inspect detail popover', async () => {
    const doc = makeTimetableDoc();
    const parsed = parseTimetable(doc);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;

    const { container } = render(
      <TimetableGrid
        doc={doc}
        data={parsed.data}
        settings={DEFAULT_SETTINGS}
        now={new Date(2026, 11, 8, 9, 15, 0)}
      />,
    );

    // Filter pills: All (default), Theory, Lab
    const allBtn = screen.getByRole('button', { name: 'All' });
    const theoryBtn = screen.getByRole('button', { name: 'Theory' });
    const labBtn = screen.getByRole('button', { name: 'Lab' });
    expect(allBtn.getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(labBtn);
    expect(labBtn.getAttribute('aria-pressed')).toBe('true');
    expect(container.querySelectorAll('.vh-tt-block')).toHaveLength(1);
    expect(screen.getByText(/121-CB • L3\+L4/)).toBeTruthy();

    fireEvent.click(theoryBtn);
    expect(theoryBtn.getAttribute('aria-pressed')).toBe('true');
    expect(container.querySelectorAll('.vh-tt-block')).toHaveLength(6);
    expect(screen.queryByText(/121-CB • L3\+L4/)).toBeNull();

    fireEvent.click(allBtn);
    expect(container.querySelectorAll('.vh-tt-block')).toHaveLength(7);

    // Click-to-inspect popover opens with full course title, code, slot, time, venue, faculty, and type
    const labBlock = container.querySelector('[data-slot-id="TUE-L3+L4-09:50"]') as HTMLElement;
    fireEvent.click(labBlock);

    const dialog = screen.getByRole('dialog');
    expect(dialog.textContent).toContain('Probability and Statistics');
    expect(dialog.textContent).toContain('MAT1010');
    expect(dialog.textContent).toContain('L3+L4');
    expect(dialog.textContent).toContain('09:50 – 11:30');
    expect(dialog.textContent).toContain('121-CB');
    expect(dialog.textContent).toContain('FACULTY_MAT_LAB');
    expect(dialog.textContent).toContain('LAB');

    // Escape closes popover
    doc.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    // Re-open and close via close button
    fireEvent.click(labBlock);
    expect(screen.getByRole('dialog')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Close/i }));
    expect(screen.queryByRole('dialog')).toBeNull();

    // Re-open and close via backdrop click
    fireEvent.click(labBlock);
    const backdrop = screen.getByRole('dialog').parentElement!;
    fireEvent.click(backdrop);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('toggles original native #ttview table visibility and persists showNativeTimetable', async () => {
    const doc = makeTimetableDoc();
    const parsed = parseTimetable(doc);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;

    const nativeEl = doc.querySelector('#ttview') as HTMLElement;
    expect(nativeEl).not.toBeNull();

    setNativeTimetableVisibility(doc, false);
    expect(nativeEl.style.display).toBe('none');

    let currentSettings: ExtensionSettings = { ...DEFAULT_SETTINGS };
    const { rerender } = render(
      <TimetableGrid
        doc={doc}
        data={parsed.data}
        settings={currentSettings}
        now={new Date(2026, 11, 8, 9, 15, 0)}
      />,
    );

    const toggleBtn = screen.getByRole('button', { name: /Show Original Table/i });
    fireEvent.click(toggleBtn);

    await waitFor(async () => {
      const updated = await getSettings();
      expect(updated.showNativeTimetable).toBe(true);
    });

    currentSettings = await getSettings();
    setNativeTimetableVisibility(doc, currentSettings.showNativeTimetable);
    expect(nativeEl.style.display).toBe('');

    rerender(
      <TimetableGrid
        doc={doc}
        data={parsed.data}
        settings={currentSettings}
        now={new Date(2026, 11, 8, 9, 15, 0)}
      />,
    );
    expect(screen.getByRole('button', { name: /Hide Original Table/i })).toBeTruthy();
  });

  it('prevents duplicate Weekly Schedule stacks when mountTimetableUi is called concurrently or repeatedly', async () => {
    const parsedDoc = makeTimetableDoc();
    document.body.innerHTML = parsedDoc.body.innerHTML;

    const ctx = new ContentScriptContext('test-timetable-dedupe');
    const handles = await Promise.all([
      mountTimetableUi(ctx, document, DEFAULT_SETTINGS),
      mountTimetableUi(ctx, document, DEFAULT_SETTINGS),
      mountTimetableUi(ctx, document, DEFAULT_SETTINGS),
    ]);

    expect(document.querySelectorAll('vtop-helper-timetable')).toHaveLength(1);

    const freshHandle = await mountTimetableUi(ctx, document, DEFAULT_SETTINGS);
    expect(document.querySelectorAll('vtop-helper-timetable')).toHaveLength(1);
    expect(freshHandle?.isConnected()).toBe(true);

    for (const h of handles) {
      h?.unmount();
    }
    freshHandle?.unmount();
    expect(document.querySelectorAll('vtop-helper-timetable')).toHaveLength(0);
    ctx.notifyInvalidated();
    document.body.innerHTML = '';
  });

  it('switches cleanly between dark and light themes via settings.features.darkMode', () => {
    const doc = makeTimetableDoc();
    const parsed = parseTimetable(doc);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;

    const lightSettings: ExtensionSettings = {
      ...DEFAULT_SETTINGS,
      features: {
        ...DEFAULT_SETTINGS.features,
        darkMode: false,
      },
    };

    const { container, rerender } = render(
      <TimetableGrid
        doc={doc}
        data={parsed.data}
        settings={lightSettings}
        now={new Date(2026, 11, 8, 9, 15, 0)}
      />,
    );

    const root = container.querySelector('.vh-tt-root') as HTMLElement;
    expect(root).not.toBeNull();
    expect(root.dataset.theme).toBe('light');

    const lightBlock = container.querySelector('[data-slot-id="TUE-A1-09:00"]') as HTMLElement;
    expect(lightBlock.style.backgroundColor).not.toBe('');

    rerender(
      <TimetableGrid
        doc={doc}
        data={parsed.data}
        settings={DEFAULT_SETTINGS}
        now={new Date(2026, 11, 8, 9, 15, 0)}
      />,
    );
    expect(root.dataset.theme).toBe('dark');
  });
});
