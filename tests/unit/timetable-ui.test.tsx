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

  it('renders color-coded Theory vs Lab slots, highlights active day/class, and caches timetable', async () => {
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

    render(
      <TimetableGrid
        doc={doc}
        data={parsed.data}
        settings={DEFAULT_SETTINGS}
        now={tuesdayMorning}
      />,
    );

    expect(screen.getByText(/Winter Semester 2026-27/)).toBeTruthy();
    expect(screen.getByText('Today')).toBeTruthy();

    // Active class A1 STS2011 is marked Live Now
    expect(screen.getByText('Live Now')).toBeTruthy();

    // Theory vs Lab badges and venue/time details are visible
    expect(screen.getAllByText('THEORY').length).toBeGreaterThan(0);
    expect(screen.getAllByText('LAB').length).toBeGreaterThan(0);
    expect(screen.getByText(/09:50 – 10:40/)).toBeTruthy();
    expect(screen.getAllByText(/121-CB/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Software Engineering/).length).toBeGreaterThan(0);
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
});
