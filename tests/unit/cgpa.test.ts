import { describe, expect, it } from 'vitest';
import {
  calculateSemesterProjection,
  calculateTargetSgpa,
  gradeToPoints,
} from '../../src/core/calculators/cgpa';

describe('CGPA & Target CGPA calculation engine', () => {
  it('maps standard VIT letter grades to 10-point values', () => {
    expect(gradeToPoints('S')).toBe(10);
    expect(gradeToPoints('A')).toBe(9);
    expect(gradeToPoints('B')).toBe(8);
    expect(gradeToPoints('C')).toBe(7);
    expect(gradeToPoints('D')).toBe(6);
    expect(gradeToPoints('E')).toBe(5);
    expect(gradeToPoints('F')).toBe(0);
    expect(gradeToPoints('N')).toBe(0);
    expect(gradeToPoints('invalid')).toBeNull();
  });

  it('computes exact required SGPA when target is reachable', () => {
    // (8.5 * (60 + 20) - 8.0 * 60) / 20 = (680 - 480) / 20 = 10.0
    const boundary = calculateTargetSgpa({
      currentCgpa: 8.0,
      completedCredits: 60,
      targetCgpa: 8.5,
      nextSemCredits: 20,
    });
    expect(boundary.reachable).toBe(true);
    expect(boundary.requiredSgpa).toBeCloseTo(10.0, 6);
    expect(boundary.maxPossibleCgpa).toBeCloseTo(8.5, 6);
    expect(boundary.status).toBe('reachable');

    // (8.6 * (80 + 20) - 8.5 * 80) / 20 = (860 - 680) / 20 = 9.0
    const normal = calculateTargetSgpa({
      currentCgpa: 8.5,
      completedCredits: 80,
      targetCgpa: 8.6,
      nextSemCredits: 20,
    });
    expect(normal.reachable).toBe(true);
    expect(normal.requiredSgpa).toBeCloseTo(9.0, 6);
    expect(normal.status).toBe('reachable');
  });

  it('detects unreachable > 10.0 SGPA and reports maxPossibleCgpa achievable with 10.0 SGPA', () => {
    // (9.0 * (80 + 20) - 8.0 * 80) / 20 = (900 - 640) / 20 = 13.0 > 10.0
    // maxPossibleCgpa = (8.0 * 80 + 10.0 * 20) / 100 = 8.4
    const res = calculateTargetSgpa({
      currentCgpa: 8.0,
      completedCredits: 80,
      targetCgpa: 9.0,
      nextSemCredits: 20,
    });

    expect(res.reachable).toBe(false);
    expect(res.status).toBe('unreachable');
    expect(res.requiredSgpa).toBeCloseTo(13.0, 6);
    expect(res.maxPossibleCgpa).toBeCloseTo(8.4, 6);
  });

  it('distinguishes already-met target (<= 0 SGPA) vs maintaining above-target CGPA', () => {
    // 9.5 * 100 vs target 7.0 across 120 credits => 7.0*120 - 950 = -110 -> even 0 SGPA suffices
    const alreadyMet = calculateTargetSgpa({
      currentCgpa: 9.5,
      completedCredits: 100,
      targetCgpa: 7.0,
      nextSemCredits: 20,
    });
    expect(alreadyMet.reachable).toBe(true);
    expect(alreadyMet.requiredSgpa).toBe(0);
    expect(alreadyMet.status).toBe('already-met');

    // Current 9.0, target 8.5 -> already >= target now, needs 6.5 next sem to stay >= 8.5
    const maintain = calculateTargetSgpa({
      currentCgpa: 9.0,
      completedCredits: 80,
      targetCgpa: 8.5,
      nextSemCredits: 20,
    });
    expect(maintain.reachable).toBe(true);
    expect(maintain.requiredSgpa).toBeCloseTo(6.5, 6);
    expect(maintain.status).toBe('maintain');
  });

  it('handles 0 completed credits (first semester)', () => {
    const firstSem = calculateTargetSgpa({
      currentCgpa: 0,
      completedCredits: 0,
      targetCgpa: 8.75,
      nextSemCredits: 21,
    });
    expect(firstSem.reachable).toBe(true);
    expect(firstSem.requiredSgpa).toBeCloseTo(8.75, 6);
    expect(firstSem.maxPossibleCgpa).toBeCloseTo(10.0, 6);
  });

  it('computes live semester SGPA and resulting CGPA from course grade sliders', () => {
    // Completed: 8.5 across 40 cr = 340 pts.
    // Current sem: (4*10 + 3*9 + 3*8) / (4+3+3) = 91 / 10 = 9.1 SGPA
    // Projected CGPA: (340 + 91) / 50 = 431 / 50 = 8.62
    const projection = calculateSemesterProjection({
      currentCgpa: 8.5,
      completedCredits: 40,
      courses: [
        { id: 'c1', credits: 4, gradePoint: 10 },
        { id: 'c2', credits: 3, gradePoint: 9 },
        { id: 'c3', credits: 3, gradePoint: 8 },
      ],
    });

    expect(projection.semesterCredits).toBe(10);
    expect(projection.semesterSgpa).toBeCloseTo(9.1, 6);
    expect(projection.totalCredits).toBe(50);
    expect(projection.projectedCgpa).toBeCloseTo(8.62, 6);
  });

  it('handles empty or zero-credit semester projection safely', () => {
    const empty = calculateSemesterProjection({
      currentCgpa: 8.75,
      completedCredits: 60,
      courses: [],
    });
    expect(empty.semesterCredits).toBe(0);
    expect(empty.semesterSgpa).toBe(0);
    expect(empty.projectedCgpa).toBeCloseTo(8.75, 6);
  });

  it('rejects out-of-range inputs with RangeError', () => {
    expect(() =>
      calculateTargetSgpa({
        currentCgpa: 10.5,
        completedCredits: 40,
        targetCgpa: 8.5,
        nextSemCredits: 20,
      }),
    ).toThrow(RangeError);
    expect(() =>
      calculateTargetSgpa({
        currentCgpa: 8.0,
        completedCredits: 40,
        targetCgpa: 8.5,
        nextSemCredits: 0,
      }),
    ).toThrow(RangeError);
    expect(() =>
      calculateSemesterProjection({
        currentCgpa: 8.0,
        completedCredits: -1,
        courses: [],
      }),
    ).toThrow(RangeError);
    expect(() =>
      calculateSemesterProjection({
        currentCgpa: 8.0,
        completedCredits: 20,
        courses: [{ id: 'bad', credits: 3, gradePoint: 11 }],
      }),
    ).toThrow(RangeError);
  });
});
