# Contributing to V+

Thanks for helping improve **V+** (`vitap-vtop-helper`) for VIT-AP students!

## Setup

```bash
npm install
npm run typecheck
npm test
npm run build             # Chrome MV3 -> .output/chrome-mv3
npx wxt build -b firefox  # Firefox MV3 -> .output/firefox-mv3
```

Run Chrome (`npm run build` / `npx wxt zip`) and Firefox (`npx wxt build -b firefox` / `npx wxt zip -b firefox`) builds sequentially rather than concurrently so `.wxt/` generated files do not collide.

## Engineering Rules

- **Strict TypeScript + Preact**: Keep strict TypeScript (`noUncheckedIndexedAccess`) passing cleanly and write UI with Preact JSX or safe DOM APIs (`createElement` + `textContent`).
- **Zero `innerHTML`**: Never use `innerHTML`, `outerHTML`, or `insertAdjacentHTML` anywhere under `src/`.
- **100% Offline & Privacy-First**: Make zero external network calls, zero analytics/telemetry, zero `eval` or WASM, and never read, store, or log user credentials or passwords. Keep all preferences and local caches in `chrome.storage.local` / page `sessionStorage` or `localStorage`.
- **Attribution**: Preserve MIT licensing and third-party attributions in [`LICENSE`](./LICENSE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).
- **Tests**: Add or update Vitest unit tests under `tests/` for all fixes and features before submitting changes.
