import { render } from 'preact';
import type { ContentScriptContext } from 'wxt/utils/content-script-context';
import {
  createShadowRootUi,
  type ShadowRootContentScriptUi,
} from 'wxt/utils/content-script-ui/shadow-root';
import { setCachedTimetable, updateSettings } from '../../core/storage/client';
import type {
  CourseKind,
  ExtensionSettings,
  TimetableDay,
  TimetableSlot,
} from '../../core/storage/schema';
import type { ParsedTimetableData } from '../../parsers/timetable';
import { parseTimetable } from '../../parsers/timetable';
import {
  createDocumentMountState,
  mountDocumentSingleton,
} from '../shared/mountSingleton';

const TIMETABLE_SHADOW_CSS = `
  :host {
    display: block !important;
    width: 100% !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
    clear: both !important;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  .vh-tt-root {
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    overflow-x: hidden;
    margin: 14px 0 18px;
    padding: 16px;
    border-radius: 12px;
    border: 1px solid var(--vh-border, #334155);
    background: var(--vh-surface, #1e293b);
    color: var(--vh-text, #f1f5f9);
    box-shadow: 0 6px 20px rgba(2, 6, 23, 0.14);
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 12px;
  }

  .vh-tt-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 12px;
  }

  .vh-tt-title {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.01em;
  }

  .vh-tt-meta {
    margin: 3px 0 0;
    color: var(--vh-text-muted, #94a3b8);
    font-size: 12px;
  }

  .vh-tt-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .vh-tt-legend {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    color: var(--vh-text-muted, #94a3b8);
  }

  .vh-tt-btn {
    border: 1px solid var(--vh-border, #334155);
    background: var(--vh-surface-alt, #273549);
    color: var(--vh-text, #f1f5f9);
    border-radius: 8px;
    padding: 6px 11px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: border-color 150ms ease, background-color 150ms ease;
  }

  .vh-tt-btn:hover {
    border-color: var(--vh-accent, #38bdf8);
    background: rgba(56, 189, 248, 0.12);
  }

  .vh-tt-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
    gap: 12px;
  }

  .vh-tt-day {
    min-width: 0;
    border: 1px solid var(--vh-border, #334155);
    border-radius: 11px;
    background: var(--vh-bg, #0f172a);
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .vh-tt-day.is-today {
    border-color: var(--vh-accent, #38bdf8);
    box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.28);
  }

  .vh-tt-day-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-weight: 700;
    font-size: 13px;
    padding-bottom: 6px;
    border-bottom: 1px solid var(--vh-border, #334155);
  }

  .vh-tt-pill {
    font-size: 10px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 999px;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .vh-tt-pill-today {
    background: rgba(56, 189, 248, 0.2);
    color: var(--vh-accent, #38bdf8);
  }

  .vh-tt-pill-live {
    background: rgba(74, 222, 128, 0.2);
    color: var(--vh-success, #4ade80);
  }

  .vh-tt-pill-next {
    background: rgba(251, 191, 36, 0.2);
    color: var(--vh-warning, #fbbf24);
  }

  .vh-tt-card {
    border-radius: 10px;
    padding: 9px 11px;
    border: 1px solid var(--vh-border, #334155);
    border-left-width: 4px;
    background: var(--vh-surface, #1e293b);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .vh-tt-card.kind-THEORY {
    border-left-color: #38bdf8;
  }

  .vh-tt-card.kind-LAB {
    border-left-color: #34d399;
    background: rgba(16, 185, 129, 0.08);
  }

  .vh-tt-card.kind-PROJECT,
  .vh-tt-card.kind-OTHER {
    border-left-color: #fbbf24;
  }

  .vh-tt-card.is-live {
    border-color: var(--vh-success, #4ade80);
    box-shadow: 0 0 0 1px rgba(74, 222, 128, 0.25);
  }

  .vh-tt-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }

  .vh-tt-code {
    font-weight: 700;
    font-size: 12px;
  }

  .vh-tt-kind-THEORY {
    background: rgba(56, 189, 248, 0.18);
    color: #38bdf8;
  }

  .vh-tt-kind-LAB {
    background: rgba(16, 185, 129, 0.18);
    color: #34d399;
  }

  .vh-tt-kind-PROJECT,
  .vh-tt-kind-OTHER {
    background: rgba(251, 191, 36, 0.18);
    color: #fbbf24;
  }

  .vh-tt-course-title {
    font-weight: 600;
    line-height: 1.35;
  }

  .vh-tt-details {
    color: var(--vh-text-muted, #94a3b8);
    font-size: 11px;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .vh-tt-empty {
    color: var(--vh-text-muted, #94a3b8);
    font-size: 11px;
    padding: 6px 0;
  }
`;

