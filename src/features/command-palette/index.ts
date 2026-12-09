type Entry = { label: string; hint: string; run: () => void };

const ID = 'vh-palette';
const CSS = `
#${ID} { position: fixed; inset: 0; z-index: 2147483000; display: none; align-items: flex-start;
  justify-content: center; padding-top: 14vh; background: rgba(4, 8, 18, 0.55);
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); font-family: inherit; }
#${ID}.open { display: flex; }
#${ID} .vh-p-box { width: min(560px, 92vw); border-radius: 16px; overflow: hidden;
  background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02)), rgba(14, 22, 42, 0.92);
  border: 1px solid rgba(255,255,255,0.12); box-shadow: 0 30px 80px rgba(0,0,0,0.6); }
#${ID} input { width: 100%; box-sizing: border-box; padding: 16px 18px; font-size: 16px; color: #e8edf7;
  background: transparent; border: 0; border-bottom: 1px solid rgba(255,255,255,0.1); outline: 0; }
#${ID} ul { list-style: none; margin: 0; padding: 6px; max-height: 340px; overflow-y: auto; }
#${ID} li { display: flex; justify-content: space-between; gap: 12px; padding: 10px 12px;
  border-radius: 10px; color: #cbd5e1; font-size: 14px; cursor: pointer; }
#${ID} li small { color: #7d8aa6; font-size: 11.5px; }
#${ID} li.sel { background: rgba(70, 196, 184, 0.16); color: #fff; }
#${ID} .vh-p-empty { padding: 18px; color: #7d8aa6; font-size: 13.5px; text-align: center; }
`;

let root: HTMLElement | null = null;
let input: HTMLInputElement;
let list: HTMLUListElement;
let entries: Entry[] = [];
let shown: Entry[] = [];
let sel = 0;

function labelOf(el: HTMLElement): string {
  const text = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
  return (
    text ||
    el.getAttribute('title') ||
    el.getAttribute('aria-label') ||
    el.getAttribute('data-bs-original-title') ||
    el.getAttribute('data-bs-title') ||
    ''
  );
}

function collect(): Entry[] {
  const out: Entry[] = [];
  const seen = new Set<string>();
  const roots: Array<[string, string]> = [
    ['nav#vtopHeader', 'Top bar'],
    ['#sidePanel', 'Sidebar'],
  ];
  for (const [sel2, hint] of roots) {
    const r = document.querySelector(sel2);
    if (!r) {
      continue;
    }
    for (const el of r.querySelectorAll<HTMLElement>('a, button, [onclick]')) {
      const label = labelOf(el);
      const key = label.toLowerCase();
      if (!label || label.length > 60 || seen.has(key)) {
        continue;
      }
      seen.add(key);
      out.push({ label, hint, run: () => el.click() });
    }
  }
  out.push({ label: 'Export timetable to calendar (.ics)', hint: 'Action', run: () => document.dispatchEvent(new CustomEvent('vh:export-ics')) });
  out.push({ label: 'Reload page', hint: 'Action', run: () => location.reload() });
  out.push({ label: 'Scroll to top', hint: 'Action', run: () => window.scrollTo({ top: 0, behavior: 'smooth' }) });
  return out;
}

function render(): void {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  shown = entries.filter((e) => words.every((w) => e.label.toLowerCase().includes(w)));
  sel = Math.min(sel, Math.max(shown.length - 1, 0));
  list.replaceChildren();
  if (shown.length === 0) {
    const d = document.createElement('div');
    d.className = 'vh-p-empty';
    d.textContent = 'Nothing matches';
    list.appendChild(d);
    return;
  }
  shown.forEach((e, i) => {
    const li = document.createElement('li');
    if (i === sel) {
      li.className = 'sel';
    }
    const a = document.createElement('span');
    a.textContent = e.label;
    const b = document.createElement('small');
    b.textContent = e.hint;
    li.append(a, b);
    li.addEventListener('mousemove', () => {
      sel = i;
      [...list.children].forEach((c, j) => c.classList.toggle('sel', j === i));
    });
    li.addEventListener('click', () => choose(i));
    list.appendChild(li);
  });
  list.children[sel]?.scrollIntoView({ block: 'nearest' });
}

function choose(i: number): void {
  const e = shown[i];
  close();
  e?.run();
}

function build(): void {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  root = document.createElement('div');
  root.id = ID;
  root.innerHTML = '<div class="vh-p-box"><input placeholder="Jump to a page or action..." /><ul></ul></div>';
  input = root.querySelector('input') as HTMLInputElement;
  list = root.querySelector('ul') as HTMLUListElement;
  root.addEventListener('mousedown', (e) => {
    if (e.target === root) {
      close();
    }
  });
  input.addEventListener('input', () => {
    sel = 0;
    render();
  });
  document.body.appendChild(root);
}

function open(): void {
  if (!root) {
    build();
  }
  entries = collect();
  input.value = '';
  sel = 0;
  root!.classList.add('open');
  render();
  input.focus();
}
function close(): void {
  root?.classList.remove('open');
}
function isOpen(): boolean {
  return !!root?.classList.contains('open');
}

function typing(t: EventTarget | null): boolean {
  const el = t as HTMLElement | null;
  return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
}

document.addEventListener(
  'keydown',
  (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      e.stopPropagation();
      isOpen() ? close() : open();
      return;
    }
    if (!isOpen()) {
      if (e.key === '/' && !typing(e.target) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        open();
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % Math.max(shown.length, 1);
      render();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(sel);
    }
  },
  true,
);
