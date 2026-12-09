import { getCachedTimetable } from '../../core/storage/client';

interface SlotLike {
  day: string;
  startTime: string;
  endTime: string;
  courseCode: string;
  courseTitle?: string;
  courseType?: string;
  venue?: string;
  slot?: string;
  faculty?: string;
}

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const BYDAY: Record<string, string> = { SUN: 'SU', MON: 'MO', TUE: 'TU', WED: 'WE', THU: 'TH', FRI: 'FR', SAT: 'SA' };
const GAP_MIN_MINUTES = 25;

let gapsOn = false;

/* ---------- helpers ---------- */
function slotsOf(cached: unknown): SlotLike[] {
  const isSlots = (v: unknown): v is SlotLike[] =>
    Array.isArray(v) && v.length > 0 && typeof v[0] === 'object' && v[0] !== null && 'startTime' in v[0];
  if (isSlots(cached)) {
    return cached;
  }
  if (cached && typeof cached === 'object') {
    for (const v of Object.values(cached as Record<string, unknown>)) {
      if (isSlots(v)) {
        return v;
      }
    }
  }
  return [];
}

function toMin(t: string | undefined): number | null {
  const m = /(\d{1,2}):(\d{2})\s*(AM|PM)?/i.exec(t ?? '');
  if (!m) {
    return null;
  }
  let hr = Number(m[1]);
  const ap = m[3]?.toUpperCase();
  if (ap === 'PM' && hr < 12) {
    hr += 12;
  }
  if (ap === 'AM' && hr === 12) {
    hr = 0;
  }
  return hr * 60 + Number(m[2]);
}

function dur(min: number): string {
  if (min < 60) {
    return `${min}m`;
  }
  const hr = Math.floor(min / 60);
  const mm = min % 60;
  return mm ? `${hr}h ${String(mm).padStart(2, '0')}m` : `${hr}h`;
}

function toast(text: string): void {
  const t = document.createElement('div');
  t.textContent = text;
  t.setAttribute(
    'style',
    'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483000;padding:10px 18px;' +
      'border-radius:999px;font:600 13px/1.2 inherit;color:#e8edf7;background:rgba(12,19,38,.92);' +
      'border:1px solid rgba(255,255,255,.14);box-shadow:0 12px 32px rgba(0,0,0,.45)',
  );
  document.body.appendChild(t);
  window.setTimeout(() => t.remove(), 2800);
}

/* ---------- .ics export ---------- */
const pad = (n: number): string => String(n).padStart(2, '0');
const ymd = (d: Date): string => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
const hms = (m: number): string => `${pad(Math.floor(m / 60))}${pad(m % 60)}00`;
const esc = (s: string): string =>
  s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

function fold(line: string): string {
  const out: string[] = [];
  let s = line;
  while (s.length > 73) {
    out.push(s.slice(0, 73));
    s = ` ${s.slice(73)}`;
  }
  out.push(s);
  return out.join('\r\n');
}

