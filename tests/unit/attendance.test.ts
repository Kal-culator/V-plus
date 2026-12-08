import { describe, expect, it } from 'vitest';
import { calculateAttendance } from '../../src/core/calculators/attendance';

describe('attendance calculation engine', () => {
  it('handles 0 total classes cleanly without NaN or division by zero', () => {
    const res = calculateAttendance({ attended: 0, total: 0, targetPercent: 75 });

    expect(res.currentPercent).toBe(0);
    expect(res.meetsTarget).toBe(false);
    expect(res.canBunkSessions).toBe(0);
    expect(res.needSessions).toBe(0);
    expect(res.reachable).toBe(true);
    expect(res.status).toBe('no-classes');
  });

  it('handles exact threshold boundary (75.0% and 80.0%) without off-by-one float drift', () => {
    const exact75 = calculateAttendance({ attended: 3, total: 4, targetPercent: 75 });
    expect(exact75.currentPercent).toBe(75);
    expect(exact75.meetsTarget).toBe(true);
    expect(exact75.canBunkSessions).toBe(0);
    expect(exact75.needSessions).toBe(0);
    expect(exact75.status).toBe('borderline');

    const exact80 = calculateAttendance({ attended: 24, total: 30, targetPercent: 80 });
    expect(exact80.currentPercent).toBe(80);
    expect(exact80.meetsTarget).toBe(true);
    expect(exact80.canBunkSessions).toBe(0);
    expect(exact80.needSessions).toBe(0);
    expect(exact80.status).toBe('borderline');
  });

  it('calculates safe bunk count and recovery count accurately for theory (weight 1)', () => {
    // 76/100 @ 75%: can skip 1 -> 76/101 = 75.25%, 2 -> 76/102 = 74.51%
    const safe = calculateAttendance({ attended: 76, total: 100, targetPercent: 75 });
    expect(safe.canBunkSessions).toBe(1);
    expect(safe.canBunkClasses).toBe(1);
    expect(safe.needSessions).toBe(0);
    expect(safe.status).toBe('safe');

    // 2/4 (50%) @ 75%: needs 4 consecutive classes -> 6/8 = 75%
    const shortage = calculateAttendance({ attended: 2, total: 4, targetPercent: 75 });
    expect(shortage.meetsTarget).toBe(false);
    expect(shortage.canBunkSessions).toBe(0);
    expect(shortage.needSessions).toBe(4);
    expect(shortage.needClasses).toBe(4);
    expect(shortage.status).toBe('shortage');
  });

  it('handles 100% attendance and unreachable 100% target without division by zero', () => {
    const full = calculateAttendance({ attended: 20, total: 20, targetPercent: 75 });
    expect(full.currentPercent).toBe(100);
    expect(full.canBunkSessions).toBe(6); // 20 / 26 = 76.92%, 20 / 27 = 74.07%
    expect(full.needSessions).toBe(0);
    expect(full.status).toBe('safe');

    const target100Exact = calculateAttendance({ attended: 10, total: 10, targetPercent: 100 });
    expect(target100Exact.meetsTarget).toBe(true);
    expect(target100Exact.canBunkSessions).toBe(0);
    expect(target100Exact.reachable).toBe(true);

    const target100Missed = calculateAttendance({ attended: 9, total: 10, targetPercent: 100 });
    expect(target100Missed.meetsTarget).toBe(false);
    expect(target100Missed.reachable).toBe(false);
    expect(target100Missed.needSessions).toBe(Number.POSITIVE_INFINITY);
    expect(target100Missed.status).toBe('unreachable');
  });

  it('applies theory vs lab session weightage (weight = 2 for lab blocks)', () => {
    // 10/10 lab units @ 75%: 10/12 = 83.33% (1 session), 10/14 = 71.43% (2 sessions)
    const labSafe = calculateAttendance({
      attended: 10,
      total: 10,
      targetPercent: 75,
      sessionWeight: 2,
    });
    expect(labSafe.canBunkSessions).toBe(1);
    expect(labSafe.canBunkClasses).toBe(2);

    // 4/8 (50%) @ 75%, weight = 2: needs 4 lab sessions = 8 units -> 12/16 = 75%
    const labNeed = calculateAttendance({
      attended: 4,
      total: 8,
      targetPercent: 75,
      sessionWeight: 2,
    });
    expect(labNeed.needSessions).toBe(4);
    expect(labNeed.needClasses).toBe(8);
  });

  it('simulates + (attend) and - (skip) session buttons live', () => {
    // Base 2/4 (50%), simulate attending 2 theory classes and skipping 1 -> 4/7 = 57.14%, needs 3 -> 7/10 = 70%? Wait: (4+k)/(7+k) >= 0.75 => 4+k >= 5.25 + 0.75k => 0.25k >= 1.25 => k = 5 (9/12=75%)
    const simulated = calculateAttendance({
      attended: 2,
      total: 4,
      targetPercent: 75,
      sessionWeight: 1,
      simulatedAttendCount: 2,
      simulatedSkipCount: 1,
    });
    expect(simulated.attended).toBe(4);
    expect(simulated.total).toBe(7);
    expect(simulated.needSessions).toBe(5);

    // Lab weight 2: base 4/8 + 4 simulated attend sessions (+8/+8) => 12/16 = 75%
    const labSimulated = calculateAttendance({
      attended: 4,
      total: 8,
      targetPercent: 75,
      sessionWeight: 2,
      simulatedAttendCount: 4,
    });
    expect(labSimulated.attended).toBe(12);
    expect(labSimulated.total).toBe(16);
    expect(labSimulated.currentPercent).toBe(75);
    expect(labSimulated.meetsTarget).toBe(true);
    expect(labSimulated.needSessions).toBe(0);
  });

  it('marks 9-pointer mode as exempt while still reporting accurate percentage', () => {
    const ninePtr = calculateAttendance({
      attended: 5,
      total: 20,
      targetPercent: 75,
      isNinePointer: true,
    });
    expect(ninePtr.currentPercent).toBe(25);
    expect(ninePtr.meetsTarget).toBe(true);
    expect(ninePtr.needSessions).toBe(0);
    expect(ninePtr.canBunkSessions).toBe(0);
    expect(ninePtr.status).toBe('exempt-nine-pointer');
  });

  it('rejects invalid inputs with RangeError', () => {
    expect(() => calculateAttendance({ attended: -1, total: 10 })).toThrow(RangeError);
    expect(() => calculateAttendance({ attended: 11, total: 10 })).toThrow(RangeError);
    expect(() => calculateAttendance({ attended: 5, total: 10, targetPercent: 0 })).toThrow(RangeError);
    expect(() => calculateAttendance({ attended: 5, total: 10, targetPercent: 105 })).toThrow(RangeError);
    expect(() => calculateAttendance({ attended: 5, total: 10, sessionWeight: 0 })).toThrow(RangeError);
  });
});
