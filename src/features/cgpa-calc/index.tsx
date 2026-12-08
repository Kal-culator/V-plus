import { render } from 'preact';
import { useState } from 'preact/hooks';
import type { ContentScriptContext } from 'wxt/utils/content-script-context';
import {
  createShadowRootUi,
  type ShadowRootContentScriptUi,
} from 'wxt/utils/content-script-ui/shadow-root';
import {
  calculateSemesterProjection,
  calculateTargetSgpa,
} from '../../core/calculators/cgpa';
import { getCachedTimetable } from '../../core/storage/client';
import type {
  CachedCourseSummary,
  ExtensionSettings,
} from '../../core/storage/schema';
import {
  parseGradeHistory,
  type ParsedGradeHistory,
} from '../../parsers/grades';
import { SensitiveValue } from '../shared/useExtensionSettings';

const CGPA_SHADOW_CSS = `
  .vh-cgpa-root {
    margin: 14px 0 18px;
    padding: 16px;
    border-radius: 12px;
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-surface, #161b22);
    color: var(--vh-text, #e6edf3);
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 12px;
  }

  .vh-cgpa-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }

  .vh-cgpa-title {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
  }

  .vh-cgpa-sub {
    margin: 2px 0 0;
    color: var(--vh-text-muted, #9da7b3);
    font-size: 11px;
  }

  .vh-cgpa-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 14px;
  }

  .vh-cgpa-card {
    border: 1px solid var(--vh-border, #30363d);
    border-radius: 10px;
    background: var(--vh-bg, #0d1117);
    padding: 12px;
  }

  .vh-cgpa-card h3 {
    margin: 0 0 10px;
    font-size: 13px;
    font-weight: 700;
  }

  .vh-cgpa-fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin-bottom: 10px;
  }

  .vh-cgpa-field {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .vh-cgpa-field label {
    font-size: 11px;
    color: var(--vh-text-muted, #9da7b3);
  }

  .vh-cgpa-input {
    padding: 5px 8px;
    border-radius: 6px;
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-surface, #161b22);
    color: var(--vh-text, #e6edf3);
    font-size: 12px;
  }

  .vh-cgpa-result {
    border-radius: 8px;
    padding: 10px;
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-surface, #161b22);
  }

  .vh-cgpa-result.is-unreachable {
    border-color: var(--vh-danger, #f85149);
    background: rgba(248, 81, 73, 0.1);
  }

  .vh-cgpa-result.is-reachable,
  .vh-cgpa-result.is-already-met,
  .vh-cgpa-result.is-maintain {
    border-color: var(--vh-success, #3fb950);
    background: rgba(63, 185, 80, 0.08);
  }

  .vh-cgpa-big {
    font-size: 18px;
    font-weight: 800;
    margin-top: 2px;
  }

  .vh-cgpa-note {
    margin-top: 4px;
    font-size: 11px;
    color: var(--vh-text-muted, #9da7b3);
  }

  .vh-cgpa-btn {
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-surface-alt, #1f2631);
    color: var(--vh-text, #e6edf3);
    border-radius: 6px;
    padding: 5px 9px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }

  .vh-cgpa-btn:hover {
    border-color: var(--vh-accent, #58a6ff);
  }

  .vh-slider-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-height: 300px;
    overflow-y: auto;
    margin-bottom: 10px;
  }

  .vh-slider-row {
    display: grid;
    grid-template-columns: 1.4fr 60px 1fr 56px 26px;
    align-items: center;
    gap: 6px;
    padding: 6px 8px;
    border-radius: 7px;
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-surface, #161b22);
  }

  .vh-slider-label {
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .vh-slider-grade {
    font-weight: 700;
    text-align: right;
    color: var(--vh-accent, #58a6ff);
    font-variant-numeric: tabular-nums;
  }

  .vh-cgpa-summary-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--vh-border, #30363d);
    background: var(--vh-surface, #161b22);
  }

  .vh-sensitive.is-masked {
    letter-spacing: 0.08em;
    cursor: default;
  }
`;

const GRADE_SLIDER_STEPS = [
  { letter: 'F', points: 0 },
  { letter: 'E', points: 5 },
  { letter: 'D', points: 6 },
  { letter: 'C', points: 7 },
  { letter: 'B', points: 8 },
  { letter: 'A', points: 9 },
  { letter: 'S', points: 10 },
] as const;

interface SliderCourseState {
  id: string;
  label: string;
  credits: number;
  gradeIdx: number;
}

