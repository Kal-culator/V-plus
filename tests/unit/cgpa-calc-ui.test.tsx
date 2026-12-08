import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import { setCachedTimetable } from '../../src/core/storage/client';
import { DEFAULT_SETTINGS } from '../../src/core/storage/schema';
import { CgpaCalcPanel } from '../../src/features/cgpa-calc';
import { parseGradeHistory } from '../../src/parsers/grades';
import { parseTimetable } from '../../src/parsers/timetable';
import gradeHistoryHtml from '../fixtures/grade-history.html?raw';
import timetableHtml from '../fixtures/timetable.html?raw';

function loadParsedGrades() {
  const doc = new DOMParser().parseFromString(gradeHistoryHtml, 'text/html');
  const res = parseGradeHistory(doc);
  if (!res.ok) {
    throw new Error('Expected grade-history fixture to parse');
  }
  return res.data;
}

describe('CGPA & Target CGPA Planner Shadow DOM UI', () => {
  beforeEach(() => {
    fakeBrowser.reset();
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('pre-fills parsed CGPA & graded credits and handles reachable, unreachable, and already-met targets', () => {
    const gradeData = loadParsedGrades();

    render(<CgpaCalcPanel gradeData={gradeData} settings={DEFAULT_SETTINGS} />);

    const currCgpaInput = screen.getByLabelText(/^Current CGPA$/i) as HTMLInputElement;
    const doneCreditsInput = screen.getByLabelText(/^Completed Credits$/i) as HTMLInputElement;
    const targetCgpaInput = screen.getByLabelText(/^Target CGPA$/i) as HTMLInputElement;
    const nextCreditsInput = screen.getByLabelText(/^Next Sem Credits$/i) as HTMLInputElement;

    expect(currCgpaInput.value).toBe('7.53');
    expect(doneCreditsInput.value).toBe('40');

    // Reachable case: target 7.90 with 24 next credits => (7.90*64 - 7.53*40)/24 = 8.5167 -> 8.52
    fireEvent.input(targetCgpaInput, { target: { value: '7.90' } });
    fireEvent.input(nextCreditsInput, { target: { value: '24' } });
    expect(screen.getByTestId('required-sgpa').textContent).toContain('8.52');

    // Unreachable case: target 9.50 with 24 next credits => > 10.0; max = (7.53*40 + 10*24)/64 = 8.46
    fireEvent.input(targetCgpaInput, { target: { value: '9.50' } });
    expect(screen.getByText(/Unreachable in one semester/i)).toBeTruthy();
    expect(screen.getByTestId('max-possible-cgpa').textContent).toContain('8.46');

    // Already met even at 0.0 SGPA: target 4.00
    fireEvent.input(targetCgpaInput, { target: { value: '4.00' } });
    expect(screen.getByText(/Already achieved/i)).toBeTruthy();
  });

  it('groups cached timetable courses into per-course grade sliders and computes live SGPA & CGPA', async () => {
    const gradeData = loadParsedGrades();
    const ttDoc = new DOMParser().parseFromString(timetableHtml, 'text/html');
    const parsedTt = parseTimetable(ttDoc);
    if (!parsedTt.ok) throw new Error('Expected timetable fixture to parse');

    await setCachedTimetable({
      semesterLabel: parsedTt.data.semesterLabel,
      updatedAt: 1733660000000,
      slots: parsedTt.data.slots,
      courses: parsedTt.data.courses,
    });

    render(
      <CgpaCalcPanel
        gradeData={gradeData}
        cachedCourses={parsedTt.data.courses}
        settings={DEFAULT_SETTINGS}
      />,
    );

    // MAT1010 had Embedded Theory (3) + Embedded Lab (1) -> grouped into 4 credits
    const matRow = screen.getByTestId('slider-course-MAT1010');
    const matCredits = matRow.querySelector('input[type="number"]') as HTMLInputElement;
    expect(matCredits.value).toBe('4');

    // Move MAT1010 slider to index 6 (S = 10), check live SGPA updates
    const matSlider = matRow.querySelector('input[type="range"]') as HTMLInputElement;
    expect(matSlider).not.toBeNull();
    fireEvent.input(matSlider, { target: { value: '6' } });
    expect(matRow.textContent).toContain('S (10)');

    // Add a manual course row and verify live SGPA container exists
    fireEvent.click(screen.getByRole('button', { name: /\+ Add Course/i }));
    expect(screen.getByTestId('live-sem-sgpa').textContent).toMatch(/\d+\.\d{2}/);
  });

  it('masks CGPA and SGPA numbers when Privacy Mode is enabled', () => {
    const gradeData = loadParsedGrades();
    render(
      <CgpaCalcPanel
        gradeData={gradeData}
        settings={{
          ...DEFAULT_SETTINGS,
          features: { ...DEFAULT_SETTINGS.features, privacyMode: true },
        }}
      />,
    );

    expect(screen.getByTestId('required-sgpa').textContent).toBe('••••');
    expect(screen.getByTestId('live-sem-sgpa').textContent).toBe('••••');
  });
});
