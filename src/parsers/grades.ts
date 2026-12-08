import {
  gradeToPoints,
  type VitGradeLetter,
} from '../core/calculators/cgpa';
import { cleanText } from './shared';

export interface ParsedGradeCourse {
  courseCode: string;
  courseTitle: string;
  courseType: string;
  credits: number;
  grade: string;
  gradePoint: number | null;
  examMonth: string;
  resultDeclared: string;
}

export type GradeCounts = Record<VitGradeLetter, number>;

export interface ParsedGradeHistory {
  creditsRegistered: number;
  creditsEarned: number;
  gradedCredits: number;
  cgpa: number;
  gradeCounts: GradeCounts;
  courses: ParsedGradeCourse[];
}

export type ParseGradeHistoryResult =
  | { ok: true; data: ParsedGradeHistory }
  | {
      ok: false;
      reason: 'grade-history-not-found' | 'no-grade-summary';
    };

function parseNonNegativeNum(raw: string): number | null {
  const n = Number(raw);
  return raw !== '' && Number.isFinite(n) && n >= 0 ? n : null;
}

function parseCourses(form: Element): ParsedGradeCourse[] {
  const rows = form.querySelectorAll(
    '.col-md-12:nth-of-type(2) tr.tableContent:not([id^="detailsView_"])',
  );
  const courses: ParsedGradeCourse[] = [];

  for (const row of rows) {
    const cells = row.querySelectorAll(':scope > td');
    if (cells.length < 8) {
      continue;
    }
    const courseCode = cleanText(cells[1]);
    const courseTitle = cleanText(cells[2]);
    const courseType = cleanText(cells[3]);
    const credits = parseNonNegativeNum(cleanText(cells[4]));
    const grade = cleanText(cells[5]).toUpperCase();
    const examMonth = cleanText(cells[6]);
    const resultDeclared = cleanText(cells[7]);

    if (!courseCode || credits === null || !grade) {
      continue;
    }

    courses.push({
      courseCode,
      courseTitle,
      courseType,
      credits,
      grade,
      gradePoint: gradeToPoints(grade),
      examMonth,
      resultDeclared,
    });
  }

  return courses;
}

/**
 * Parse VTOP's Student Grade History page (#studentGradeView) for CGPA, credits, and completed courses.
 */
export function parseGradeHistory(doc: Document): ParseGradeHistoryResult {
  const form = doc.querySelector('#studentGradeView');
  if (!form) {
    return { ok: false, reason: 'grade-history-not-found' };
  }

  const summaryCells = form.querySelectorAll('.box table.table tbody tr td');
  if (summaryCells.length < 11) {
    return { ok: false, reason: 'no-grade-summary' };
  }

  const creditsRegistered = parseNonNegativeNum(cleanText(summaryCells[0]));
  const creditsEarned = parseNonNegativeNum(cleanText(summaryCells[1]));
  const cgpa = parseNonNegativeNum(cleanText(summaryCells[2]));

  if (
    creditsRegistered === null ||
    creditsEarned === null ||
    cgpa === null ||
    cgpa > 10
  ) {
    return { ok: false, reason: 'no-grade-summary' };
  }

  const countValues = [3, 4, 5, 6, 7, 8, 9, 10].map(
    (idx) => parseNonNegativeNum(cleanText(summaryCells[idx])) ?? 0,
  );

  const courses = parseCourses(form);
  const gradedCredits = courses.reduce(
    (sum, c) => (c.gradePoint !== null ? sum + c.credits : sum),
    0,
  );

  return {
    ok: true,
    data: {
      creditsRegistered,
      creditsEarned,
      gradedCredits,
      cgpa,
      gradeCounts: {
        S: countValues[0] ?? 0,
        A: countValues[1] ?? 0,
        B: countValues[2] ?? 0,
        C: countValues[3] ?? 0,
        D: countValues[4] ?? 0,
        E: countValues[5] ?? 0,
        F: countValues[6] ?? 0,
        N: countValues[7] ?? 0,
      },
      courses,
    },
  };
}
