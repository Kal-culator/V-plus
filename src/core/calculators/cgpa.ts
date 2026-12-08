export type VitGradeLetter = 'S' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'N';

export const VIT_GRADE_POINTS: Record<VitGradeLetter, number> = {
  S: 10,
  A: 9,
  B: 8,
  C: 7,
  D: 6,
  E: 5,
  F: 0,
  N: 0,
};

export interface TargetCgpaInput {
  currentCgpa: number;
  completedCredits: number;
  targetCgpa: number;
  nextSemCredits: number;
}

export type TargetSgpaStatus =
  | 'reachable'
  | 'unreachable'
  | 'already-met'
  | 'maintain';

export interface TargetCgpaResult {
  requiredSgpa: number;
  maxPossibleCgpa: number;
  reachable: boolean;
  status: TargetSgpaStatus;
}

export interface SemesterCourseInput {
  id: string;
  credits: number;
  gradePoint: number;
}

export interface SemesterProjectionInput {
  currentCgpa: number;
  completedCredits: number;
  courses: readonly SemesterCourseInput[];
}

export interface SemesterProjectionResult {
  semesterCredits: number;
  semesterSgpa: number;
  totalCredits: number;
  projectedCgpa: number;
}

function assertValidGpa(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0 || value > 10) {
    throw new RangeError(`${label} must be between 0 and 10`);
  }
}

function assertNonNegative(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${label} must be a non-negative finite number`);
  }
}

/** Convert a VIT letter grade (S..F/N) to 10-point grade points, or null if unrecognized. */
export function gradeToPoints(grade: string): number | null {
  const normalized = grade.trim().toUpperCase();
  if (normalized in VIT_GRADE_POINTS) {
    return VIT_GRADE_POINTS[normalized as VitGradeLetter];
  }
  return null;
}

/**
 * Compute required next-semester SGPA for a target CGPA plus edge-case reachability.
 */
export function calculateTargetSgpa(input: TargetCgpaInput): TargetCgpaResult {
  const { currentCgpa, completedCredits, targetCgpa, nextSemCredits } = input;

  assertValidGpa(currentCgpa, 'currentCgpa');
  assertValidGpa(targetCgpa, 'targetCgpa');
  assertNonNegative(completedCredits, 'completedCredits');
  if (!Number.isFinite(nextSemCredits) || nextSemCredits <= 0) {
    throw new RangeError('nextSemCredits must be greater than 0');
  }

  const totalCredits = completedCredits + nextSemCredits;
  const rawRequired =
    (targetCgpa * totalCredits - currentCgpa * completedCredits) / nextSemCredits;
  const maxPossibleCgpa =
    (currentCgpa * completedCredits + 10 * nextSemCredits) / totalCredits;

  if (rawRequired > 10) {
    return {
      requiredSgpa: rawRequired,
      maxPossibleCgpa,
      reachable: false,
      status: 'unreachable',
    };
  }

  if (rawRequired <= 0) {
    return {
      requiredSgpa: 0,
      maxPossibleCgpa,
      reachable: true,
      status: 'already-met',
    };
  }

  return {
    requiredSgpa: rawRequired,
    maxPossibleCgpa,
    reachable: true,
    status: currentCgpa >= targetCgpa ? 'maintain' : 'reachable',
  };
}

/**
 * Compute live semester SGPA and resulting overall CGPA from course grade sliders.
 */
export function calculateSemesterProjection(
  input: SemesterProjectionInput,
): SemesterProjectionResult {
  const { currentCgpa, completedCredits, courses } = input;
  assertValidGpa(currentCgpa, 'currentCgpa');
  assertNonNegative(completedCredits, 'completedCredits');

  let semesterCredits = 0;
  let semesterPoints = 0;

  for (const course of courses) {
    assertNonNegative(course.credits, `course[${course.id}].credits`);
    assertValidGpa(course.gradePoint, `course[${course.id}].gradePoint`);
    semesterCredits += course.credits;
    semesterPoints += course.credits * course.gradePoint;
  }

  const totalCredits = completedCredits + semesterCredits;
  const semesterSgpa = semesterCredits === 0 ? 0 : semesterPoints / semesterCredits;
  const projectedCgpa =
    totalCredits === 0
      ? 0
      : (currentCgpa * completedCredits + semesterPoints) / totalCredits;

  return {
    semesterCredits,
    semesterSgpa,
    totalCredits,
    projectedCgpa,
  };
}
