import { describe, expect, it } from 'vitest';
import { parseGradeHistory } from '../../src/parsers/grades';
import gradeHistoryHtml from '../fixtures/grade-history.html?raw';

function makeDoc(html: string): Document {
  return new DOMParser().parseFromString(html, 'text/html');
}

describe('grade history DOM parser', () => {
  it('parses CGPA summary, earned vs graded credits (excluding P), and completed courses', () => {
    const doc = makeDoc(gradeHistoryHtml);
    const result = parseGradeHistory(doc);

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.data.creditsRegistered).toBe(42);
    expect(result.data.creditsEarned).toBe(42);
    expect(result.data.gradedCredits).toBe(40);
    expect(result.data.cgpa).toBe(7.53);
    expect(result.data.gradeCounts).toEqual({
      S: 0,
      A: 2,
      B: 4,
      C: 4,
      D: 1,
      E: 0,
      F: 0,
      N: 0,
    });

    expect(result.data.courses).toHaveLength(12);
    expect(result.data.courses[0]).toMatchObject({
      courseCode: 'CSE1012',
      courseTitle: 'Problem Solving using Python',
      courseType: 'ETL',
      credits: 4,
      grade: 'B',
      gradePoint: 8,
    });

    // Non-graded Pass course MGT1001 has gradePoint: null
    const passCourse = result.data.courses.find((c) => c.courseCode === 'MGT1001');
    expect(passCourse).toMatchObject({
      credits: 2,
      grade: 'P',
      gradePoint: null,
    });
  });

  it('returns { ok: false } gracefully when grade history form or CGPA summary is missing', () => {
    expect(parseGradeHistory(makeDoc('<div>Not grades</div>'))).toEqual({
      ok: false,
      reason: 'grade-history-not-found',
    });

    const noCgpa = makeDoc('<form id="studentGradeView"></form>');
    expect(parseGradeHistory(noCgpa)).toEqual({
      ok: false,
      reason: 'no-grade-summary',
    });
  });
});
