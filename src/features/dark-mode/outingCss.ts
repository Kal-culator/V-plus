const SCOPE = 'html[data-vtop-dark="true"] .ls-wrap';
const SERIF =
  '"Iowan Old Style", "Palatino Linotype", Palatino, "Noto Serif", "DejaVu Serif", Georgia, serif';

const RAW = `
__W__ {
  display: flex !important; flex-direction: column;
  max-width: 940px !important; margin: 0 auto !important; padding: 36px 20px 64px !important;
}
__W__ > * { order: 7; }

__W__ .ls-title {
  order: 1;
  font-family: ${SERIF} !important;
  font-size: 32px !important; font-weight: 600 !important; letter-spacing: -0.015em;
  text-align: left !important; color: var(--vh-chalk) !important; margin: 0 0 24px !important;
}

/* ---------- gate passes ---------- */
__W__ .ls-grid {
  order: 2;
  display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px !important; margin: 0 0 44px !important;
}
__W__ .ls-card {
  --acc: var(--vh-lagoon);
  --acc-soft: rgba(70, 196, 184, 0.13);
  --acc-line: rgba(70, 196, 184, 0.5);
  --acc-wash: rgba(70, 196, 184, 0.20);
  --acc-glow: rgba(70, 196, 184, 0.38);
  --stub: 68px;
  position: relative;
  display: grid !important; flex-direction: row !important;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto auto auto var(--stub);
  grid-template-areas: "ring" "title" "chips" "stub";
  row-gap: 12px; align-items: start; justify-items: start;
  width: auto !important; height: auto !important; min-height: 250px !important;
  margin: 0 !important; padding: 26px 26px 0 !important;
  text-align: left !important; color: var(--vh-chalk) !important;
  border: 1px solid rgba(255, 255, 255, 0.09) !important;
  border-radius: 20px !important; box-shadow: none !important;
  overflow: hidden; cursor: pointer; font-family: inherit;
  background:
    repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.22) 0 6px, transparent 6px 12px)
      24px calc(100% - var(--stub)) / calc(100% - 48px) 1px no-repeat,
    radial-gradient(120% 90% at 0% 0%, var(--acc-wash), transparent 62%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.015)),
    rgba(14, 22, 42, 0.78) !important;
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  -webkit-mask:
    radial-gradient(circle 11px at 0 calc(100% - 69px), #0000 96%, #000) left / 51% 100% no-repeat,
    radial-gradient(circle 11px at 100% calc(100% - 69px), #0000 96%, #000) right / 51% 100% no-repeat;
  mask:
    radial-gradient(circle 11px at 0 calc(100% - 69px), #0000 96%, #000) left / 51% 100% no-repeat,
    radial-gradient(circle 11px at 100% calc(100% - 69px), #0000 96%, #000) right / 51% 100% no-repeat;
  transition: border-color 150ms ease;
}
__W__ .ls-card.sun {
  --acc: var(--vh-marigold);
  --acc-soft: rgba(244, 174, 66, 0.13);
  --acc-line: rgba(244, 174, 66, 0.5);
  --acc-wash: rgba(244, 174, 66, 0.20);
  --acc-glow: rgba(244, 174, 66, 0.38);
}
__W__ .ls-card:hover { border-color: var(--acc-line) !important; }
__W__ .ls-card:focus-visible { outline: 2px solid var(--acc); outline-offset: -5px; }

__W__ .ls-card::before, __W__ .ls-card::after,
__W__ .ls-top::before, __W__ .ls-top::after,
__W__ .ls-body::before, __W__ .ls-body::after { content: none !important; display: none !important; }

__W__ .ls-top {
  grid-area: ring; display: block !important; position: static !important;
  height: auto !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important;
  background: none !important;
}
__W__ .ls-ring {
  position: static !important; transform: none !important; margin: 0 !important;
  width: 66px !important; height: 66px !important;
  display: flex !important; align-items: center; justify-content: center;
  font-size: 30px !important; line-height: 1; border-radius: 20px !important;
  color: var(--acc) !important;
  background: linear-gradient(145deg, var(--acc-wash), var(--acc-soft)) !important;
  border: 1px solid var(--acc-line) !important;
  box-shadow: 0 0 38px var(--acc-glow), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
}
__W__ .ls-body { display: contents !important; }
__W__ .ls-body h2 {
  grid-area: title; margin: 6px 0 0 !important;
  font-family: ${SERIF} !important; font-size: 27px !important; font-weight: 600 !important;
  line-height: 1.1; letter-spacing: -0.01em;
  text-align: left !important; color: var(--vh-chalk) !important;
}
__W__ .ls-chips {
  grid-area: chips; display: flex !important; flex-wrap: wrap; gap: 8px;
  justify-content: flex-start !important; margin: 0 0 22px !important;
}
__W__ .ls-chip {
  padding: 3px 11px !important; border-radius: 999px !important;
  font-size: 12px !important; color: #b6c1d6 !important;
  background: rgba(255, 255, 255, 0.05) !important;
  border: 1px solid rgba(255, 255, 255, 0.09) !important;
}
__W__ .ls-cta {
  grid-area: stub; justify-self: stretch;
  display: flex !important; align-items: center; box-sizing: border-box;
  width: auto !important; height: var(--stub) !important;
  margin: 0 -26px !important; padding: 0 26px !important; border-radius: 0 !important;
  font-size: 15px !important; font-weight: 700 !important; color: var(--acc) !important;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), transparent), var(--acc-soft) !important;
  transition: background 150ms ease, color 150ms ease;
}
__W__ .ls-card:hover .ls-cta { background: var(--acc) !important; color: #07101d !important; }

/* ---------- history: both lists, always visible ---------- */
__W__ .ls-tabs { display: contents !important; }
__W__ .ls-tab {
  display: flex !important; align-items: center; gap: 10px;
  margin: 0 0 14px !important; padding: 0 !important;
  background: none !important; border: 0 !important; border-radius: 0 !important;
  font-family: ${SERIF} !important; font-size: 21px !important; font-weight: 600 !important;
  color: var(--vh-chalk) !important; text-align: left;
  pointer-events: none; cursor: default;
}
__W__ #tab-out { order: 3; }
__W__ #panel-out { order: 4; display: block !important; }
__W__ #tab-vac { order: 5; margin-top: 34px !important; }
__W__ #panel-vac { order: 6; display: block !important; }
__W__ .ls-count {
  min-width: 24px; padding: 1px 9px !important; text-align: center; border-radius: 999px !important;
  background: rgba(255, 255, 255, 0.08) !important; color: #c9d3e6 !important;
  font-family: inherit; font-size: 12.5px !important; font-weight: 700 !important;
  font-variant-numeric: tabular-nums;
}

__W__ .ls-panel {
  margin: 0 !important; padding: 0 !important; overflow: hidden;
  background: rgba(14, 22, 42, 0.62) !important;
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  border: 1px solid var(--vh-line) !important; border-radius: 16px !important;
}
__W__ .ls-req {
  display: grid !important;
  grid-template-columns: minmax(0, 1fr) auto auto; grid-template-areas: "info steps pill";
  align-items: center; column-gap: 24px;
  margin: 0 !important; padding: 16px 20px !important;
  background: transparent !important; box-shadow: none !important;
  border: 0 !important; border-bottom: 1px solid rgba(148, 163, 184, 0.12) !important; border-radius: 0 !important;
  transition: background 150ms ease;
}
__W__ .ls-req:hover { background: rgba(255, 255, 255, 0.03) !important; }
__W__ .ls-req:last-child { border-bottom: 0 !important; }
__W__ .ls-req > div:first-child { grid-area: info; min-width: 0; }
__W__ .ls-req br { display: none; }
__W__ .ls-req b {
  display: inline; margin-right: 8px;
  font-size: 15px !important; font-weight: 600 !important; color: var(--vh-chalk) !important;
}
__W__ .ls-req small { font-size: 12.5px !important; color: var(--vh-mute) !important; }
__W__ .ls-req small.ls-when {
  display: block; margin-top: 3px; color: #b6c1d6 !important; font-variant-numeric: tabular-nums;
}
__W__ .ls-pill {
  grid-area: pill; justify-self: end; white-space: nowrap;
  padding: 4px 11px !important; border-radius: 999px !important;
  font-size: 12px !important; font-weight: 600 !important;
  background: rgba(244, 174, 66, 0.12) !important; color: var(--vh-marigold) !important;
  border: 1px solid rgba(244, 174, 66, 0.3) !important;
}
__W__ .ls-pill.ok {
  background: rgba(95, 197, 138, 0.12) !important; color: var(--vh-moss) !important;
  border-color: rgba(95, 197, 138, 0.3) !important;
}
__W__ .ls-pill.bad {
  background: rgba(239, 106, 100, 0.12) !important; color: var(--vh-signal) !important;
  border-color: rgba(239, 106, 100, 0.3) !important;
}
__W__ .ls-steps { grid-area: steps; display: flex !important; align-items: center; gap: 8px; }
__W__ .ls-step {
  display: inline-flex !important; align-items: center; gap: 6px;
  padding: 0 !important; border: 0 !important; background: transparent !important;
  color: #66738f !important; font-size: 12px !important; font-weight: 600 !important;
}
__W__ .ls-step::before {
  content: ""; width: 9px; height: 9px; box-sizing: border-box; border-radius: 50%;
  border: 2px solid #3a4866;
}
__W__ .ls-step.done { color: var(--vh-moss) !important; }
__W__ .ls-step.done::before { background: var(--vh-moss); border-color: var(--vh-moss); }
__W__ .ls-step.active { color: var(--vh-marigold) !important; }
__W__ .ls-step.active::before { border-color: var(--vh-marigold); box-shadow: 0 0 0 3px rgba(244, 174, 66, 0.2); }
__W__ .ls-step.rej { color: var(--vh-signal) !important; }
__W__ .ls-step.rej::before { background: var(--vh-signal); border-color: var(--vh-signal); }
__W__ .ls-line { flex: 0 0 26px; width: 26px; height: 2px !important; border-radius: 2px; background: #2b3855 !important; }
__W__ .ls-step.done + .ls-line { background: var(--vh-moss) !important; }
__W__ .ls-empty {
  padding: 26px 20px !important; text-align: center; color: var(--vh-mute) !important;
  background: transparent !important; border: 0 !important; border-radius: 0 !important;
}

/* FIX-REQUEST-ROWS */
__W__ .ls-panel {
  max-height: none !important;
  height: auto !important;
  overflow: hidden !important;
}
__W__ .ls-req {
  display: grid !important;
  grid-template-columns: minmax(0, 1fr) auto auto !important;
  grid-template-rows: auto !important;
  grid-auto-flow: row !important;
  align-items: center !important;
  column-gap: 24px !important;
  row-gap: 0 !important;
  position: static !important;
}
__W__ .ls-req > div:first-child {
  grid-column: 1 !important;
  grid-row: 1 !important;
  min-width: 0 !important;
}
__W__ .ls-req > .ls-steps {
  grid-column: 2 !important;
  grid-row: 1 !important;
  position: static !important;
  inset: auto !important;
  transform: none !important;
  margin: 0 !important;
  width: auto !important;
}
__W__ .ls-req > .ls-pill {
  grid-column: 3 !important;
  grid-row: 1 !important;
  justify-self: end !important;
  position: static !important;
  inset: auto !important;
  transform: none !important;
  margin: 0 !important;
}
__W__ .ls-req b { display: inline !important; }
__W__ .ls-req small:not(.ls-when) { display: inline !important; }
__W__ .ls-req small.ls-when { display: block !important; margin-top: 3px !important; }
__W__ .ls-req br { display: none !important; }

@media (max-width: 760px) {
  __W__ .ls-req { grid-template-columns: 1fr !important; row-gap: 10px !important; }
  __W__ .ls-req > div:first-child { grid-column: 1 !important; grid-row: 1 !important; }
  __W__ .ls-req > .ls-steps { grid-column: 1 !important; grid-row: 2 !important; }
  __W__ .ls-req > .ls-pill { grid-column: 1 !important; grid-row: 3 !important; justify-self: start !important; }
}

@media (max-width: 760px) {
  __W__ .ls-grid { grid-template-columns: 1fr; }
  __W__ .ls-req { grid-template-columns: 1fr; grid-template-areas: "info" "steps" "pill"; row-gap: 10px; }
  __W__ .ls-pill { justify-self: start; }
}
@media (prefers-reduced-motion: reduce) {
  __W__ .ls-card, __W__ .ls-cta, __W__ .ls-req { transition: none; }
}
`;

export const OUTING_CSS = RAW.replace(/__W__/g, SCOPE);
