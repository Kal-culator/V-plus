import type { CourseKind } from '../core/storage/schema';

/** Normalize inner text whitespace from scraped VTOP DOM nodes. */
export function cleanText(el: Element | null | undefined): string {
  return (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
}

/** Classify VTOP course/slot type labels into normalized CourseKind values. */
export function classifyCourseType(raw: string): CourseKind {
  const upper = raw.toUpperCase();
  if (upper.includes('LAB') || upper === 'ELA' || upper === 'LA' || upper === 'LO') {
    return 'LAB';
  }
  if (upper.includes('PROJECT') || upper === 'EPJ' || upper === 'PJ') {
    return 'PROJECT';
  }
  if (upper.includes('THEORY') || upper === 'TH' || upper === 'ETH' || upper === 'TO') {
    return 'THEORY';
  }
  return 'OTHER';
}

/**
 * Resolve active semester label from #semesterSubId or infer it from ClassNbr prefixes
 * when VTOP's AJAX fragment leaves "-- Choose Semester --" selected in DOM.
 */
export function parseSemesterLabel(
  doc: Document,
  classIds: readonly string[],
): string | null {
  const select = doc.querySelector('#semesterSubId');
  if (!(select instanceof HTMLSelectElement)) {
    return null;
  }
  const options = [...select.options];
  const explicit = options.find((opt) => opt.selected && opt.value.trim() !== '');
  if (explicit) {
    return cleanText(explicit);
  }
  if (select.value.trim() !== '') {
    const byValue = options.find((opt) => opt.value === select.value);
    if (byValue) {
      return cleanText(byValue);
    }
  }
  const sortedByLen = options
    .filter((opt) => opt.value.trim() !== '')
    .sort((a, b) => b.value.length - a.value.length);
  for (const opt of sortedByLen) {
    if (classIds.some((id) => id.startsWith(opt.value))) {
      return cleanText(opt);
    }
  }
  return null;
}
