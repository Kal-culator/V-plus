import { render } from 'preact';
import { useState } from 'preact/hooks';
import type { ContentScriptContext } from 'wxt/utils/content-script-context';
import {
  createShadowRootUi,
  type ShadowRootContentScriptUi,
} from 'wxt/utils/content-script-ui/shadow-root';
import {
  calculateAttendance,
  type AttendanceCalcResult,
} from '../../core/calculators/attendance';
import { updateSettings } from '../../core/storage/client';
import type { ExtensionSettings } from '../../core/storage/schema';
import {
  parseAttendance,
  type ParsedAttendanceCourse,
  type ParsedAttendanceData,
} from '../../parsers/attendance';
import {
  createDocumentMountState,
  mountDocumentSingleton,
} from '../shared/mountSingleton';

const ATTENDANCE_SHADOW_CSS = `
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

  .vh-att-root {
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    overflow-x: hidden;
    margin: 12px 0 18px;
    padding: 16px;
    border-radius: 12px;
    border: 1px solid var(--vh-border, #334155);
    background: var(--vh-surface, #1e293b);
    color: var(--vh-text, #f1f5f9);
    box-shadow: 0 6px 20px rgba(2, 6, 23, 0.14);
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 12px;
  }

  .vh-att-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 12px;
  }

  .vh-att-title {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.01em;
  }

  .vh-att-sub {
    margin: 3px 0 0;
    color: var(--vh-text-muted, #94a3b8);
    font-size: 12px;
  }

  .vh-att-toolbar {
    width: 100%;
    max-width: 100%;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 14px;
    padding: 10px 12px;
    margin-bottom: 12px;
    border-radius: 10px;
    border: 1px solid var(--vh-border, #334155);
    background: var(--vh-bg, #0f172a);
  }

  .vh-att-presets {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }

  .vh-att-field {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 600;
    color: var(--vh-text-muted, #94a3b8);
    cursor: pointer;
  }

  .vh-att-field input[type="checkbox"] {
    accent-color: var(--vh-accent, #38bdf8);
    width: 15px;
    height: 15px;
    cursor: pointer;
  }

  .vh-att-btn {
    border: 1px solid var(--vh-border, #334155);
    background: var(--vh-surface-alt, #273549);
    color: var(--vh-text, #f1f5f9);
    border-radius: 8px;
    padding: 6px 10px;
    min-width: 32px;
    font-size: 12px;
    font-weight: 600;
    line-height: 1;
    cursor: pointer;
    transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease;
  }

  .vh-att-btn:hover {
    border-color: var(--vh-accent, #38bdf8);
    background: rgba(56, 189, 248, 0.12);
  }

  .vh-att-btn.is-active {
    border-color: var(--vh-accent, #38bdf8);
    background: rgba(56, 189, 248, 0.18);
    color: var(--vh-accent, #38bdf8);
  }

  .vh-att-input {
    width: 68px;
    padding: 5px 8px;
    border-radius: 8px;
    border: 1px solid var(--vh-border, #334155);
    background: var(--vh-surface, #1e293b);
    color: var(--vh-text, #f1f5f9);
    font-size: 12px;
    font-weight: 600;
  }

  .vh-att-input:focus {
    outline: 2px solid rgba(56, 189, 248, 0.4);
    border-color: var(--vh-accent, #38bdf8);
  }

  .vh-att-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    max-width: 100%;
  }

  .vh-nine-ptr-badge {
    font-size: 11px;
    font-weight: 700;
    padding: 4px 11px;
    border-radius: 999px;
    background: rgba(74, 222, 128, 0.16);
    color: var(--vh-success, #4ade80);
    border: 1px solid rgba(74, 222, 128, 0.35);
    white-space: nowrap;
  }

  .vh-att-row {
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 14px 16px;
    border-radius: 12px;
    border: 1px solid var(--vh-border, #334155);
    background: var(--vh-bg, #0f172a);
    transition: border-color 150ms ease;
  }

  .vh-att-row:hover {
    border-color: rgba(56, 189, 248, 0.45);
  }

  .vh-att-main {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .vh-att-right {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  @media (max-width: 720px) {
    .vh-att-row {
      flex-wrap: wrap;
    }
    .vh-att-right {
      width: 100%;
      justify-content: space-between;
    }
  }

  .vh-att-ring {
    position: relative;
    width: 68px;
    height: 68px;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .vh-att-ring svg {
    width: 68px;
    height: 68px;
    transform: rotate(-90deg);
  }

  .vh-ring-track {
    fill: none;
    stroke: rgba(148, 163, 184, 0.22);
    stroke-width: 7;
  }

  .vh-ring-progress {
    fill: none;
    stroke-width: 7;
    stroke-linecap: round;
    transition: stroke-dashoffset 280ms cubic-bezier(0.22, 1, 0.36, 1), stroke 200ms ease;
  }

  .vh-ring-progress.is-safe {
    stroke: var(--vh-success, #4ade80);
  }

  .vh-ring-progress.is-borderline {
    stroke: var(--vh-warning, #fbbf24);
  }

  .vh-ring-progress.is-shortage {
    stroke: #ef4444;
  }

  .vh-ring-value {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    color: var(--vh-text, #f1f5f9);
  }

  .vh-att-course-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .vh-att-course-name {
    font-weight: 700;
    font-size: 13px;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }

  .vh-kind-badge {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.04em;
    padding: 2px 7px;
    border-radius: 999px;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .vh-kind-badge.kind-LAB {
    background: rgba(16, 185, 129, 0.18);
    color: #34d399;
    border: 1px solid rgba(16, 185, 129, 0.32);
  }

  .vh-kind-badge.kind-THEORY,
  .vh-kind-badge.kind-PROJECT,
  .vh-kind-badge.kind-OTHER {
    background: rgba(56, 189, 248, 0.16);
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.3);
  }

  .vh-att-subrow {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
  }

  .vh-att-course-meta {
    color: var(--vh-text-muted, #94a3b8);
    font-size: 11px;
  }

  .vh-att-nums {
    font-weight: 700;
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .vh-att-badge {
    font-size: 11px;
    font-weight: 700;
    padding: 4px 9px;
    border-radius: 999px;
    white-space: nowrap;
  }

  .vh-att-badge.status-safe,
  .vh-att-badge.status-exempt-nine-pointer {
    background: rgba(74, 222, 128, 0.16);
    color: var(--vh-success, #4ade80);
    border: 1px solid rgba(74, 222, 128, 0.3);
  }

  .vh-att-badge.status-borderline {
    background: rgba(251, 191, 36, 0.18);
    color: var(--vh-warning, #fbbf24);
    border: 1px solid rgba(251, 191, 36, 0.3);
  }

  .vh-att-badge.status-shortage,
  .vh-att-badge.status-unreachable {
    background: rgba(239, 68, 68, 0.16);
    color: #ef4444;
    border: 1px solid rgba(239, 68, 68, 0.35);
  }

  .vh-att-badge.status-no-classes {
    background: rgba(148, 163, 184, 0.16);
    color: var(--vh-text-muted, #94a3b8);
    border: 1px solid rgba(148, 163, 184, 0.25);
  }

  .vh-att-actions {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 6px;
  }

  .vh-att-reset {
    opacity: 0.48;
  }

  .vh-att-reset:not(:disabled) {
    opacity: 1;
    border-color: rgba(56, 189, 248, 0.5);
    color: var(--vh-accent, #38bdf8);
  }

  .vh-att-reset:disabled {
    cursor: default;
  }

  .vh-att-reset:disabled:hover {
    border-color: var(--vh-border, #334155);
    background: var(--vh-surface-alt, #273549);
  }

  .vh-att-delta {
    font-size: 11px;
    color: var(--vh-accent, #38bdf8);
    margin-left: 6px;
    font-weight: 600;
  }
`;

