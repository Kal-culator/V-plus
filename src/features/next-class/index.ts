import { getCachedTimetable } from '../../core/storage/client';
import { ensureStyle, h } from '../insights/shared';

interface SlotLike {
  day: string;
  startTime: string;
  endTime: string;
  courseCode: string;
  courseTitle?: string;
  venue?: string;
  slot?: string;
  faculty?: string;
}

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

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

interface P {
  s: SlotLike;
  d: string;
  a: number;
  b: number;
}

type State =
  | { kind: 'live'; p: P; left: number }
  | { kind: 'next'; p: P; inMin: number }
  | { kind: 'later'; p: P; day: string }
  | null;

function compute(slots: SlotLike[], now: Date): State {
  const parsed: P[] = [];
  for (const s of slots) {
    const a = toMin(s.startTime);
    const b = toMin(s.endTime);
    if (a !== null && b !== null) {
      parsed.push({ s, d: s.day.toUpperCase().slice(0, 3), a, b });
    }
  }
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const today = DAYS[now.getDay()] ?? '';
  const live = parsed.filter((x) => x.d === today && x.a <= nowMin && nowMin < x.b).sort((x, y) => x.b - y.b)[0];
  if (live) {
    return { kind: 'live', p: live, left: live.b - nowMin };
  }
  const next = parsed.filter((x) => x.d === today && x.a > nowMin).sort((x, y) => x.a - y.a)[0];
  if (next) {
    return { kind: 'next', p: next, inMin: next.a - nowMin };
  }
  for (let off = 1; off <= 7; off += 1) {
    const day = DAYS[(now.getDay() + off) % 7] ?? '';
    const first = parsed.filter((x) => x.d === day).sort((x, y) => x.a - y.a)[0];
    if (first) {
      return { kind: 'later', p: first, day };
    }
  }
  return null;
}

let slots: SlotLike[] = [];
let pill: HTMLElement | null = null;

async function reload(): Promise<void> {
  try {
    slots = slotsOf(await getCachedTimetable());
  } catch {
    /* ignore */
  }
}

function ensurePill(): HTMLElement {
  if (pill && pill.isConnected) {
    return pill;
  }
  ensureStyle();
  pill = h('div');
  pill.id = 'vh-next-class';
  pill.addEventListener('click', () => {
    const link = [...document.querySelectorAll<HTMLElement>('nav#vtopHeader a')].find((a) =>
      /timetable/i.test(a.textContent ?? ''),
    );
    link?.click();
  });
  document.body.appendChild(pill);
  return pill;
}

function update(): void {
  const nav = document.querySelector('nav#vtopHeader');
  const state = nav ? compute(slots, new Date()) : null;
  if (!nav || !state) {
    pill?.classList.remove('show');
    return;
  }
  const el = ensurePill();
  const r = nav.getBoundingClientRect();
  el.style.top = `${r.top + r.height / 2}px`;

  const s = state.p.s;
  const place = s.venue || s.slot || '';
  const tag = state.kind === 'live' ? 'Now' : 'Next';
  const when =
    state.kind === 'live'
      ? `${dur(state.left)} left`
      : state.kind === 'next'
        ? `in ${dur(state.inMin)}`
        : `${state.day.charAt(0)}${state.day.slice(1).toLowerCase()} ${s.startTime}`;

  el.className = `show ${state.kind === 'live' ? 'live' : ''}`;
  el.title = `${s.courseTitle ?? s.courseCode} · ${s.startTime}–${s.endTime}${s.faculty ? ` · ${s.faculty}` : ''}`;
  el.replaceChildren(
    h('span', 'vh-nc-dot'),
    h('span', 'vh-nc-tag', tag),
    h('span', 'vh-nc-main', place ? `${s.courseCode} · ${place}` : s.courseCode),
    h('span', 'vh-nc-when', when),
  );
}

function start(): void {
  if (window.top !== window) {
    return;
  }
  void reload().then(update);
  window.setInterval(update, 15000);
  window.setInterval(() => void reload(), 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      void reload().then(update);
    }
  });
  window.addEventListener('resize', update);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
