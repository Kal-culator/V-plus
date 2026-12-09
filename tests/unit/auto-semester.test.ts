import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ContentScriptContext } from 'wxt/utils/content-script-context';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import {
  getActiveLiveTimetable,
  getCachedTimetable,
  getCachedTimetableForSemester,
  getCachedTimetableMap,
} from '../../src/core/storage/client';
import { DEFAULT_SETTINGS, type CachedTimetable } from '../../src/core/storage/schema';
import { autoSelectActiveSemester } from '../../src/features/remember-semester';
import { cacheParsedTimetable, mountTimetableUi } from '../../src/features/timetable';
import { parseTimetable } from '../../src/parsers/timetable';
import attendanceHtml from '../fixtures/attendance.html?raw';
import timetableHtml from '../fixtures/timetable.html?raw';

const COURSE_PAGE_HTML = `
  <div id="core-container">
    <div id="b5-pagewrapper">
      <div class="box box-info">
        <div class="box-header with-border">
          <h3 class="box-title">Course Page</h3>
        </div>
        <div class="box-body">
          <form id="studentCoursePage" action="/vtop/academics/common/StudentCoursePage" method="post">
            <select class="form-select" id="semesterSubId" name="semesterSubId">
              <option value="">-- Choose Semester --</option>
              <option value="AP2026275">Winter Semester 2026-27 - AMR</option>
              <option value="AP2026272">Fall Semester 2026-27 - AMR</option>
              <option value="AP2025265">Winter Semester 2025-26 - AMR</option>
            </select>
          </form>
        </div>
      </div>
    </div>
  </div>
`;