interface CourseSimulation {
  attend: number;
  skip: number;
}

const RING_RADIUS = 26;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function getRingToneClass(
  result: AttendanceCalcResult,
  targetPercent: number,
): 'is-safe' | 'is-borderline' | 'is-shortage' {
  if (
    result.total === 0 ||
    result.currentPercent + 1e-6 < 75 ||
    result.currentPercent + 1e-6 < targetPercent
  ) {
    return 'is-shortage';
  }
  if (Math.abs(result.currentPercent - targetPercent) < 1e-6) {
    return 'is-borderline';
  }
  return 'is-safe';
}

function formatStatusLabel(
  result: AttendanceCalcResult,
  weight: number,
): string {
  switch (result.status) {
    case 'exempt-nine-pointer':
      return 'Exempt (9-pointer)';
    case 'no-classes':
      return 'No classes yet';
    case 'safe': {
      const unitNote = weight > 1 ? ` (${result.canBunkClasses} hrs)` : '';
      return `Can Bunk ${result.canBunkSessions}${unitNote}`;
    }
    case 'borderline':
      return 'On Threshold (0 bunk)';
    case 'shortage': {
      const unitNote = weight > 1 ? ` (${result.needClasses} hrs)` : '';
      return `Need ${result.needSessions}${unitNote}`;
    }
    case 'unreachable':
      return 'Unreachable at 100%';
  }
}

