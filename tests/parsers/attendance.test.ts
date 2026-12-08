import { describe, expect, it } from 'vitest';
import { parseAttendance } from '../../src/parsers/attendance';
import attendanceHtml from '../fixtures/attendance.html?raw';

function makeDoc(html: string): Document {
  return new DOMParser().parseFromString(html, 'text/html');
}

describe('attendance DOM parser', () => {
  it('parses semester, courses, theory vs lab types, session weight, and double-dash titles from real VTOP HTML', () => {
    const doc = makeDoc(attendanceHtml);
    const result = parseAttendance(doc);

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.data.semesterLabel).toBe('Winter Semester 2026-27 - AMR');
    expect(result.data.courses).toHaveLength(5);

    expect(result.data.courses[0]).toMatchObject({
      courseCode: 'CSE1005',
      courseTitle: 'Software Engineering',
      courseType: 'THEORY',
      classId: 'AP2026275000144',
      slot: 'A2+TA2+TAA2',
      venue: '511',
      attended: 3,
      total: 3,
      reportedPercent: 100,
      defaultSessionWeight: 1,
    });

    // Zero classes case
    expect(result.data.courses[1]).toMatchObject({
      courseCode: 'CSE1021',
      attended: 0,
      total: 0,
      reportedPercent: 0,
    });

    // Lab block L3+L4 defaults to weight 2
    expect(result.data.courses[3]).toMatchObject({
      courseCode: 'MAT1010',
      courseTitle: 'Probability and Statistics',
      courseType: 'LAB',
      slot: 'L3+L4',
      venue: '121',
      attended: 2,
      total: 2,
      defaultSessionWeight: 2,
    });

    // Title containing " - " preserves full title cleanly
    expect(result.data.courses[4]).toMatchObject({
      courseCode: 'STS2011',
      courseTitle: 'Qualitative and Quantitative Skills Practice - II',
      courseType: 'THEORY',
      attended: 6,
      total: 8,
    });
  });

  it('returns { ok: false } gracefully when attendance table is missing or empty', () => {
    expect(parseAttendance(makeDoc('<div id="viewStudentAttendance"></div>'))).toEqual({
      ok: false,
      reason: 'attendance-table-not-found',
    });

    const emptyRows = makeDoc(
      '<table id="AttendanceDetailDataTable"><tbody><tr><td colspan="10">No data</td></tr></tbody></table>',
    );
    expect(parseAttendance(emptyRows)).toEqual({
      ok: false,
      reason: 'no-attendance-rows',
    });
  });
});
