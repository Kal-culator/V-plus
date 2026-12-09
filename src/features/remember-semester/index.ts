const KEY = 'vh:lastSemester';

function load(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
function save(text: string): void {
  try {
    localStorage.setItem(KEY, text);
  } catch {
    /* storage blocked: ignore */
  }
}

const handled = new WeakSet<HTMLSelectElement>();
const AUTO_COOLDOWN_MS = 15000;
let lastAuto = 0;

function isSemesterSelect(s: HTMLSelectElement): boolean {
  return [...s.options].filter((o) => /semester/i.test(o.text)).length >= 3;
}

function bind(select: HTMLSelectElement): void {
  if (handled.has(select) || !isSemesterSelect(select)) {
    return;
  }
  handled.add(select);
  select.addEventListener('change', () => {
    const text = select.selectedOptions[0]?.text.trim();
    if (select.value && text) {
      save(text);
    }
  });
  const saved = load();
  if (!saved || select.value) {
    return;
  }
  const match = [...select.options].find((o) => !o.hidden && o.text.trim() === saved);
  if (match && Date.now() - lastAuto > AUTO_COOLDOWN_MS) {
    lastAuto = Date.now();
    select.value = match.value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

let timer: number | undefined;
function run(): void {
  for (const s of document.querySelectorAll('select')) {
    bind(s);
  }
}
function schedule(): void {
  window.clearTimeout(timer);
  timer = window.setTimeout(run, 150);
}
function start(): void {
  schedule();
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
