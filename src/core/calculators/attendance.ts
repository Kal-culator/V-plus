export interface AttendanceCalcInput {
  attended: number;
  total: number;
  targetPercent?: number;
  sessionWeight?: number;
  isNinePointer?: boolean;
  simulatedAttendCount?: number;
  simulatedSkipCount?: number;
}

export type AttendanceStatus =
  | 'exempt-nine-pointer'
  | 'no-classes'
  | 'safe'
  | 'borderline'
  | 'shortage'
  | 'unreachable';

export interface AttendanceCalcResult {
  attended: number;
  total: number;
  targetPercent: number;
  sessionWeight: number;
  currentPercent: number;
  meetsTarget: boolean;
  canBunkSessions: number;
  canBunkClasses: number;
  needSessions: number;
  needClasses: number;
  reachable: boolean;
  status: AttendanceStatus;
}

const PERCENT_SCALE = 1000;
const FULL_PERCENT_SCALED = 100 * PERCENT_SCALE;

function assertValidInput(
  attended: number,
  total: number,
  targetPercent: number,
  sessionWeight: number,
  simAttend: number,
  simSkip: number,
): void {
  if (!Number.isFinite(attended) || !Number.isFinite(total) || attended < 0 || total < 0) {
    throw new RangeError('attended and total must be non-negative finite numbers');
  }
  if (attended > total) {
    throw new RangeError('attended cannot exceed total classes');
  }
  if (!Number.isFinite(targetPercent) || targetPercent <= 0 || targetPercent > 100) {
    throw new RangeError('targetPercent must be in (0, 100]');
  }
  if (!Number.isFinite(sessionWeight) || sessionWeight <= 0) {
    throw new RangeError('sessionWeight must be greater than 0');
  }
  if (!Number.isFinite(simAttend) || !Number.isFinite(simSkip) || simAttend < 0 || simSkip < 0) {
    throw new RangeError('simulated counts must be non-negative finite numbers');
  }
}

/**
 * Pure attendance calculator supporting exact threshold boundary checks,
 * theory/lab session weightage, 9-pointer mode, and live + / - simulation.
 */
export function calculateAttendance(input: AttendanceCalcInput): AttendanceCalcResult {
  const targetPercent = input.targetPercent ?? 75;
  const sessionWeight = input.sessionWeight ?? 1;
  const isNinePointer = input.isNinePointer ?? false;
  const simAttend = input.simulatedAttendCount ?? 0;
  const simSkip = input.simulatedSkipCount ?? 0;

  assertValidInput(
    input.attended,
    input.total,
    targetPercent,
    sessionWeight,
    simAttend,
    simSkip,
  );

  const attended = input.attended + simAttend * sessionWeight;
  const total = input.total + (simAttend + simSkip) * sessionWeight;
  const currentPercent = total === 0 ? 0 : (attended / total) * 100;

  if (isNinePointer) {
    return {
      attended,
      total,
      targetPercent,
      sessionWeight,
      currentPercent,
      meetsTarget: true,
      canBunkSessions: 0,
      canBunkClasses: 0,
      needSessions: 0,
      needClasses: 0,
      reachable: true,
      status: 'exempt-nine-pointer',
    };
  }

  if (total === 0) {
    return {
      attended,
      total,
      targetPercent,
      sessionWeight,
      currentPercent: 0,
      meetsTarget: false,
      canBunkSessions: 0,
      canBunkClasses: 0,
      needSessions: 0,
      needClasses: 0,
      reachable: true,
      status: 'no-classes',
    };
  }

  // Cross-multiply scaled integers to eliminate float drift at exact thresholds (e.g. 75.0%).
  const targetScaled = Math.round(targetPercent * PERCENT_SCALE);
  const lhs = attended * FULL_PERCENT_SCALED;
  const rhs = targetScaled * total;
  const meetsTarget = lhs >= rhs;

  if (meetsTarget) {
    const canBunkSessions = Math.floor((lhs - rhs) / (targetScaled * sessionWeight));
    return {
      attended,
      total,
      targetPercent,
      sessionWeight,
      currentPercent,
      meetsTarget: true,
      canBunkSessions,
      canBunkClasses: canBunkSessions * sessionWeight,
      needSessions: 0,
      needClasses: 0,
      reachable: true,
      status: canBunkSessions > 0 ? 'safe' : 'borderline',
    };
  }

  if (targetScaled >= FULL_PERCENT_SCALED) {
    return {
      attended,
      total,
      targetPercent,
      sessionWeight,
      currentPercent,
      meetsTarget: false,
      canBunkSessions: 0,
      canBunkClasses: 0,
      needSessions: Number.POSITIVE_INFINITY,
      needClasses: Number.POSITIVE_INFINITY,
      reachable: false,
      status: 'unreachable',
    };
  }

  const deficit = rhs - lhs;
  const gainPerSession = sessionWeight * (FULL_PERCENT_SCALED - targetScaled);
  const needSessions = Math.ceil(deficit / gainPerSession);

  return {
    attended,
    total,
    targetPercent,
    sessionWeight,
    currentPercent,
    meetsTarget: false,
    canBunkSessions: 0,
    canBunkClasses: 0,
    needSessions,
    needClasses: needSessions * sessionWeight,
    reachable: true,
    status: 'shortage',
  };
}
