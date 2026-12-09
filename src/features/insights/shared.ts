const STYLE_ID = 'vh-insights-style';

const CSS = `
.vh-card {
  --vh-bg: #ffffff; --vh-ring-in: #ffffff; --vh-fg: #1f2937; --vh-mute: #6b7280;
  --vh-line: #e5e7eb; --vh-track: #e5e7eb; --vh-chip: #f6f7f9;
  --vh-good: #15803d; --vh-warn: #b45309; --vh-bad: #b91c1c; --vh-accent: #0e7490;
  margin: 0 0 18px; padding: 18px; border-radius: 16px; box-sizing: border-box;
  border: 1px solid var(--vh-line); background: var(--vh-bg); color: var(--vh-fg);
  box-shadow: 0 6px 24px rgba(15, 23, 42, 0.08); font-family: inherit;
}
html[data-vtop-dark="true"] .vh-card {
  --vh-bg: rgba(16, 24, 44, 0.72); --vh-ring-in: #131c31; --vh-fg: #e8edf7; --vh-mute: #8f9cb7;
  --vh-line: rgba(148, 163, 184, 0.18); --vh-track: rgba(148, 163, 184, 0.2); --vh-chip: rgba(255, 255, 255, 0.045);
  --vh-good: #5fc58a; --vh-warn: #f4ae42; --vh-bad: #ef6a64; --vh-accent: #46c4b8;
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.4);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
}
.vh-card * { box-sizing: border-box; }
.vh-card-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.vh-card-title { font-size: 18px; font-weight: 700; margin: 0 0 2px; color: var(--vh-fg); }
.vh-card-sub { font-size: 12.5px; color: var(--vh-mute); }
.vh-chips { display: flex; gap: 6px; }
.vh-chip {
  border: 1px solid var(--vh-line); background: var(--vh-chip); color: var(--vh-fg);
  border-radius: 999px; padding: 4px 12px; font-size: 12.5px; font-weight: 600; cursor: pointer; font-family: inherit;
  transition: background 150ms ease, color 150ms ease, border-color 150ms ease;
}
.vh-chip:hover { border-color: var(--vh-accent); }
.vh-chip[aria-pressed="true"] { background: var(--vh-accent); border-color: var(--vh-accent); color: #fff; }

.vh-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }
.vh-tile {
  --tone: var(--vh-accent);
  display: flex; flex-direction: column; gap: 10px; padding: 14px;
  border: 1px solid var(--vh-line); border-radius: 14px; background: var(--vh-chip);
  transition: transform 150ms ease, border-color 150ms ease;
}
.vh-tile:hover { transform: translateY(-2px); border-color: var(--tone); }
.vh-tile-top { display: flex; align-items: center; gap: 12px; min-width: 0; }
.vh-ring {
  --p: 0; position: relative; flex: 0 0 auto; width: 58px; height: 58px; border-radius: 50%;
  display: grid; place-items: center;
  background: conic-gradient(var(--tone) calc(var(--p) * 1%), var(--vh-track) 0);
}
.vh-ring::before { content: ""; position: absolute; inset: 6px; border-radius: 50%; background: var(--vh-ring-in); }
.vh-ring span { position: relative; font-size: 12.5px; font-weight: 700; font-variant-numeric: tabular-nums; }
.vh-names { min-width: 0; }
.vh-code { font-weight: 700; font-size: 14.5px; }
.vh-name { font-size: 12px; color: var(--vh-mute); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.vh-badge {
  display: inline-block; margin-left: 6px; padding: 1px 7px; border-radius: 6px; background: var(--vh-track);
  font-size: 10px; font-weight: 700; letter-spacing: 0.03em; text-transform: uppercase; vertical-align: 1px;
}
.vh-status { font-size: 13px; font-weight: 600; color: var(--tone); }
.vh-count { font-size: 12px; color: var(--vh-mute); font-variant-numeric: tabular-nums; }
.vh-step { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--vh-mute); }
.vh-step button {
  border: 1px solid var(--vh-line); background: transparent; color: var(--vh-fg); border-radius: 8px;
  padding: 3px 9px; font-size: 12px; font-weight: 600; cursor: pointer; font-family: inherit;
}
.vh-step button:hover { border-color: var(--vh-accent); color: var(--vh-accent); }
.vh-proj { margin-left: auto; font-weight: 700; color: var(--tone); font-variant-numeric: tabular-nums; }

.vh-bar { height: 6px; border-radius: 99px; background: var(--vh-track); overflow: hidden; }
.vh-bar > i { display: block; height: 100%; width: calc(var(--w) * 1%); background: var(--tone, var(--vh-accent)); border-radius: 99px; }
details.vh-course { --tone: var(--vh-accent); border: 1px solid var(--vh-line); border-radius: 12px; background: var(--vh-chip); margin-bottom: 8px; }
details.vh-course > summary {
  list-style: none; cursor: pointer; padding: 12px 14px; display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) auto; gap: 14px; align-items: center;
}
details.vh-course > summary::-webkit-details-marker { display: none; }
details.vh-course[open] > summary { border-bottom: 1px solid var(--vh-line); }
.vh-sum-mid { display: flex; flex-direction: column; gap: 5px; font-size: 12px; color: var(--vh-mute); font-variant-numeric: tabular-nums; }
.vh-sum-pct { font-size: 16px; font-weight: 700; color: var(--tone); font-variant-numeric: tabular-nums; text-align: right; }
.vh-exam { font-size: 11.5px; color: var(--vh-mute); }
.vh-comps { padding: 4px 14px 10px; }
.vh-comp {
  display: grid; grid-template-columns: minmax(0, 1.2fr) 76px minmax(0, 1fr) 84px; gap: 10px; align-items: center;
  padding: 7px 0; border-top: 1px solid var(--vh-line); font-size: 12.5px; font-variant-numeric: tabular-nums;
}
.vh-comp:first-child { border-top: 0; }
.vh-absent { color: var(--vh-bad); font-weight: 600; }
@media (max-width: 720px) {
  details.vh-course > summary { grid-template-columns: 1fr; }
  .vh-sum-pct { text-align: left; }
  .vh-comp { grid-template-columns: 1fr 70px; }
  .vh-comp .vh-bar { display: none; }
}

#vh-next-class {
  position: fixed; right: 390px; z-index: 1040; display: none; align-items: center; gap: 10px;
  max-width: 400px; padding: 6px 14px 6px 11px; border-radius: 999px; transform: translateY(-50%);
  font-size: 12.5px; font-weight: 600; cursor: pointer; color: #e8edf7; font-family: inherit;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.13), rgba(255, 255, 255, 0.03)), rgba(12, 19, 38, 0.72);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 8px 24px rgba(0, 0, 0, 0.35);
}
#vh-next-class.show { display: flex; }
#vh-next-class .vh-nc-dot { --c: #f4ae42; flex: 0 0 auto; width: 8px; height: 8px; border-radius: 50%; background: var(--c); }
#vh-next-class.live .vh-nc-dot { --c: #5fc58a; animation: vh-pulse 1.6s ease-out infinite; }
#vh-next-class .vh-nc-tag { color: #9fb0cc; font-size: 11px; letter-spacing: 0.04em; text-transform: uppercase; }
#vh-next-class .vh-nc-main { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#vh-next-class .vh-nc-when { color: #7ee8dc; white-space: nowrap; font-variant-numeric: tabular-nums; }
@keyframes vh-pulse { 0% { box-shadow: 0 0 0 0 rgba(95, 197, 138, 0.6); } 100% { box-shadow: 0 0 0 9px rgba(95, 197, 138, 0); } }
@media (max-width: 1399px) { #vh-next-class.show { display: none; } }
@media (prefers-reduced-motion: reduce) { #vh-next-class.live .vh-nc-dot { animation: none; } .vh-tile { transition: none; } }
`;

export function ensureStyle(): void {
  if (document.getElementById(STYLE_ID)) {
    return;
  }
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.appendChild(style);
}

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  cls = '',
  text = '',
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (cls) {
    el.className = cls;
  }
  if (text) {
    el.textContent = text;
  }
  return el;
}

export function hash(input: string): string {
  let n = 5381;
  for (let i = 0; i < input.length; i += 1) {
    n = ((n << 5) + n + input.charCodeAt(i)) | 0;
  }
  return (n >>> 0).toString(36);
}

export const fmt = (n: number): string => String(Number(n.toFixed(2)));

export function runWhenReady(fn: () => void): void {
  let timer: number | undefined;
  const schedule = (): void => {
    window.clearTimeout(timer);
    timer = window.setTimeout(fn, 150);
  };
  const start = (): void => {
    schedule();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
}