function buildInitialSliderCourses(
  cachedCourses?: readonly CachedCourseSummary[],
): SliderCourseState[] {
  if (!cachedCourses || cachedCourses.length === 0) {
    return [
      { id: 'course-1', label: 'Course 1', credits: 4, gradeIdx: 5 },
      { id: 'course-2', label: 'Course 2', credits: 3, gradeIdx: 4 },
      { id: 'course-3', label: 'Course 3', credits: 3, gradeIdx: 4 },
    ];
  }

  const byCode = new Map<string, { title: string; credits: number }>();
  for (const item of cachedCourses) {
    const existing = byCode.get(item.courseCode);
    if (existing) {
      existing.credits += item.credits;
    } else {
      byCode.set(item.courseCode, {
        title: item.courseTitle,
        credits: item.credits,
      });
    }
  }

  return [...byCode.entries()].map(([code, meta]) => ({
    id: code,
    label: `${code} • ${meta.title}`,
    credits: meta.credits > 0 ? meta.credits : 3,
    gradeIdx: 4, // default B (8)
  }));
}

export interface CgpaCalcPanelProps {
  gradeData: ParsedGradeHistory | null;
  cachedCourses?: readonly CachedCourseSummary[];
  settings: ExtensionSettings;
}

/**
 * Interactive Target CGPA Planner & Current Semester SGPA Slider calculator inside Shadow DOM.
 */
