# V+

A sleek, offline-first Chrome & Firefox MV3 extension that modernizes `vtop.vitap.ac.in` for VIT-AP students. Built with strict TypeScript and Preact (zero `innerHTML`, zero external network calls, zero telemetry).

> **Unofficial student-built extension • Not affiliated with VIT-AP University.**

## Features

- **Obsidian Dark Mode & Full Light Mode Parity**: Frosted translucent navbar, dark sidebar/tables/cards/forms, dark-mode browser autofill overrides, and a computed-style runtime sanitizer for VTOP AJAX fragments — while cleanly restoring crisp white surfaces whenever Dark Mode is turned off.
- **Privacy Mode**: Mask Marks, Grades, CGPA, and optional Student Identity (`25BCE...`) across VTOP tables and summary cards with per-row peek eye icons and a global Show All / Hide All control.
- **Auto-Open Student Login**: Skips the VTOP role-selection screen straight to Student Login using VTOP's native CSRF flow (with a 5-second loop cooldown guard).
- **Offline Image CAPTCHA Auto-Solver & Optional Auto-Submit**: Embedded MIT-licensed baseline-JPEG neural solver executes 100% locally on `/vtop/login` to fill `#captchaStr` automatically (handles refreshes cleanly and ignores Google reCAPTCHA). When **Auto-Submit Login** is enabled and your browser's password manager fills credentials, V+ submits `/vtop/login` automatically (with error-banner, session attempt-cap, and manual-edit guards) and pauses cleanly at OTP verification screens.
- **Proportional Weekly Timetable & `.ics` Export**: Time-blocked `08:00–19:00` weekly calendar with merged 2-slot Labs (`L3+L4`, `L9+L10`), deterministic per-course color accents, click-to-inspect details modal, `All / Theory / Lab` filters, Free Gaps finder, live `NOW / NEXT` navbar chip, and `.ics` calendar export.
- **Smart 75% Attendance & CGPA Calculators**: Single uncramped responsive card grid pairing Theory & Lab per course, binary green (`>= 75%`) / red (`< 75%`) ring indicators, automatic Lab (`±2`) vs Theory (`±1`) class math, 9-Pointer toggle, and Grade History pre-filled CGPA planner.
- **Sleek Outing Forms & Remember Semester**: Modern 2-column form styling for Weekend Outing & General Leave / Vacation boarding passes, plus automatic active/last-used semester selection on Attendance and Course Page (keyed cleanly so browsing other semesters never overwrites your live `NOW / NEXT` schedule).

## Privacy & Security

- **100% Local / Offline**: Zero backend servers, zero analytics, zero tracking, zero `eval` or WASM.
- **No Password Storage**: Never reads, caches, or transmits login credentials.
- **Minimal Permissions**: Only requests `storage` and host access scoped strictly to `https://vtop.vitap.ac.in/*`.
- See [`PRIVACY.md`](./PRIVACY.md) for the full store privacy policy.

## Installation

### Chrome / Brave / Edge (Developer Mode / Unpacked)
1. Build or download the Chrome MV3 bundle (`.output/chrome-mv3/` or release `.zip`).
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select `.output/chrome-mv3/`.

### Firefox (Temporary Add-on / AMO `.zip`)
1. Build or download the Firefox MV3 bundle (`.output/firefox-mv3/` or firefox `.zip`).
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…** and select `.output/firefox-mv3/manifest.json` (or install signed `.xpi` / release package).

## Development

```bash
npm install
npm run typecheck
npm test
npm run build             # Chrome MV3 -> .output/chrome-mv3
npx wxt build -b firefox  # Firefox MV3 -> .output/firefox-mv3
npx wxt zip               # Chrome distributable archive
npx wxt zip -b firefox    # Firefox distributable + sources archives
```

## License & Third-Party Notices

This project incorporates an offline VTOP image CAPTCHA model and solver ported from `vitap-mate` under the **MIT License**. See [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) (also bundled inside built extension outputs) for full copyright and MIT license details.
