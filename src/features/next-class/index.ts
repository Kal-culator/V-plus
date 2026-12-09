import { vitapAdapter } from '../../adapters/vitap';
import {
  getActiveLiveTimetable,
  watchActiveLiveTimetable,
} from '../../core/storage/client';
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
let started = false;
let unwatchLiveTimetable: (() => void) | null = null;

async function reload(): Promise<void> {
  try {
    const cached = await getActiveLiveTimetable();
    if (cached !== null) {
      slots = slotsOf(cached);
    } else {
      slots = [];
    }
  } catch {
    /* ignore */
  }
}

function mountPillInHeader(doc: Document, el: HTMLElement): boolean {
  const barControl = doc.querySelector('#vtopHeaderBarControl');
  if (!barControl) {
    return false;
  }
  const beforeRight =
    barControl.querySelector('vtop-helper-nav-actions') ??
    barControl.querySelector('.navbar-nav.ms-auto') ??
    barControl.querySelector('.navbar-nav');
  if (beforeRight) {
    if (el.parentElement !== barControl || el.nextElementSibling !== beforeRight) {
      barControl.insertBefore(el, beforeRight);
    }
  } else if (el.parentElement !== barControl) {
    barControl.appendChild(el);
  }
  return true;
}

function ensurePill(doc: Document): HTMLElement {
  ensureStyle(doc);
  if (pill && pill.ownerDocument === doc && pill.isConnected) {
    mountPillInHeader(doc, pill);
    return pill;
  }
  const existing = doc.getElementById('vh-next-class');
  if (existing) {
    pill = existing;
    mountPillInHeader(doc, pill);
    return pill;
  }
  const btn = doc.createElement('button');
  btn.type = 'button';
  btn.id = 'vh-next-class';
  btn.dataset.vtopHelperHost = 'true';
  pill = btn;
  pill.addEventListener('click', () => {
    if (!vitapAdapter.triggerNav(doc, 'timetable').ok) {
      const link = [...doc.querySelectorAll<HTMLElement>('nav#vtopHeader a')].find((a) =>
        /timetable/i.test(a.textContent ?? ''),
      );
      link?.click();
    }
  });
  if (!mountPillInHeader(doc, pill)) {
    doc.body.appendChild(pill);
  }
  return pill;
}

function update(doc = document, now = new Date()): void {
  const nav = doc.querySelector('nav#vtopHeader');
  const state = nav ? compute(slots, now) : null;
  if (!nav || !state) {
    pill?.classList.remove('show', 'live');
    if (!nav && pill?.isConnected) {
      pill.remove();
    }
    return;
  }
  const winWidth = doc.defaultView?.innerWidth ?? 0;
  if (winWidth > 0 && winWidth < 992) {
    pill?.classList.remove('show', 'live');
    return;
  }

  const el = ensurePill(doc);
  // Let CSS flexbox handle pill sizing via clamp() and ellipsis instead of JS width math
  el.style.removeProperty('max-width');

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

/** Refresh and render the top navbar live/next class indicator pill inside #vtopHeaderBarControl. */
export async function syncNextClassPill(
  doc: Document = document,
  now: Date = new Date(),
): Promise<void> {
  await reload();
  update(doc, now);
}

function start(): void {
  if (started || window.top !== window) {
    return;
  }
  started = true;
  void reload().then(() => update(document, new Date()));
  try {
    unwatchLiveTimetable?.();
    unwatchLiveTimetable = watchActiveLiveTimetable((next) => {
      slots = slotsOf(next);
      update(document, new Date());
    });
  } catch {
    /* ignore in isolated contexts */
  }
  window.setInterval(() => update(document, new Date()), 15000);
  window.setInterval(() => void reload(), 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      void reload().then(() => update(document, new Date()));
    }
  });
  window.addEventListener('resize', () => update(document, new Date()));
  document.addEventListener('vtop-helper:quickbar-mounted', () => update(document, new Date()));

  let headerObserverTimer: number | undefined;
  const headerObserver =
    typeof MutationObserver !== 'undefined'
      ? new MutationObserver((records) => {
          const relevant = records.some((r) => {
            const el = r.target instanceof Element ? r.target : r.target.parentElement;
            if (!el) return false;
            if (el.id === 'vh-next-class' || el.closest('#vh-next-class')) {
              return false;
            }
            return (
              el.closest('#vtopHeader') !== null ||
              [...r.addedNodes, ...r.removedNodes].some(
                (n) =>
                  n instanceof Element &&
                  (n.id === 'vtopHeader' ||
                    n.id === 'vtopHeaderBarControl' ||
                    n.id === 'vh-next-class' ||
                    n.closest('#vtopHeader') !== null),
              )
            );
          });
          if (!relevant) {
            return;
          }
          window.clearTimeout(headerObserverTimer);
          headerObserverTimer = window.setTimeout(() => {
            if (slots.length === 0) {
              void reload().then(() => update(document, new Date()));
            } else {
              update(document, new Date());
            }
          }, 50);
        })
      : null;

  if (headerObserver && document.body) {
    headerObserver.observe(document.body, { childList: true, subtree: true });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