export function CgpaCalcPanel({
  gradeData,
  cachedCourses,
  settings,
}: CgpaCalcPanelProps) {
  const defaultCgpa = gradeData ? gradeData.cgpa : 0;
  const defaultDoneCredits = gradeData
    ? gradeData.gradedCredits > 0
      ? gradeData.gradedCredits
      : gradeData.creditsEarned
    : 0;

  const [initialCourses] = useState<SliderCourseState[]>(() =>
    buildInitialSliderCourses(cachedCourses),
  );
  const defaultNextCredits = initialCourses.reduce((sum, c) => sum + c.credits, 0);

  const [currentCgpaStr, setCurrentCgpaStr] = useState(defaultCgpa.toFixed(2));
  const [completedCreditsStr, setCompletedCreditsStr] = useState(
    String(defaultDoneCredits),
  );
  const [targetCgpaStr, setTargetCgpaStr] = useState(
    Math.min(10, defaultCgpa + 0.5).toFixed(2),
  );
  const [nextSemCreditsStr, setNextSemCreditsStr] = useState(
    String(defaultNextCredits > 0 ? defaultNextCredits : 20),
  );
  const [sliderCourses, setSliderCourses] =
    useState<SliderCourseState[]>(initialCourses);

  const privacyEnabled = settings.features.privacyMode;
  const allowPeek = settings.privacyPeek;

  const currCgpaNum = Number(currentCgpaStr);
  const doneCreditsNum = Number(completedCreditsStr);
  const targetCgpaNum = Number(targetCgpaStr);
  const nextCreditsNum = Number(nextSemCreditsStr);

  let targetResult:
    | { ok: true; value: ReturnType<typeof calculateTargetSgpa> }
    | { ok: false; error: string };
  try {
    targetResult = {
      ok: true,
      value: calculateTargetSgpa({
        currentCgpa: currCgpaNum,
        completedCredits: doneCreditsNum,
        targetCgpa: targetCgpaNum,
        nextSemCredits: nextCreditsNum,
      }),
    };
  } catch {
    targetResult = {
      ok: false,
      error: 'Enter valid CGPA (0–10), completed credits (>=0), and next credits (>0).',
    };
  }

  let semProjection: ReturnType<typeof calculateSemesterProjection> | null = null;
  try {
    semProjection = calculateSemesterProjection({
      currentCgpa:
        Number.isFinite(currCgpaNum) && currCgpaNum >= 0 && currCgpaNum <= 10
          ? currCgpaNum
          : 0,
      completedCredits:
        Number.isFinite(doneCreditsNum) && doneCreditsNum >= 0 ? doneCreditsNum : 0,
      courses: sliderCourses.map((c) => ({
        id: c.id,
        credits: Math.max(0, c.credits),
        gradePoint: GRADE_SLIDER_STEPS[c.gradeIdx]?.points ?? 8,
      })),
    });
  } catch {
    semProjection = null;
  }

  const resetToParsed = () => {
    setCurrentCgpaStr(defaultCgpa.toFixed(2));
    setCompletedCreditsStr(String(defaultDoneCredits));
  };

  const addManualCourse = () => {
    setSliderCourses((prev) => [
      ...prev,
      {
        id: `manual-${Date.now()}-${prev.length + 1}`,
        label: `Course ${prev.length + 1}`,
        credits: 3,
        gradeIdx: 4,
      },
    ]);
  };

  return (
    <section className="vh-cgpa-root" aria-label="CGPA & Target CGPA Calculator">
      <div className="vh-cgpa-head">
        <div>
          <h2 className="vh-cgpa-title">CGPA &amp; Target CGPA Calculator</h2>
          <p className="vh-cgpa-sub">
            {gradeData ? (
              <>
                Parsed CGPA:{' '}
                <SensitiveValue
                  value={gradeData.cgpa.toFixed(2)}
                  privacyEnabled={privacyEnabled}
                  allowPeek={allowPeek}
                />{' '}
                •{' '}
                <SensitiveValue
                  value={`${defaultDoneCredits} graded cr (${gradeData.creditsEarned} earned)`}
                  privacyEnabled={privacyEnabled}
                  allowPeek={allowPeek}
                />
              </>
            ) : (
              'Manual mode (no completed grade summary detected yet)'
            )}
          </p>
        </div>

        {gradeData && (
          <button type="button" className="vh-cgpa-btn" onClick={resetToParsed}>
            Reset to Parsed
          </button>
        )}
      </div>

      <div className="vh-cgpa-grid">
        <div className="vh-cgpa-card">
          <h3>Target CGPA Planner</h3>
          <div className="vh-cgpa-fields">
            <div className="vh-cgpa-field">
              <label htmlFor="vh-curr-cgpa">Current CGPA</label>
              <input
                id="vh-curr-cgpa"
                className="vh-cgpa-input"
                type="number"
                step="0.01"
                min={0}
                max={10}
                value={currentCgpaStr}
                onInput={(e) =>
                  setCurrentCgpaStr((e.currentTarget as HTMLInputElement).value)
                }
              />
            </div>

            <div className="vh-cgpa-field">
              <label htmlFor="vh-done-credits">Completed Credits</label>
              <input
                id="vh-done-credits"
                className="vh-cgpa-input"
                type="number"
                step="0.5"
                min={0}
                value={completedCreditsStr}
                onInput={(e) =>
                  setCompletedCreditsStr(
                    (e.currentTarget as HTMLInputElement).value,
                  )
                }
              />
            </div>

            <div className="vh-cgpa-field">
              <label htmlFor="vh-target-cgpa">Target CGPA</label>
              <input
                id="vh-target-cgpa"
                className="vh-cgpa-input"
                type="number"
                step="0.01"
                min={0}
                max={10}
                value={targetCgpaStr}
                onInput={(e) =>
                  setTargetCgpaStr((e.currentTarget as HTMLInputElement).value)
                }
              />
            </div>

            <div className="vh-cgpa-field">
              <label htmlFor="vh-next-credits">Next Sem Credits</label>
              <input
                id="vh-next-credits"
                className="vh-cgpa-input"
                type="number"
                step="0.5"
                min={0.5}
                value={nextSemCreditsStr}
                onInput={(e) =>
                  setNextSemCreditsStr((e.currentTarget as HTMLInputElement).value)
                }
              />
            </div>
          </div>

          {!targetResult.ok ? (
            <div className="vh-cgpa-result">{targetResult.error}</div>
          ) : (
            <div
              className={`vh-cgpa-result is-${targetResult.value.status}`}
            >
              <div>Required Next-Semester SGPA</div>
              <div className="vh-cgpa-big" data-testid="required-sgpa">
                <SensitiveValue
                  value={targetResult.value.requiredSgpa.toFixed(2)}
                  privacyEnabled={privacyEnabled}
                  allowPeek={allowPeek}
                />
              </div>
              {targetResult.value.status === 'unreachable' && (
                <div className="vh-cgpa-note">
                  Unreachable in one semester (requires &gt; 10.00 SGPA). Max
                  possible CGPA with 10.00 SGPA:{' '}
                  <strong data-testid="max-possible-cgpa">
                    <SensitiveValue
                      value={targetResult.value.maxPossibleCgpa.toFixed(2)}
                      privacyEnabled={privacyEnabled}
                      allowPeek={allowPeek}
                    />
                  </strong>
                </div>
              )}
              {targetResult.value.status === 'already-met' && (
                <div className="vh-cgpa-note">
                  Already achieved — target stays met even at 0.00 SGPA.
                </div>
              )}
              {targetResult.value.status === 'maintain' && (
                <div className="vh-cgpa-note">
                  Already at/above target; score this SGPA to maintain it.
                </div>
              )}
            </div>
          )}
        </div>

        <div className="vh-cgpa-card">
          <div className="vh-cgpa-head">
            <h3>Semester Grade Sliders</h3>
            <button
              type="button"
              className="vh-cgpa-btn"
              onClick={addManualCourse}
            >
              + Add Course
            </button>
          </div>

          <div className="vh-slider-list">
            {sliderCourses.map((course) => {
              const step = GRADE_SLIDER_STEPS[course.gradeIdx] ?? {
                letter: 'B',
                points: 8,
              };
              return (
                <div
                  key={course.id}
                  className="vh-slider-row"
                  data-testid={`slider-course-${course.id}`}
                >
                  <span className="vh-slider-label" title={course.label}>
                    {course.label}
                  </span>
                  <input
                    aria-label={`${course.label} credits`}
                    className="vh-cgpa-input"
                    type="number"
                    min={0}
                    max={20}
                    step={0.5}
                    value={course.credits}
                    onInput={(e) => {
                      const val = Number((e.currentTarget as HTMLInputElement).value);
                      if (Number.isFinite(val) && val >= 0) {
                        setSliderCourses((prev) =>
                          prev.map((item) =>
                            item.id === course.id
                              ? { ...item, credits: val }
                              : item,
                          ),
                        );
                      }
                    }}
                  />
                  <input
                    aria-label={`${course.label} grade`}
                    type="range"
                    min={0}
                    max={GRADE_SLIDER_STEPS.length - 1}
                    step={1}
                    value={course.gradeIdx}
                    onInput={(e) => {
                      const idx = Number((e.currentTarget as HTMLInputElement).value);
                      setSliderCourses((prev) =>
                        prev.map((item) =>
                          item.id === course.id ? { ...item, gradeIdx: idx } : item,
                        ),
                      );
                    }}
                  />
                  <span className="vh-slider-grade">
                    {step.letter} ({step.points})
                  </span>
                  <button
                    type="button"
                    className="vh-cgpa-btn"
                    aria-label={`Remove ${course.label}`}
                    onClick={() =>
                      setSliderCourses((prev) =>
                        prev.filter((item) => item.id !== course.id),
                      )
                    }
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>

          <div className="vh-cgpa-summary-bar">
            <div>
              <span>Sem SGPA ({semProjection?.semesterCredits ?? 0} cr): </span>
              <strong data-testid="live-sem-sgpa">
                <SensitiveValue
                  value={(semProjection?.semesterSgpa ?? 0).toFixed(2)}
                  privacyEnabled={privacyEnabled}
                  allowPeek={allowPeek}
                />
              </strong>
            </div>
            <div>
              <span>Projected CGPA: </span>
              <strong data-testid="live-projected-cgpa">
                <SensitiveValue
                  value={(semProjection?.projectedCgpa ?? 0).toFixed(2)}
                  privacyEnabled={privacyEnabled}
                  allowPeek={allowPeek}
                />
              </strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export interface CgpaCalcMountHandle {
  update: (nextSettings: ExtensionSettings) => void;
  unmount: () => void;
}

/**
 * Mount CGPA & Target CGPA Calculator inside Shadow DOM on Grade History page.
 * Returns null cleanly if #studentGradeView is absent.
 */
export async function mountCgpaCalcUi(
  ctx: ContentScriptContext,
  doc: Document,
  initialSettings: ExtensionSettings,
): Promise<CgpaCalcMountHandle | null> {
  const parsed = parseGradeHistory(doc);
  if (!parsed.ok && parsed.reason === 'grade-history-not-found') {
    return null;
  }

  const form = doc.querySelector('#studentGradeView');
  const anchor = form?.querySelector('.box') ?? form;
  if (!anchor) {
    return null;
  }

  const cached = await getCachedTimetable();
  const gradeData = parsed.ok ? parsed.data : null;

  let latestSettings = initialSettings;
  let rootContainer: HTMLElement | null = null;

  const renderPanel = () => {
    if (!rootContainer) {
      return;
    }
    render(
      <CgpaCalcPanel
        gradeData={gradeData}
        cachedCourses={cached?.courses}
        settings={latestSettings}
      />,
      rootContainer,
    );
  };

  const ui: ShadowRootContentScriptUi<HTMLElement> = await createShadowRootUi(ctx, {
    name: 'vtop-helper-cgpa-calc',
    position: 'inline',
    anchor,
    append: anchor === form ? 'last' : 'before',
    css: CGPA_SHADOW_CSS,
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
