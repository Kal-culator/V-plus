const S = 'html[data-vtop-dark="true"]';
const NAV = 'nav#vtopHeader#vtopHeader';
const RAIL = '#sidePanel#sidePanel';
const ITEM = `${RAIL} .btn-group-vertical > :is(a, button, .btn)`;

export const CHROME_CSS = `
/* ---------- top bar (58px) ---------- */
${S} body { padding-top: 66px !important; }
${S} ${NAV} {
  height: 66px !important;
  min-height: 0 !important;
  box-sizing: border-box;
}
${S} ${NAV} > * { align-self: center; }
${S} ${NAV} img {
  width: auto !important;
  height: auto !important;
  max-height: 42px !important;
}
${S} ${NAV} .nav-link {
  padding-top: 0.5rem !important;
  padding-bottom: 0.5rem !important;
}

/* ---------- sidebar (52px, square edges, styled in place) ---------- */
${S} ${RAIL} {
  width: 52px !important;
  min-width: 52px !important;
  box-sizing: border-box !important;
  padding: 10px 0 !important;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.012)),
    rgba(12, 19, 38, 0.72) !important;
  border: 0 !important;
  border-right: 1px solid rgba(255, 255, 255, 0.09) !important;
  border-radius: 0 !important;
  box-shadow: inset -1px 0 0 rgba(255, 255, 255, 0.06), 8px 0 28px rgba(0, 0, 0, 0.32) !important;
}
${S} ${RAIL} .btn-toolbar {
  margin: 0 !important;
  width: 100% !important;
  justify-content: center !important;
  background: transparent !important;
}
${S} ${RAIL} .btn-group-vertical {
  width: 100% !important;
  align-items: center !important;
  background: transparent !important;
}
${S} ${ITEM} {
  display: flex !important;
  align-items: center;
  justify-content: center;
  width: 40px !important;
  height: 40px !important;
  margin: 0 auto !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 12px !important;
  background: transparent !important;
  color: #a9b6d0 !important;
  font-size: 18px !important;
  box-shadow: none !important;
  transition: background 150ms ease, color 150ms ease, box-shadow 150ms ease;
}
${S} ${ITEM}:hover,
${S} ${ITEM}:focus-visible {
  background: rgba(70, 196, 184, 0.16) !important;
  color: #7ee8dc !important;
  box-shadow: 0 0 18px rgba(70, 196, 184, 0.24) !important;
  outline: 0;
}
${S} ${ITEM}[aria-expanded="true"] {
  background: rgba(70, 196, 184, 0.2) !important;
  color: #7ee8dc !important;
}
${S} ${ITEM} i { font-size: 18px !important; color: inherit !important; }
${S} ${ITEM} svg { width: 19px !important; height: 19px !important; color: inherit !important; }

/* ---------- top-right: profile photo + username ---------- */
${S} ${NAV} img[data-vh-avatar] {
  width: 38px !important;
  height: 38px !important;
  min-width: 38px !important;
  max-width: 38px !important;
  max-height: 38px !important;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  object-position: center top;
  border-radius: 50% !important;
  border: 1px solid rgba(255, 255, 255, 0.22) !important;
  box-shadow: 0 0 0 2px rgba(70, 196, 184, 0.18);
  flex: 0 0 auto;
}
${S} ${NAV} :is(.dropdown-toggle, .nav-link) {
  display: inline-flex !important;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  line-height: 1.2 !important;
  transform: none !important;
  font-stretch: normal;
}

@media (prefers-reduced-motion: reduce) {
  ${S} ${ITEM} { transition: none; }
}
`;
