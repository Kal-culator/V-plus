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

const ATTENDANCE_SHADOW_CSS = `
  .vh-att-root {
    margin: 10px 0 16px;
    padding: 14px;
    border-radius: 12px;
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-surface, #161b22);
    color: var(--vh-text, #e6edf3);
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
    font-size: 15px;
    font-weight: 700;
  }

  .vh-att-sub {
    margin: 2px 0 0;
    color: var(--vh-text-muted, #9da7b3);
    font-size: 11px;
  }

  .vh-att-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .vh-att-btn {
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-surface-alt, #1f2631);
    color: var(--vh-text, #e6edf3);
    border-radius: 6px;
    padding: 5px 9px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }

  .vh-att-btn:hover {
    border-color: var(--vh-accent, #58a6ff);
  }

  .vh-att-btn.is-active {
    border-color: var(--vh-accent, #58a6ff);
    background: rgba(88, 166, 255, 0.16);
    color: var(--vh-accent, #58a6ff);
  }

  .vh-att-input {
    width: 60px;
    padding: 4px 6px;
    border-radius: 6px;
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-bg, #0d1117);
    color: var(--vh-text, #e6edf3);
    font-size: 12px;
  }

  .vh-att-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .vh-att-row {
    display: grid;
    grid-template-columns: minmax(180px, 1.5fr) auto auto auto;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 9px;
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-bg, #0d1117);
  }

  @media (max-width: 780px) {
    .vh-att-row {
      grid-template-columns: 1fr;
    }
  }

  .vh-att-course-name {
    font-weight: 700;
  }

  .vh-att-course-meta {
    color: var(--vh-text-muted, #9da7b3);
    font-size: 11px;
    margin-top: 2px;
  }

  .vh-att-nums {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .vh-att-badge {
    font-size: 11px;
    font-weight: 700;
    padding: 4px 8px;
    border-radius: 999px;
    white-space: nowrap;
  }

  .vh-att-badge.status-safe,
  .vh-att-badge.status-exempt-nine-pointer {
    background: rgba(63, 185, 80, 0.18);
    color: var(--vh-success, #3fb950);
  }

  .vh-att-badge.status-borderline {
    background: rgba(210, 153, 34, 0.2);
    color: var(--vh-warning, #d29922);
  }

  .vh-att-badge.status-shortage,
  .vh-att-badge.status-unreachable {
    background: rgba(248, 81, 73, 0.18);
    color: var(--vh-danger, #f85149);
  }

  .vh-att-badge.status-no-classes {
    background: rgba(157, 167, 179, 0.18);
    color: var(--vh-text-muted, #9da7b3);
  }

  .vh-att-actions {
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .vh-att-delta {
    font-size: 11px;
    color: var(--vh-accent, #58a6ff);
    margin-left: 6px;
  }
`;

interface CourseSimulation {
  attend: number;
  skip: number;
  weight?: number;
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

  const toggleWeight = (course: ParsedAttendanceCourse) => {
    setSims((prev) => {
      const curr = prev[course.id] ?? { attend: 0, skip: 0 };
      const currentWeight = curr.weight ?? course.defaultSessionWeight;
      return {
        ...prev,
        [course.id]: {
          ...curr,
          weight: currentWeight === 1 ? 2 : 1,
        },
      };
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

        <div className="vh-att-controls">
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

          <label>
            <span>Custom % </span>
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

          <label>
            <input
              type="checkbox"
              checked={settings.isNinePointer}
              onChange={(e) => {
                void updateSettings({
                  isNinePointer: (e.currentTarget as HTMLInputElement).checked,
                });
              }}
            />{' '}
            9-Pointer
          </label>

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
      </div>

      <div className="vh-att-list">
        {data.courses.map((course) => {
          const sim = sims[course.id] ?? { attend: 0, skip: 0 };
          const weight = sim.weight ?? course.defaultSessionWeight;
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

          return (
            <div
              key={course.id}
              className="vh-att-row"
              data-testid={`att-row-${course.id}`}
            >
              <div>
                <div className="vh-att-course-name">
                  {course.courseCode} • {course.courseTitle}
                </div>
                <div className="vh-att-course-meta">
                  {course.courseType} • {course.slot || 'N/A'} • {weight}x/session
                  {hasCourseSim && (
                    <span className="vh-att-delta">
                      (Sim +{sim.attend} / -{sim.skip})
                    </span>
                  )}
                </div>
              </div>

              <div className="vh-att-nums">
                {result.attended}/{result.total} ({result.currentPercent.toFixed(1)}%)
              </div>

              <span className={`vh-att-badge status-${result.status}`}>
                {formatStatusLabel(result, weight)}
              </span>

              <div className="vh-att-actions">
                <button
                  type="button"
                  className="vh-att-btn"
                  aria-label={`Attend + (${course.courseCode})`}
                  onClick={() => adjustSimulation(course, 1, 0)}
                >
                  +
                </button>
                <button
                  type="button"
                  className="vh-att-btn"
                  aria-label={`Skip - (${course.courseCode})`}
                  onClick={() => adjustSimulation(course, 0, 1)}
                >
                  -
                </button>
                <button
                  type="button"
                  className="vh-att-btn"
                  title="Toggle 1x/2x session weight"
                  onClick={() => toggleWeight(course)}
                >
                  {weight}x
                </button>
                {hasCourseSim && (
                  <button
                    type="button"
                    className="vh-att-btn"
                    onClick={() => resetCourse(course.id)}
                  >
                    Reset
                  </button>
                )}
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
}

/**
 * Mount interactive Attendance Calculator inside Shadow DOM above VTOP's attendance table.
 * Leaves native DOM untouched if parsing fails.
 */
export async function mountAttendanceCalcUi(
  ctx: ContentScriptContext,
  doc: Document,
  initialSettings: ExtensionSettings,
): Promise<AttendanceCalcMountHandle | null> {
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
      rootContainer = container;
      renderPanel();
      return container;
    },
    onRemove(container) {
      if (container) {
        render(null, container);
      }
      rootContainer = null;
    },
  });

  ui.mount();

  return {
    update: (nextSettings) => {
      latestSettings = nextSettings;
      renderPanel();
    },
    unmount: () => {
      ui.remove();
    },
  };
}