const DAY_ORDER: readonly TimetableDay[] = [
  'MON',
  'TUE',
  'WED',
  'THU',
  'FRI',
  'SAT',
  'SUN',
];

const JS_DAY_TO_TIMETABLE: readonly TimetableDay[] = [
  'SUN',
  'MON',
  'TUE',
  'WED',
  'THU',
  'FRI',
  'SAT',
];

const DAY_LABELS: Record<TimetableDay, string> = {
  MON: 'Monday',
  TUE: 'Tuesday',
  WED: 'Wednesday',
  THU: 'Thursday',
  FRI: 'Friday',
  SAT: 'Saturday',
  SUN: 'Sunday',
};

function toMinutes(hhmm: string): number {
  const [hStr, mStr] = hhmm.split(':');
  return Number(hStr ?? '0') * 60 + Number(mStr ?? '0');
}

function kindBadgeLabel(kind: CourseKind): string {
  return kind;
}

/** Persist parsed timetable slots and registered course summaries locally. */
export async function cacheParsedTimetable(
  data: ParsedTimetableData,
): Promise<void> {
  await setCachedTimetable({
    semesterLabel: data.semesterLabel,
    updatedAt: Date.now(),
    slots: data.slots,
    courses: data.courses,
  });
}

/** Show or hide VTOP's native #ttview schedule table without mutating DOM structure. */
export function setNativeTimetableVisibility(doc: Document, show: boolean): void {
  const nativeView = doc.querySelector('#ttview');
  if (nativeView instanceof HTMLElement) {
    nativeView.style.display = show ? '' : 'none';
  }
}

export interface TimetableGridProps {
  doc: Document;
  data: ParsedTimetableData;
  settings: ExtensionSettings;
  now?: Date;
}

