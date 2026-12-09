import { ensureStyle, fmt, h, hash, runWhenReady } from './shared';

interface Comp {
  title: string;
  max: number;
  weight: number;
  status: string;
  scored: number;
  wmark: number;
}
interface MCourse {
  code: string;
  title: string;
  kind: string;
  comps: Comp[];
}

const txt = (e: Element | undefined): string => (e?.textContent ?? '').replace(/\s+/g, ' ').trim();
const EXAM_RE = /\bFAT\b|final assessment|term.?end/i;
const tone = (pct: number): string =>
  pct >= 80 ? 'var(--vh-good)' : pct >= 60 ? 'var(--vh-warn)' : 'var(--vh-bad)';

function parse(): { outer: Element; courses: MCourse[] } | null {
  const outer = document.querySelector('table.customTable');
  if (!outer) {
    return null;
  }
  const rows = [...outer.querySelectorAll(':scope > tbody > tr.tableContent')];
  const courses: MCourse[] = [];
  rows.forEach((row, i) => {
    if (row.children.length < 9) {
      return;
    }
    const inner = rows[i + 1]?.querySelector('table.customTable-level1');
    if (!inner || !/mark title/i.test(inner.textContent ?? '')) {
      return;
    }
    const comps: Comp[] = [];
    for (const tr of inner.querySelectorAll('tr.tableContent-level1')) {
      const c = tr.children;
      comps.push({
        title: txt(c[1]),
        max: parseFloat(txt(c[2])) || 0,
        weight: parseFloat(txt(c[3])) || 0,
        status: txt(c[4]),
        scored: parseFloat(txt(c[5])) || 0,
        wmark: parseFloat(txt(c[6])) || 0,
      });
    }
    courses.push({
      code: txt(row.children[2]),
      title: txt(row.children[3]),
      kind: txt(row.children[4]),
      comps,
    });
  });
  return courses.length ? { outer, courses } : null;
}

function courseEl(c: MCourse): HTMLElement {
  const internal = c.comps.filter((x) => !EXAM_RE.test(x.title));
  const exam = c.comps.filter((x) => EXAM_RE.test(x.title));
  const got = internal.reduce((n, x) => n + x.wmark, 0);
  const out = internal.reduce((n, x) => n + x.weight, 0);
  const pct = out ? (got / out) * 100 : 0;

  const d = h('details', 'vh-course');
  d.style.setProperty('--tone', tone(pct));
  const sum = h('summary');

  const left = h('div');
  const code = h('div', 'vh-code', c.code);
  code.append(h('span', 'vh-badge', c.kind.replace(/^Embedded\s+/i, '')));
  left.append(code, h('div', 'vh-name', c.title));

  const mid = h('div', 'vh-sum-mid');
  const bar = h('div', 'vh-bar');
  const fill = h('i');
  fill.style.setProperty('--w', String(Math.min(pct, 100)));
  bar.append(fill);
  mid.append(bar, h('span', '', `Internals ${fmt(got)} / ${fmt(out)} posted`));
  if (exam.length) {
    const eg = exam.reduce((n, x) => n + x.wmark, 0);
    const ew = exam.reduce((n, x) => n + x.weight, 0);
    mid.append(h('span', 'vh-exam', `Exam ${fmt(eg)} / ${fmt(ew)}`));
  } else if (/theory/i.test(c.kind)) {
    mid.append(h('span', 'vh-exam', 'Exam: not posted yet'));
  }

  sum.append(left, mid, h('div', 'vh-sum-pct', `${fmt(pct)}%`));
  d.append(sum);

  const list = h('div', 'vh-comps');
  for (const x of c.comps) {
    const r = h('div', 'vh-comp');
    const name = h('span', '', x.title);
    if (/absent/i.test(x.status)) {
      name.append(h('span', 'vh-absent', ' · Absent'));
    }
    const sc = h('span', '', `${fmt(x.scored)} / ${fmt(x.max)}`);
    const b = h('div', 'vh-bar');
    const f = h('i');
    const p = x.max ? (x.scored / x.max) * 100 : 0;
    f.style.setProperty('--w', String(Math.min(p, 100)));
    f.style.setProperty('--tone', tone(p));
    b.append(f);
    r.append(name, sc, b, h('span', '', `${fmt(x.wmark)} / ${fmt(x.weight)}`));
    list.append(r);
  }
  d.append(list);
  return d;
}

function build(courses: MCourse[]): HTMLElement {
  const card = h('section', 'vh-card');
  const pcts = courses.map((c) => {
    const inn = c.comps.filter((x) => !EXAM_RE.test(x.title));
    const w = inn.reduce((n, x) => n + x.weight, 0);
    return w ? (inn.reduce((n, x) => n + x.wmark, 0) / w) * 100 : 0;
  });
  const avg = pcts.reduce((n, p) => n + p, 0) / pcts.length;

  const head = h('div', 'vh-card-head');
  const left = h('div');
  left.append(
    h('h3', 'vh-card-title', 'Marks summary'),
    h('div', 'vh-card-sub', `${courses.length} courses · average ${fmt(avg)}% of the marks posted so far`),
  );
  const toggle = h('button', 'vh-chip', 'Expand all');
  toggle.type = 'button';
  const chips = h('div', 'vh-chips');
  chips.append(toggle);
  head.append(left, chips);

  const wrap = h('div');
  const els = courses.map(courseEl);
  wrap.append(...els);
  let open = false;
  toggle.addEventListener('click', () => {
    open = !open;
    els.forEach((e) => {
      e.open = open;
    });
    toggle.textContent = open ? 'Collapse all' : 'Expand all';
  });

  card.append(head, wrap);
  return card;
}

function render(): void {
  const existing = document.getElementById('vh-marks-card');
  const parsed = parse();
  if (!parsed) {
    existing?.remove();
    return;
  }
  const sig = hash(JSON.stringify(parsed.courses));
  if (existing && existing.dataset.sig === sig) {
    return;
  }
  ensureStyle();
  existing?.remove();
  const card = build(parsed.courses);
  card.id = 'vh-marks-card';
  card.dataset.sig = sig;
  parsed.outer.parentElement?.insertBefore(card, parsed.outer);
}

runWhenReady(render);