export interface AttendanceCalcPanelProps {
  data: ParsedAttendanceData;
  settings: ExtensionSettings;
}

/** Interactive attendance planner rendered inside Shadow DOM above VTOP's attendance table. */
export function AttendanceCalcPanel({
  data,
  settings,
}: AttendanceCalcPanelProps) {
  const [sims, setSims] = useState<Record<string, CourseSimulation>>({});

  const hasAnySimulation = Object.values(sims).some(
    (s) => s.attend > 0 || s.skip > 0,
  );

  const adjustSimulation = (
    course: ParsedAttendanceCourse,
    deltaAttend: number,
    deltaSkip: number,
  ) => {
    setSims((prev) => {
      const curr = prev[course.id] ?? { attend: 0, skip: 0 };
      return {
        ...prev,
        [course.id]: {
          ...curr,
          attend: Math.max(0, curr.attend + deltaAttend),
          skip: Math.max(0, curr.skip + deltaSkip),
        },
      };
    });
  };

  const resetCourse = (courseId: string) => {
    setSims((prev) => {
      const next = { ...prev };
      delete next[courseId];
      return next;
    });
  };

  return (
    <section className="vh-att-root" aria-label="Attendance Calculator">
      <div className="vh-att-header">
        <div>
          <h2 className="vh-att-title">Attendance Calculator</h2>
          <p className="vh-att-sub">
            {data.semesterLabel ?? 'Active Semester'} • Target{' '}
            {settings.attendanceTargetPercent}%
          </p>
        </div>

        {hasAnySimulation && (
          <button
            type="button"
            className="vh-att-btn"
            onClick={() => setSims({})}
          >
            Reset All
          </button>
        )}
      </div>

      <div className="vh-att-toolbar" role="toolbar" aria-label="Attendance Target Controls">
        <div className="vh-att-presets">
          {[75, 80].map((preset) => (
            <button
              key={preset}
              type="button"
              className={`vh-att-btn ${settings.attendanceTargetPercent === preset ? 'is-active' : ''}`}
              onClick={() => {
                void updateSettings({ attendanceTargetPercent: preset });
              }}
            >
              {preset}%
            </button>
          ))}
        </div>

        <label className="vh-att-field">
          <span>Custom %</span>
          <input
            aria-label="Custom Target Attendance %"
            className="vh-att-input"
            type="number"
            min={1}
            max={100}
            value={settings.attendanceTargetPercent}
            onInput={(e) => {
              const value = Number((e.currentTarget as HTMLInputElement).value);
              if (Number.isFinite(value)) {
                void updateSettings({ attendanceTargetPercent: value });
              }
            }}
          />
        </label>

        <label className="vh-att-field">
          <input
            type="checkbox"
            checked={settings.isNinePointer}
            onChange={(e) => {
              void updateSettings({
                isNinePointer: (e.currentTarget as HTMLInputElement).checked,
              });
            }}
          />
          <span>9-Pointer</span>
        </label>

        {settings.isNinePointer && (
          <span className="vh-nine-ptr-badge">
            9-Pointer — Exempt from 75%
          </span>
        )}
      </div>

      <div className="vh-att-list">
        {data.courses.map((course) => {
          const sim = sims[course.id] ?? { attend: 0, skip: 0 };
          const weight = course.defaultSessionWeight === 2 ? 2 : 1;
          const result = calculateAttendance({
            attended: course.attended,
            total: course.total,
            targetPercent: settings.attendanceTargetPercent,
            sessionWeight: weight,
            isNinePointer: settings.isNinePointer,
            simulatedAttendCount: sim.attend,
            simulatedSkipCount: sim.skip,
          });
          const hasCourseSim = sim.attend > 0 || sim.skip > 0;
          const clampedPct = Math.min(100, Math.max(0, result.currentPercent));
          const dashOffset = RING_CIRCUMFERENCE * (1 - clampedPct / 100);
          const ringTone = getRingToneClass(
            result,
            settings.attendanceTargetPercent,
          );

          return (
            <div
              key={course.id}
              className="vh-att-row"
              data-testid={`att-row-${course.id}`}
            >
              <div className="vh-att-main">
                <div className="vh-att-course-head">
                  <span className="vh-att-course-name">
                    {course.courseCode} • {course.courseTitle}
                  </span>
                  <span className={`vh-kind-badge kind-${course.courseType}`}>
                    {course.courseType}
                  </span>
                </div>

                <div className="vh-att-subrow">
                  <span className="vh-att-course-meta">
                    {course.slot || 'N/A'} •{' '}
                    {weight === 2 ? '±2 hrs/click' : '±1 hr/click'}
                    {hasCourseSim && (
                      <span className="vh-att-delta">
                        (Sim +{sim.attend * weight} / -{sim.skip * weight})
                      </span>
                    )}
                  </span>

                  <span className="vh-att-nums">
                    {result.attended}/{result.total} (
                    {result.currentPercent.toFixed(1)}%)
                  </span>

                  {!settings.isNinePointer && (
                    <span className={`vh-att-badge status-${result.status}`}>
                      {formatStatusLabel(result, weight)}
                    </span>
                  )}
                </div>
              </div>

              <div className="vh-att-right">
                <div className="vh-att-actions">
                  <button
                    type="button"
                    className="vh-att-btn"
                    aria-label={`Attend + (${course.courseCode})`}
                    title={`Attend +${weight} class${weight > 1 ? 'es' : ''}`}
                    onClick={() => adjustSimulation(course, 1, 0)}
                  >
                    +{weight}
                  </button>
                  <button
                    type="button"
                    className="vh-att-btn"
                    aria-label={`Skip - (${course.courseCode})`}
                    title={`Skip -${weight} class${weight > 1 ? 'es' : ''}`}
                    onClick={() => adjustSimulation(course, 0, 1)}
                  >
                    -{weight}
                  </button>
                  <button
                    type="button"
                    className="vh-att-btn vh-att-reset"
                    disabled={!hasCourseSim}
                    aria-label={`Reset (${course.courseCode})`}
                    onClick={() => resetCourse(course.id)}
                  >
                    Reset
                  </button>
                </div>

                <div
                  className="vh-att-ring"
                  aria-label={`${course.courseCode} ${result.currentPercent.toFixed(1)}% attendance`}
                >
                  <svg viewBox="0 0 68 68" aria-hidden="true">
                    <circle
                      className="vh-ring-track"
                      cx="34"
                      cy="34"
                      r={RING_RADIUS}
                    />
                    <circle
                      className={`vh-ring-progress ${ringTone}`}
                      cx="34"
                      cy="34"
                      r={RING_RADIUS}
                      style={{
                        strokeDasharray: `${RING_CIRCUMFERENCE}`,
                        strokeDashoffset: `${dashOffset}`,
                      }}
                    />
                  </svg>
                  <span className="vh-ring-value">
                    {Math.round(clampedPct)}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export interface AttendanceCalcMountHandle {
  update: (nextSettings: ExtensionSettings) => void;
  unmount: () => void;
  isConnected: () => boolean;
}

const attendanceMountState = createDocumentMountState();

/**
 * Mount interactive Attendance Calculator inside Shadow DOM above VTOP's attendance table.
 * Serialized per Document so duplicate instances never stack; leaves native DOM untouched if parsing fails.
 */
export function mountAttendanceCalcUi(
  ctx: ContentScriptContext,
  doc: Document,
  initialSettings: ExtensionSettings,
): Promise<AttendanceCalcMountHandle | null> {
  return mountDocumentSingleton(
    attendanceMountState,
    'vtop-helper-attendance-calc',
    ctx,
    doc,
    async (isStale) => {
      const parsed = parseAttendance(doc);
      if (!parsed.ok) {
        return null;
      }

      const table = doc.querySelector('#AttendanceDetailDataTable');
      const anchor = table?.closest('.table-responsive') ?? table;
      if (!anchor) {
        return null;
      }

      let latestSettings = initialSettings;
      let rootContainer: HTMLElement | null = null;
      let hostEl: HTMLElement | null = null;

      const renderPanel = () => {
        if (!rootContainer) {
          return;
        }
        render(
          <AttendanceCalcPanel data={parsed.data} settings={latestSettings} />,
          rootContainer,
        );
      };

      const ui: ShadowRootContentScriptUi<HTMLElement> = await createShadowRootUi(ctx, {
        name: 'vtop-helper-attendance-calc',
        position: 'inline',
        anchor,
        append: 'before',
        css: ATTENDANCE_SHADOW_CSS,
        isolateEvents: true,
        onMount(container, _shadow, shadowHost) {
          shadowHost.dataset.vtopHelperHost = 'true';
          hostEl = shadowHost;
          rootContainer = container;
          renderPanel();
          return container;
        },
        onRemove(container) {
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
          renderPanel();
        },
      };
    },
  );
}