/** Color-coded weekly timetable rendered inside Shadow DOM with Theory/Lab distinction and active class highlight. */
export function TimetableGrid({
  doc,
  data,
  settings,
  now = new Date(),
}: TimetableGridProps) {
  const todayKey = JS_DAY_TO_TIMETABLE[now.getDay()] ?? 'MON';
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const slotsByDay = new Map<TimetableDay, TimetableSlot[]>();
  for (const slot of data.slots) {
    const list = slotsByDay.get(slot.day) ?? [];
    list.push(slot);
    slotsByDay.set(slot.day, list);
  }

  for (const list of slotsByDay.values()) {
    list.sort((a, b) => toMinutes(a.startTime) - toMinutes(b.startTime));
  }

  const visibleDays = DAY_ORDER.filter(
    (day) => (slotsByDay.get(day)?.length ?? 0) > 0 || day === todayKey,
  );

  const todaySlots = slotsByDay.get(todayKey) ?? [];
  const nextSlot = todaySlots.find((s) => toMinutes(s.startTime) > nowMinutes);

  const toggleNative = () => {
    const nextShow = !settings.showNativeTimetable;
    setNativeTimetableVisibility(doc, nextShow);
    void updateSettings({ showNativeTimetable: nextShow });
  };

  return (
    <section className="vh-tt-root" aria-label="Redesigned Weekly Timetable">
      <div className="vh-tt-header">
        <div>
          <h2 className="vh-tt-title">Weekly Schedule</h2>
          <p className="vh-tt-meta">
            {data.semesterLabel ?? 'Registered Semester'} • {data.totalCredits.toFixed(1)} Credits • {data.slots.length} Sessions
          </p>
        </div>

        <div className="vh-tt-controls">
          <div className="vh-tt-legend">
            <span className="vh-tt-pill vh-tt-kind-THEORY">THEORY</span>
            <span className="vh-tt-pill vh-tt-kind-LAB">LAB</span>
          </div>
          <button type="button" className="vh-tt-btn" onClick={toggleNative}>
            {settings.showNativeTimetable
              ? 'Hide Original Table'
              : 'Show Original Table'}
          </button>
        </div>
      </div>

      <div className="vh-tt-grid">
        {visibleDays.map((day) => {
          const isToday = day === todayKey;
          const daySlots = slotsByDay.get(day) ?? [];

          return (
            <div
              key={day}
              className={`vh-tt-day ${isToday ? 'is-today' : ''}`}
            >
              <div className="vh-tt-day-head">
                <span>{DAY_LABELS[day]}</span>
                {isToday && (
                  <span className="vh-tt-pill vh-tt-pill-today">Today</span>
                )}
              </div>

              {daySlots.length === 0 ? (
                <div className="vh-tt-empty">No scheduled classes</div>
              ) : (
                daySlots.map((slot) => {
                  const startMins = toMinutes(slot.startTime);
                  const endMins = toMinutes(slot.endTime);
                  const isLive =
                    isToday && nowMinutes >= startMins && nowMinutes <= endMins;
                  const isNext = !isLive && isToday && nextSlot === slot;

                  return (
                    <article
                      key={`${slot.day}-${slot.slot}-${slot.startTime}-${slot.courseCode}`}
                      className={`vh-tt-card kind-${slot.courseType} ${isLive ? 'is-live' : ''}`}
                      data-active-slot={isLive ? 'true' : undefined}
                    >
                      <div className="vh-tt-card-top">
                        <span className="vh-tt-code">
                          {slot.courseCode} • {slot.slot}
                        </span>
                        <div className="vh-tt-controls">
                          {isLive && (
                            <span className="vh-tt-pill vh-tt-pill-live">
                              Live Now
                            </span>
                          )}
                          {isNext && (
                            <span className="vh-tt-pill vh-tt-pill-next">
                              Next
                            </span>
                          )}
                          <span
                            className={`vh-tt-pill vh-tt-kind-${slot.courseType}`}
                          >
                            {kindBadgeLabel(slot.courseType)}
                          </span>
                        </div>
                      </div>

                      <div className="vh-tt-course-title">
                        {slot.courseTitle}
                      </div>

                      <div className="vh-tt-details">
                        <span>
                          {slot.startTime} – {slot.endTime}
                        </span>
                        {slot.venue && <span>• {slot.venue}</span>}
                        {slot.faculty && <span>• {slot.faculty}</span>}
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export interface TimetableMountHandle {
  update: (nextSettings: ExtensionSettings) => void;
  unmount: () => void;
  isConnected: () => boolean;
}

const timetableMountState = createDocumentMountState();

/**
 * Parse and mount the redesigned weekly timetable above #ttview inside Shadow DOM.
 * Serialized per Document so concurrent or repeated mounts never stack twice.
 * Returns null cleanly when the timetable has no rendered grid yet, leaving VTOP untouched.
 */
export function mountTimetableUi(
  ctx: ContentScriptContext,
  doc: Document,
  initialSettings: ExtensionSettings,
): Promise<TimetableMountHandle | null> {
  return mountDocumentSingleton(
    timetableMountState,
    'vtop-helper-timetable',
    ctx,
    doc,
    async (isStale) => {
      const parsed = parseTimetable(doc);
      if (!parsed.ok || parsed.data.slots.length === 0) {
        setNativeTimetableVisibility(doc, true);
        return null;
      }

      const nativeAnchor = doc.querySelector('#ttview');
      if (!nativeAnchor) {
        return null;
      }

      void cacheParsedTimetable(parsed.data);

      let latestSettings = initialSettings;
      let rootContainer: HTMLElement | null = null;
      let hostEl: HTMLElement | null = null;

      const renderGrid = () => {
        if (!rootContainer) {
          return;
        }
        setNativeTimetableVisibility(doc, latestSettings.showNativeTimetable);
        render(
          <TimetableGrid
            doc={doc}
            data={parsed.data}
            settings={latestSettings}
          />,
          rootContainer,
        );
      };

      const ui: ShadowRootContentScriptUi<HTMLElement> = await createShadowRootUi(ctx, {
        name: 'vtop-helper-timetable',
        position: 'inline',
        anchor: nativeAnchor,
        append: 'before',
        css: TIMETABLE_SHADOW_CSS,
        isolateEvents: true,
        onMount(container, _shadow, shadowHost) {
          shadowHost.dataset.vtopHelperHost = 'true';
          hostEl = shadowHost;
          rootContainer = container;
          renderGrid();
          return container;
        },
        onRemove(container) {
          setNativeTimetableVisibility(doc, true);
          if (container) {
            render(null, container);
          }
          rootContainer = null;
          hostEl = null;
        },
      });

      if (isStale()) {
        return null;
      }

      return {
        mount: () => ui.mount(),
        remove: () => ui.remove(),
        isConnected: () => hostEl?.isConnected ?? false,
        update: (nextSettings) => {
          latestSettings = nextSettings;
          renderGrid();
        },
      };
    },
  );
}
