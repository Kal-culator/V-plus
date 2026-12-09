import { ensureStyle, fmt, h, hash, runWhenReady } from './shared';

interface Course {
  code: string;
  title: string;
  kind: string;
  attended: number;
  total: number;
  lab: boolean;
}

const THRESHOLD = 0.75;
const txt = (e: Element | undefined): string => (e?.textContent ?? '').replace(/\s+/g, ' ').trim();

function parse(table: Element): Course[] {
  const out: Course[] = [];
  for (const tr of table.querySelectorAll('tbody > tr')) {
    const td = tr.children;
    if (td.length < 8) {
      continue;
    }
    const parts = txt(td[2]).split(' - ').map((s) => s.trim());
    const attended = parseInt(txt(td[5]), 10);
    const total = parseInt(txt(td[6]), 10);
    if (!Number.isFinite(attended) || !Number.isFinite(total)) {
      continue;
    }
    const hasKind = parts.length > 2;
    const kind = hasKind ? (parts[parts.length - 1] ?? '') : '';
    out.push({
      code: parts[0] ?? '',
      title: hasKind ? parts.slice(1, -1).join(' - ') : (parts[1] ?? ''),
      kind,
      attended,
      total,
      lab: /lab/i.test(kind),
    });
  }
  return out;
}

/** Classes that can still be missed with every later class held: a >= 0.75 (t + s). */
const skipBudget = (a: number, t: number): number => Math.floor((4 * a - 3 * t) / 3);
/** Classes to attend in a row to reach 75%: (a + n) / (t + n) >= 0.75. */
const needed = (a: number, t: number): number => Math.max(0, 3 * t - 4 * a);

const toneFor = (pct: number): string =>
  pct >= 80 ? 'var(--vh-good)' : pct >= 75 ? 'var(--vh-warn)' : 'var(--vh-bad)';

function tile(c: Course): HTMLElement {
  const step = c.lab ? 2 : 1;
  let delta = 0; // > 0: classes skipped, < 0: classes attended

  const el = h('article', 'vh-tile');
  const ring = h('div', 'vh-ring');
  const pctEl = h('span');
  ring.append(pctEl);

  const names = h('div', 'vh-names');
  const code = h('div', 'vh-code', c.code);
  if (c.kind) {
    code.append(h('span', 'vh-badge', c.kind.replace(/^Embedded\s+/i, '')));
  }
  names.append(code, h('div', 'vh-name', c.title));
  const top = h('div', 'vh-tile-top');
  top.append(ring, names);

  const status = h('div', 'vh-status');
  const count = h('div', 'vh-count', `${c.attended} / ${c.total} classes attended`);

  const row = h('div', 'vh-step');
  const skipBtn = h('button', '', 'Skip');
  const attendBtn = h('button', '', 'Attend');
  skipBtn.type = 'button';
  attendBtn.type = 'button';
  const label = h('span', '', 'What if?');
  const proj = h('span', 'vh-proj');
  row.append(skipBtn, attendBtn, label, proj);

  const update = (): void => {
    const base = c.total ? (c.attended / c.total) * 100 : 0;
    const tone = c.total ? toneFor(base) : 'var(--vh-accent)';
    el.style.setProperty('--tone', tone);
    ring.style.setProperty('--p', String(c.total ? Math.min(base, 100) : 0));
    pctEl.textContent = c.total ? `${fmt(base)}%` : '–';

    if (c.total === 0) {
      status.textContent = 'No classes held yet';
    } else if (base / 100 >= THRESHOLD) {
      const s = skipBudget(c.attended, c.total);
      status.textContent =
        s <= 0
          ? 'On the edge: don’t skip'
          : c.lab
            ? `Can skip ${s} classes (~${Math.floor(s / 2)} sessions)`
            : `Can skip ${s} more`;
    } else {
      const n = needed(c.attended, c.total);
      status.textContent = c.lab
        ? `Attend next ${n} classes (~${Math.ceil(n / 2)} sessions)`
        : `Attend next ${n} classes`;
    }

    if (delta === 0) {
      label.textContent = 'What if?';
      proj.textContent = '';
    } else {
      const a = c.attended + (delta < 0 ? -delta : 0);
      const t = c.total + Math.abs(delta);
      const p = t ? (a / t) * 100 : 0;
      label.textContent = delta > 0 ? `Skip ${delta}` : `Attend ${-delta}`;
      proj.textContent = `→ ${fmt(p)}%`;
      proj.style.color = toneFor(p);
    }
  };

  skipBtn.addEventListener('click', () => {
    delta += step;
    update();
  });
  attendBtn.addEventListener('click', () => {
    delta -= step;
    update();
  });
  label.style.cursor = 'pointer';
  label.title = 'Reset';
  label.addEventListener('click', () => {
    delta = 0;
    update();
  });

  update();
  el.append(top, status, count, row);
  return el;
}

function chip(text: string): HTMLButtonElement {
  const b = h('button', 'vh-chip', text);
  b.type = 'button';
  return b;
}

function build(courses: Course[]): HTMLElement {
  const card = h('section', 'vh-card');
  const a = courses.reduce((n, c) => n + c.attended, 0);
  const t = courses.reduce((n, c) => n + c.total, 0);
  const isRisk = (c: Course): boolean => c.total > 0 && c.attended / c.total < THRESHOLD;
  const risky = courses.filter(isRisk).length;

  const head = h('div', 'vh-card-head');
  const left = h('div');
  left.append(
    h('h3', 'vh-card-title', 'Attendance'),
    h(
      'div',
      'vh-card-sub',
      t ? `Overall ${fmt((a / t) * 100)}% · ${a}/${t} classes · target 75%` : 'No classes held yet',
    ),
  );
  const chips = h('div', 'vh-chips');
  const all = chip('All');
  const risk = chip(`Below 75% (${risky})`);
  chips.append(all, risk);
  head.append(left, chips);

  let onlyRisk = false;
  const grid = h('div', 'vh-grid');
  const draw = (): void => {
    const list = onlyRisk ? courses.filter(isRisk) : courses;
    grid.replaceChildren(
      ...(list.length ? list.map(tile) : [h('div', 'vh-card-sub', 'Nothing below 75%.')]),
    );
    all.setAttribute('aria-pressed', String(!onlyRisk));
    risk.setAttribute('aria-pressed', String(onlyRisk));
  };
  all.addEventListener('click', () => {
    onlyRisk = false;
    draw();
  });
  risk.addEventListener('click', () => {
    onlyRisk = true;
    draw();
  });
  draw();

  card.append(
    head,
    grid,
    h(
      'div',
      'vh-card-sub',
      'Skip counts assume every future class is held. A lab session counts as 2 classes.',
    ),
  );
  card.lastElementChild?.setAttribute('style', 'margin-top:12px');
  return card;
}

function render(): void {
  const existing = document.getElementById('vh-att-card');
  const table = document.querySelector('#AttendanceDetailDataTable');
  if (!table) {
    existing?.remove();
    return;
  }
  const courses = parse(table);
  if (courses.length === 0) {
    existing?.remove();
    return;
  }
  const sig = hash(JSON.stringify(courses));
  if (existing && existing.dataset.sig === sig) {
    return;
  }
  ensureStyle();
  existing?.remove();
  const card = build(courses);
  card.id = 'vh-att-card';
  card.dataset.sig = sig;
  const anchor = table.closest('.dataTables_wrapper') ?? table;
  anchor.parentElement?.insertBefore(card, anchor);
}

runWhenReady(render);