function buildIcs(slots: SlotLike[], untilYmd: string): { text: string; count: number } {
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//VTOP Helper//Timetable//EN',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:VIT-AP Timetable',
  ];
  const stamp = `${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`;
  const seen = new Set<string>();
  const today = new Date();
  let count = 0;

  for (const s of slots) {
    const day = s.day.toUpperCase().slice(0, 3);
    const idx = DAYS.indexOf(day);
    const a = toMin(s.startTime);
    const b = toMin(s.endTime);
    if (idx < 0 || a === null || b === null) {
      continue;
    }
    const key = `${s.courseCode}-${day}-${a}-${b}-${s.slot ?? ''}`;
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);

    const start = new Date(today);
    start.setDate(today.getDate() + ((idx - today.getDay() + 7) % 7));
    const date = ymd(start);
    const desc = [s.courseTitle, s.faculty ? `Faculty: ${s.faculty}` : '', s.slot ? `Slot: ${s.slot}` : '']
      .filter(Boolean)
      .join('\n');

    lines.push(
      'BEGIN:VEVENT',
      `UID:${key.replace(/[^A-Za-z0-9-]/g, '')}@vtop-helper`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${date}T${hms(a)}`,
      `DTEND:${date}T${hms(b)}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${BYDAY[day]};UNTIL=${untilYmd}T235959`,
      `SUMMARY:${esc(`${s.courseCode}${s.courseType ? ` ${s.courseType}` : ''}`)}`,
      `LOCATION:${esc(s.venue ?? '')}`,
      `DESCRIPTION:${esc(desc)}`,
      'END:VEVENT',
    );
    count += 1;
  }
  lines.push('END:VCALENDAR');
  return { text: lines.map(fold).join('\r\n') + '\r\n', count };
}

async function exportIcs(): Promise<void> {
  let slots: SlotLike[] = [];
  try {
    slots = slotsOf(await getCachedTimetable());
  } catch {
    /* ignore */
  }
  if (slots.length === 0) {
    toast('Open the Timetable page once so I can read your classes.');
    return;
  }
  const def = new Date();
  def.setDate(def.getDate() + 17 * 7);
  const answer = window.prompt(
    'Repeat classes weekly until (YYYY-MM-DD):',
    `${def.getFullYear()}-${pad(def.getMonth() + 1)}-${pad(def.getDate())}`,
  );
  if (answer === null) {
    return;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(answer.trim())) {
    toast('Please use the format YYYY-MM-DD.');
    return;
  }
  const { text, count } = buildIcs(slots, answer.trim().replace(/-/g, ''));
  const url = URL.createObjectURL(new Blob([text], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'vit-ap-timetable.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  toast(`Exported ${count} weekly classes. Open the file to add them to your calendar.`);
}

document.addEventListener('vh:export-ics', () => void exportIcs());

/* ---------- free-gap finder ---------- */
type Root = Document | ShadowRoot;

function deepFind(selector: string): Element | null {
  const direct = document.querySelector(selector);
  if (direct) {
    return direct;
  }
  const walk = (root: ParentNode): Element | null => {
    for (const el of root.querySelectorAll('*')) {
      const sr = (el as HTMLElement).shadowRoot;
      if (sr) {
        const hit = sr.querySelector(selector) ?? walk(sr);
        if (hit) {
          return hit;
        }
      }
    }
    return null;
  };
  return walk(document);
}

const GAP_CSS = `
.vh-gap {
  position: absolute; left: 4px; right: 4px; z-index: 1; display: flex; align-items: center; justify-content: center;
  border-radius: 10px; pointer-events: none; box-sizing: border-box;
  border: 1px dashed rgba(70, 196, 184, 0.6);
  background: repeating-linear-gradient(135deg, rgba(70, 196, 184, 0.12) 0 8px, rgba(70, 196, 184, 0.03) 8px 16px);
  color: #7ee8dc; font-size: 11px; font-weight: 700; letter-spacing: 0.02em; overflow: hidden; white-space: nowrap;
}
.vh-tt-root[data-theme="light"] .vh-gap {
  border-color: rgba(13, 148, 136, 0.52);
  background: repeating-linear-gradient(135deg, rgba(20, 184, 166, 0.12) 0 8px, rgba(20, 184, 166, 0.03) 8px 16px);
  color: #0f766e;
}
`;

function ensureGapStyle(root: Root): void {
  if (root.querySelector('#vh-gap-style')) {
    return;
  }
  const style = document.createElement('style');
  style.id = 'vh-gap-style';
  style.textContent = GAP_CSS;
  (root instanceof Document ? root.head : root).appendChild(style);
}

function pxOf(v: string): number {
  return Number.parseFloat(v) || 0;
}

function applyGaps(root: Root): void {
  const blocks = [...root.querySelectorAll<HTMLElement>('.vh-tt-block')];

  // px per minute, from the longest block's own time label
  let ppm = 0;
  let bestMins = 0;
  for (const b of blocks) {
    const label = b.querySelector('.vh-tt-block-time')?.textContent ?? '';
    const times = [...label.matchAll(/\d{1,2}:\d{2}\s*(?:AM|PM)?/gi)].map((m) => toMin(m[0]));
    const [s, e] = times;
    if (s != null && e != null && e - s > bestMins) {
      bestMins = e - s;
      ppm = pxOf(b.style.height) / (e - s);
    }
  }

  const groups = new Map<HTMLElement, HTMLElement[]>();
  for (const b of blocks) {
    const p = b.parentElement;
    if (p) {
      const list = groups.get(p) ?? [];
      list.push(b);
      groups.set(p, list);
    }
  }

  for (const [parent, list] of groups) {
    const gaps: Array<{ top: number; height: number; minutes: number }> = [];
    if (gapsOn && ppm > 0) {
      const iv = list
        .map((b) => [pxOf(b.style.top), pxOf(b.style.top) + pxOf(b.style.height)] as [number, number])
        .sort((x, y) => x[0] - y[0]);
      const merged: Array<[number, number]> = [];
      for (const cur of iv) {
        const last = merged[merged.length - 1];
        if (last && cur[0] <= last[1]) {
          last[1] = Math.max(last[1], cur[1]);
        } else {
          merged.push([cur[0], cur[1]]);
        }
      }
      for (let i = 0; i + 1 < merged.length; i += 1) {
        const a = merged[i]!;
        const b = merged[i + 1]!;
        const minutes = (b[0] - a[1]) / ppm;
        if (minutes >= GAP_MIN_MINUTES) {
          gaps.push({ top: a[1] + 2, height: b[0] - a[1] - 4, minutes: Math.round(minutes) });
        }
      }
    }
    const sig = gapsOn ? JSON.stringify(gaps) : '';
    if ((parent.dataset.vhGaps ?? '') === sig) {
      continue;
    }
    parent.dataset.vhGaps = sig;
    parent.querySelectorAll(':scope > .vh-gap').forEach((n) => n.remove());
    for (const g of gaps) {
      const d = document.createElement('div');
      d.className = 'vh-gap';
      d.style.top = `${g.top}px`;
      d.style.height = `${g.height}px`;
      d.textContent = `Free · ${dur(g.minutes)}`;
      parent.appendChild(d);
    }
  }
}

/* ---------- controls ---------- */
const observed = new WeakSet<Node>();
let timer: number | undefined;
let lastRoot: Root | null = null;

function makeButton(text: string, mark: string): HTMLButtonElement {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'vh-tt-btn';
  b.textContent = text;
  b.setAttribute('data-vh-tt-tool', mark);
  return b;
}

function mount(): void {
  const controls = deepFind('.vh-tt-controls');
  if (!controls) {
    return;
  }
  const root = controls.getRootNode() as Root;
  lastRoot = root;
  ensureGapStyle(root);

  if (!observed.has(root)) {
    observed.add(root);
    if (root !== document) {
      new MutationObserver(schedule).observe(root, { childList: true, subtree: true });
    }
  }

  if (!controls.querySelector('[data-vh-tt-tool="export"]')) {
    const exp = makeButton('Export .ics', 'export');
    exp.title = 'Download your timetable as a calendar file';
    exp.addEventListener('click', () => void exportIcs());
    controls.appendChild(exp);
  }
  if (!controls.querySelector('[data-vh-tt-tool="gaps"]')) {
    const gap = makeButton(gapsOn ? 'Free gaps: On' : 'Find free gaps', 'gaps');
    gap.title = 'Highlight free time between classes';
    gap.setAttribute('aria-pressed', String(gapsOn));
    gap.addEventListener('click', () => {
      gapsOn = !gapsOn;
      gap.textContent = gapsOn ? 'Free gaps: On' : 'Find free gaps';
      gap.setAttribute('aria-pressed', String(gapsOn));
      if (lastRoot) {
        applyGaps(lastRoot);
      }
    });
    controls.appendChild(gap);
  }
  applyGaps(root);
}

function schedule(): void {
  window.clearTimeout(timer);
  timer = window.setTimeout(mount, 250);
}

let started = false;
function start(): void {
  if (started || window.top !== window || !document.body) {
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
