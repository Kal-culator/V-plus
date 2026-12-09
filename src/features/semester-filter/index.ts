/**
 * Hides semester options older than the student's join year
 * (year taken from the registration number, e.g. 25BCE7885 -> 2025).
 */
function joinYear(doc: Document): number | null {
  const sources = [
    (doc.querySelector('input#authorizedID, input[name="authorizedID"]') as HTMLInputElement | null)?.value,
    doc.querySelector('#vtopHeader')?.textContent,
  ];
  for (const text of sources) {
    const m = text?.match(/\b(\d{2})[A-Z]{3}\d{3,5}\b/i);
    if (m) {
      return 2000 + Number(m[1]);
    }
  }
  return null;
}

function optionYear(opt: HTMLOptionElement): number | null {
  const m = (opt.text.match(/\b(20\d{2})\b/) ?? opt.value.match(/(20\d{2})/));
  return m ? Number(m[1]) : null;
}

function filterSelect(select: HTMLSelectElement, minYear: number): void {
  const options = [...select.options];
  const looksLikeSemester =
    options.filter((o) => /sem/i.test(o.text) && optionYear(o) !== null).length >= 3;
  if (!looksLikeSemester) {
    return;
  }
  for (const opt of options) {
    const year = optionYear(opt);
    const hide = year !== null && year < minYear;
    opt.hidden = hide;
    opt.style.display = hide ? 'none' : '';
  }
  const current = select.selectedOptions[0];
  if (current?.hidden) {
    const first = options.find((o) => !o.hidden && o.value !== '');
    if (first) {
      select.value = first.value;
    }
  }
}

function run(): void {
  const year = joinYear(document);
  if (!year) {
    return;
  }
  for (const select of document.querySelectorAll('select')) {
    filterSelect(select, year);
  }
}

let timer: number | undefined;
let started = false;
function schedule(): void {
  window.clearTimeout(timer);
  timer = window.setTimeout(run, 60);
}

function start(): void {
  if (started || !document.body) {
    return;
  }
  started = true;
  schedule();
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
