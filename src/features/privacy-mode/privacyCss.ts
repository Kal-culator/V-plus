export const PRIVACY_CSS = `html[data-vtop-privacy="true"] [data-vtop-privacy-mask="true"] {
  filter: blur(6px) !important;
  user-select: none !important;
  transition: filter 120ms ease;
}

html[data-vtop-privacy="true"][data-vtop-privacy-peek="true"]
  [data-vtop-privacy-mask="true"]:hover,
html[data-vtop-privacy="true"][data-vtop-privacy-peek="true"]
  [data-vtop-privacy-mask="true"][data-vtop-privacy-peeked="true"] {
  filter: none !important;
  user-select: text !important;
}
`;