describe('Active semester auto-selection on Attendance and Course Page', () => {
  beforeEach(async () => {
    fakeBrowser.reset();
    window.localStorage.clear();
    document.head.innerHTML = '';
    document.body.innerHTML = '';
    await autoSelectActiveSemester(document);
  });

  it('caches activeSemesterId along with semesterLabel when viewing Timetable', async () => {
    const parsedDoc = new DOMParser().parseFromString(timetableHtml, 'text/html');
    document.body.innerHTML = parsedDoc.body.innerHTML;

    const ctx = new ContentScriptContext('test-tt-active-sem');
    const handle = await mountTimetableUi(ctx, document, DEFAULT_SETTINGS);

    const cached = await getCachedTimetable();
    expect(cached?.semesterLabel).toBe('Winter Semester 2026-27');
    expect(cached?.activeSemesterId).toBe('AP2026275');

    handle?.unmount();
    ctx.notifyInvalidated();
  });

  it('auto-selects active semester on Attendance (even from non-active default or normalized label) and dispatches change', async () => {
    const ttDoc = new DOMParser().parseFromString(timetableHtml, 'text/html');
    const parsedTt = parseTimetable(ttDoc);
    expect(parsedTt.ok).toBe(true);
    if (!parsedTt.ok) return;

    // Cache Fall Semester 2026-27 WITHOUT activeSemesterId -> tests normalized label match ("Fall Semester 2026-27" -> "Fall Semester 2026-27 - AMR")
    await cacheParsedTimetable({
      ...parsedTt.data,
      semesterLabel: 'Fall Semester 2026-27',
    });

    document.body.innerHTML = attendanceHtml;
    const select = document.querySelector('#semesterSubId') as HTMLSelectElement;
    // Simulate VTOP having preselected a non-active semester instead of placeholder
    select.value = 'AP2026275';

    const changeSpy = vi.fn();
    select.addEventListener('change', changeSpy);

    const res = await autoSelectActiveSemester(document);
    expect(res.selected).toBe(true);
    expect(select.value).toBe('AP2026272');
    expect(changeSpy).toHaveBeenCalledTimes(1);
  });

  it('auto-selects active semester on Course Page and falls back to latest semester when cache is empty', async () => {
    document.body.innerHTML = COURSE_PAGE_HTML;
    const select = document.querySelector('#semesterSubId') as HTMLSelectElement;
    const changeSpy = vi.fn();
    select.addEventListener('change', changeSpy);

    const res = await autoSelectActiveSemester(document);
    expect(res.selected).toBe(true);
    expect(select.value).toBe('AP2026275');
    expect(changeSpy).toHaveBeenCalledTimes(1);
  });

  it('respects manual user selection per page visit across AJAX form refreshes, and resets when returning after visiting another page', async () => {
    const cached: CachedTimetable = {
      semesterLabel: 'Winter Semester 2026-27',
      activeSemesterId: 'AP2026275',
      updatedAt: Date.now(),
      slots: [],
    };

    document.body.innerHTML = COURSE_PAGE_HTML;
    const select1 = document.querySelector('#semesterSubId') as HTMLSelectElement;

    const first = await autoSelectActiveSemester(document, { cachedTimetable: cached });
    expect(first.selected).toBe(true);
    expect(select1.value).toBe('AP2026275');

    // User manually picks Fall Semester 2026-27
    select1.value = 'AP2026272';
    select1.dispatchEvent(new Event('change', { bubbles: true }));

    // Simulate VTOP AJAX refreshing the Course Page container while user remains on Course Page
    document.body.innerHTML = COURSE_PAGE_HTML.replace(
      '<option value="AP2026272">',
      '<option value="AP2026272" selected="selected">',
    );
    const select2 = document.querySelector('#semesterSubId') as HTMLSelectElement;
    select2.value = 'AP2026272';

    const repeat = await autoSelectActiveSemester(document, { cachedTimetable: cached });
    expect(repeat.selected).toBe(false);
    expect(select2.value).toBe('AP2026272');

    // Navigate away to Marks page
    document.body.innerHTML = '<form id="studentMarkView"></form>';
    await autoSelectActiveSemester(document, { cachedTimetable: cached });

    // Re-open Course Page -> new visit auto-selects active semester again
    document.body.innerHTML = COURSE_PAGE_HTML;
    const select3 = document.querySelector('#semesterSubId') as HTMLSelectElement;
    const secondVisit = await autoSelectActiveSemester(document, { cachedTimetable: cached });
    expect(secondVisit.selected).toBe(true);
    expect(select3.value).toBe('AP2026275');
  });

  it('stores timetables keyed by semester so viewing past/future semesters never overwrites active NOW/NEXT class cache', async () => {
    const ttDoc = new DOMParser().parseFromString(timetableHtml, 'text/html');
    const parsedTt = parseTimetable(ttDoc);
    expect(parsedTt.ok).toBe(true);
    if (!parsedTt.ok) return;

    const fallDecNow = new Date(2026, 11, 9, 10, 0, 0);

    // 1. User opens current live semester (Fall Semester 2026-27) in December 2026
    await cacheParsedTimetable(
      { ...parsedTt.data, semesterLabel: 'Fall Semester 2026-27' },
      'AP2026272',
      { now: fallDecNow },
    );
    expect((await getActiveLiveTimetable())?.semesterLabel).toBe('Fall Semester 2026-27');

    // 2. Browsing future (Winter 2026-27) or past (Fall 2025-26) semester stores by key WITHOUT wiping live NOW/NEXT schedule
    await cacheParsedTimetable(
      { ...parsedTt.data, semesterLabel: 'Winter Semester 2026-27', slots: [parsedTt.data.slots[0]!] },
      'AP2026275',
      { now: fallDecNow },
    );
    await cacheParsedTimetable(
      { ...parsedTt.data, semesterLabel: 'Fall Semester 2025-26', slots: [] },
      'AP2025262',
      { now: fallDecNow },
    );

    const live = await getActiveLiveTimetable();
    expect(live?.semesterLabel).toBe('Fall Semester 2026-27');
    expect(live?.activeSemesterId).toBe('AP2026272');
    expect((await getCachedTimetable())?.semesterLabel).toBe('Fall Semester 2026-27');

    const map = await getCachedTimetableMap();
    expect(Object.keys(map).length).toBe(3);
    expect((await getCachedTimetableForSemester('AP2026275'))?.semesterLabel).toBe(
      'Winter Semester 2026-27',
    );
    expect((await getCachedTimetableForSemester('Fall Semester 2025-26'))?.activeSemesterId).toBe(
      'AP2025262',
    );

    // 3. When the calendar enters Winter term (Feb 2027), viewing Winter Semester 2026-27 promotes it cleanly
    const winterFebNow = new Date(2027, 1, 10, 10, 0, 0);
    await cacheParsedTimetable(
      { ...parsedTt.data, semesterLabel: 'Winter Semester 2026-27' },
      'AP2026275',
      { now: winterFebNow },
    );
    expect((await getActiveLiveTimetable())?.semesterLabel).toBe('Winter Semester 2026-27');
    expect((await getActiveLiveTimetable())?.activeSemesterId).toBe('AP2026275');

    // 4. Respects rememberSemester enabled: false flag
    document.body.innerHTML = COURSE_PAGE_HTML;
    const disabledRes = await autoSelectActiveSemester(document, {
      cachedTimetable: await getActiveLiveTimetable(),
      enabled: false,
    });
    expect(disabledRes.selected).toBe(false);
  });

  it('getActiveLiveTimetable never returns null when cached entries exist across overlapping terms or legacy key only', async () => {
    const ttDoc = new DOMParser().parseFromString(timetableHtml, 'text/html');
    const parsedTt = parseTimetable(ttDoc);
    expect(parsedTt.ok).toBe(true);
    if (!parsedTt.ok) return;

    const fallDecNow = new Date(2026, 11, 9, 10, 0, 0);

    // 1. Only local:vtop_timetables_by_sem_v1 exists (e.g. upgraded install before visiting Timetable, legacy key missing)
    //    Prefers calendar-active term when available.
    await fakeBrowser.storage.local.set({
      vtop_timetable_v1: null,
      vtop_timetables_by_sem_v1: {
        'id:AP2026275': {
          ...parsedTt.data,
          semesterLabel: 'Winter Semester 2026-27',
          activeSemesterId: 'AP2026275',
          updatedAt: 2000,
        },
        'id:AP2026272': {
          ...parsedTt.data,
          semesterLabel: 'Fall Semester 2026-27',
          activeSemesterId: 'AP2026272',
          updatedAt: 1500,
        },
      },
    });
    const activePick = await getActiveLiveTimetable(fallDecNow);
    expect(activePick?.activeSemesterId).toBe('AP2026272');
    expect(activePick?.semesterLabel).toBe('Fall Semester 2026-27');

    // 2. When NO cached semester in timetables_by_sem_v1 matches current calendar date (e.g. overlapping/past terms),
    //    fall back to the most recently updated entry instead of returning null.
    await fakeBrowser.storage.local.set({
      vtop_timetable_v1: null,
      vtop_timetables_by_sem_v1: {
        'id:AP2025262': {
          ...parsedTt.data,
          semesterLabel: 'Fall Semester 2025-26',
          activeSemesterId: 'AP2025262',
          updatedAt: 1000,
        },
        'id:AP2026275': {
          ...parsedTt.data,
          semesterLabel: 'Winter Semester 2026-27',
          activeSemesterId: 'AP2026275',
          updatedAt: 3000,
        },
      },
    });
    const recentFallback = await getActiveLiveTimetable(fallDecNow);
    expect(recentFallback?.activeSemesterId).toBe('AP2026275');
    expect(recentFallback?.updatedAt).toBe(3000);

    // 3. When timetables_by_sem_v1 is empty and ONLY legacy local:vtop_timetable_v1 exists, return legacy cleanly.
    await fakeBrowser.storage.local.set({
      vtop_timetables_by_sem_v1: {},
      vtop_timetable_v1: {
        ...parsedTt.data,
        semesterLabel: 'Legacy Semester',
        activeSemesterId: 'AP_LEGACY',
        updatedAt: 500,
      },
    });
    const legacyFallback = await getActiveLiveTimetable(fallDecNow);
    expect(legacyFallback?.activeSemesterId).toBe('AP_LEGACY');
    expect(legacyFallback?.semesterLabel).toBe('Legacy Semester');
  });
});
