import { describe, expect, it } from 'vitest';
import { parseTimetable } from '../../src/parsers/timetable';
import timetableHtml from '../fixtures/timetable.html?raw';

function makeDoc(html: string): Document {
  return new DOMParser().parseFromString(html, 'text/html');
}

describe('timetable DOM parser', () => {
  it('parses semester, registered courses, and scheduled Theory + Lab slots from real VTOP timetable HTML', () => {
    const doc = makeDoc(timetableHtml);
    const result = parseTimetable(doc);

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.data.semesterLabel).toBe('Winter Semester 2026-27');
    expect(result.data.totalCredits).toBe(10);
    expect(result.data.courses).toHaveLength(5);

    const matLabCourse = result.data.courses.find(
      (c) => c.courseCode === 'MAT1010' && c.courseType === 'LAB',
    );
    expect(matLabCourse).toMatchObject({
      courseCode: 'MAT1010',
      courseTitle: 'Probability and Statistics',
      courseType: 'LAB',
      credits: 1,
      slot: 'L3+L4',
      venue: '121-CB',
      faculty: 'FACULTY_MAT_LAB',
    });

    // Theory slot on TUE at 09:00-09:50 (A1-STS2011-TH-324-CB-ALL)
    const stsTue = result.data.slots.find(
      (s) => s.day === 'TUE' && s.slot === 'A1',
    );
    expect(stsTue).toEqual({
      courseCode: 'STS2011',
      courseTitle: 'Qualitative and Quantitative Skills Practice - II',
      courseType: 'THEORY',
      slot: 'A1',
      day: 'TUE',
      startTime: '09:00',
      endTime: '09:50',
      venue: '324-CB',
      faculty: 'FACULTY_STS',
    });

    // Theory slot on TUE afternoon 15:00-15:50 (A2-CSE1005-TH-511-CB-ALL)
    const seTue = result.data.slots.find(
      (s) => s.day === 'TUE' && s.slot === 'A2',
    );
    expect(seTue).toEqual({
      courseCode: 'CSE1005',
      courseTitle: 'Software Engineering',
      courseType: 'THEORY',
      slot: 'A2',
      day: 'TUE',
      startTime: '15:00',
      endTime: '15:50',
      venue: '511-CB',
      faculty: 'FACULTY_SE',
    });

    // Lab slots L3 (09:50-10:40) and L4 (10:41-11:30) use LAB timing row, NOT THEORY timing row!
    const labL3 = result.data.slots.find(
      (s) => s.day === 'TUE' && s.slot === 'L3',
    );
    const labL4 = result.data.slots.find(
      (s) => s.day === 'TUE' && s.slot === 'L4',
    );
    expect(labL3).toMatchObject({
      courseCode: 'MAT1010',
      courseType: 'LAB',
      startTime: '09:50',
      endTime: '10:40',
      venue: '121-CB',
      faculty: 'FACULTY_MAT_LAB',
    });
    expect(labL4).toMatchObject({
      courseCode: 'MAT1010',
      courseType: 'LAB',
      startTime: '10:40',
      endTime: '11:30',
      venue: '121-CB',
      faculty: 'FACULTY_MAT_LAB',
    });
  });

  it('distinguishes Theory vs Lab faculty/title when same courseCode has both components', () => {
    const doc = makeDoc(timetableHtml);
    const result = parseTimetable(doc);
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    const matTheory = result.data.slots.find(
      (s) => s.day === 'WED' && s.courseCode === 'MAT1010' && s.courseType === 'THEORY',
    );
    const matLab = result.data.slots.find(
      (s) => s.day === 'TUE' && s.courseCode === 'MAT1010' && s.courseType === 'LAB',
    );

    expect(matTheory?.faculty).toBe('FACULTY_MAT_TH');
    expect(matTheory?.venue).toBe('324-CB');
    expect(matLab?.faculty).toBe('FACULTY_MAT_LAB');
    expect(matLab?.venue).toBe('121-CB');
  });

  it('falls back gracefully with ok: false when #timeTableStyle is missing or unparseable', () => {
    const emptyDoc = makeDoc('<div id="studentTimeTable"><div id="loadMyFragment"></div></div>');
    expect(parseTimetable(emptyDoc)).toEqual({
      ok: false,
      reason: 'timetable-grid-not-found',
    });

    const brokenTableDoc = makeDoc('<table id="timeTableStyle"><tbody><tr><td>Bad</td></tr></tbody></table>');
    expect(parseTimetable(brokenTableDoc)).toEqual({
      ok: false,
      reason: 'invalid-timetable-structure',
    });
  });
});
