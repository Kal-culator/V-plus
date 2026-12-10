<p align="center">
  <img src="public/icon/128.png" width="128" alt="V+ extension icon">
</p>

<h1 align="center">V+</h1>

<p align="center">
  A sleek, offline-first Chrome &amp; Firefox MV3 extension that modernizes <code>vtop.vitap.ac.in</code> for VIT-AP students.
</p>

---

V+ overhauls the VIT-AP VTOP portal directly inside your desktop browser. It adds an Obsidian Dark Mode, one-click Privacy Mode, offline image CAPTCHA solving, hands-free login with OTP pauses, a proportional weekly timetable with `.ics` export, and smart 75% attendance and CGPA calculators—all running 100% locally with zero backend servers or telemetry.

V+ is built by students and is independent of VIT-AP University. Source code and releases are hosted at [github.com/VPlus-vitap/V-plus](https://github.com/VPlus-vitap/V-plus).

---

## Install

- **Chrome / Brave / Edge (Release Zip)**: download `vitap-vtop-helper-1.0.0-chrome.zip` from [GitHub Releases](https://github.com/VPlus-vitap/V-plus/releases), extract it, open `chrome://extensions`, enable **Developer mode**, and click **Load unpacked** on the extracted folder.
- **Firefox (Temporary Add-on / Release Zip)**: download `vitap-vtop-helper-1.0.0-firefox.zip` from [GitHub Releases](https://github.com/VPlus-vitap/V-plus/releases), open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on…**, and select the `.zip` file (or `manifest.json` inside `.output/firefox-mv3/`).

> [!NOTE]
> **About unofficial access & privacy**
> V+ is an independent open-source student project and is not affiliated with VIT-AP University. Everything runs locally inside your browser tab on `https://vtop.vitap.ac.in/*`—there are no external servers, no analytics, and no credential storage.
>
> All source code is public under the MIT License so you can inspect every line or build the extension from source.

---

## What's in the extension

### Login & CAPTCHA automation

- **Auto-Open Student Login**: skips VTOP's role-selection landing screen straight to Student Login using VTOP's native CSRF flow, protected by a 5-second loop cooldown guard.
- **Offline Image CAPTCHA Auto-Solver**: embedded MIT-licensed baseline-JPEG neural model executes 100% locally on `/vtop/login` to solve and fill `#captchaStr` automatically, with bounded session recovery if VTOP fails to render the image CAPTCHA.
- **Optional Auto-Submit with OTP Pause**: when **Auto-Submit Login** is enabled and your browser's password manager fills credentials, V+ submits `/vtop/login` automatically (with error-banner, session attempt-cap, and manual-edit guards) and pauses cleanly at email/SMS OTP verification screens.

### Timetable, attendance & grades

- **Proportional Weekly Timetable & `.ics` Export**: time-blocked `08:00–19:00` weekly calendar with merged 2-slot Labs (`L3+L4`, `L9+L10`), deterministic per-course color accents, click-to-inspect details modal, `All / Theory / Lab` filters, Free Gaps finder, and one-click `.ics` calendar export.
- **Live `NOW / NEXT` Navbar Chip**: shows your current or upcoming class directly in the top bar without leaving the dashboard.
- **Smart 75% Attendance Calculator**: pairs Theory and Lab cards per course in a clean responsive grid with binary green (`>= 75%`) / red (`< 75%`) progress rings and automatic Lab (`±2`) vs. Theory (`±1`) buffer/recovery math.
- **CGPA & Target Planner**: includes a 9-Pointer toggle and a Grade History pre-filled CGPA planner to calculate the semester GPA needed for your target CGPA.
- **Remember Semester**: automatically selects your active or last-used semester on Attendance and Course Pages while keeping semester caches isolated so peeking at past semesters never overwrites your live `NOW / NEXT` schedule.

### Interface, privacy & campus utilities

- **Obsidian Dark Mode & Light Mode Parity**: frosted translucent navbar, dark sidebar, tables, cards, forms, browser autofill overrides, and a computed-style runtime sanitizer for VTOP AJAX fragments—while cleanly restoring crisp white surfaces whenever Dark Mode is toggled off.
- **Privacy Mode**: masks Marks, Grades, CGPA, and optional Student Identity (`25BCE...`) across VTOP tables and summary cards with per-row peek eye icons and a global **Show All / Hide All** control.
- **Quick-Access Bar & `Ctrl+K` Search**: unified top navigation bar with instant keyboard navigation (`Ctrl+K` / `/`) across VTOP pages and a fixed one-click Logout button.
- **Sleek Outing Forms**: streamlined 2-column layout for Weekend Outing and General Leave / Vacation requests and boarding passes.

---

## Privacy & your data

By default—and by design—nothing leaves your browser:

- **100% Local / Offline**: zero backend servers, zero analytics, zero tracking, zero `eval`, and zero external network requests.
- **No Password Storage**: V+ never reads, caches, or transmits your VTOP password; it relies strictly on your browser's native autofill.
- **Zero `innerHTML`**: all UI overlays and calculators are built with strict TypeScript and Preact/DOM APIs to prevent XSS injection.
- **Minimal Permissions**: requests only `storage` (for local theme, timetable cache, and feature toggles) and host access scoped strictly to `https://vtop.vitap.ac.in/*`.

See [`PRIVACY.md`](./PRIVACY.md) for the full store privacy policy.

---

## Architecture & development

V+ is built with **WXT**, **TypeScript**, and **Preact** targeting Manifest V3 across both Chromium and Firefox:

- **Entrypoints (`src/entrypoints/`)**: early pre-paint dark-mode/auto-login bootstrapper (`early.content.ts`), main runtime orchestrator (`content.ts`), extension toolbar popup (`popup/`), and full settings page (`options/`).
- **Feature Modules (`src/features/`)**: modular, isolated features (`captcha-solver`, `auto-student-login`, `dark-mode`, `privacy-mode`, `timetable`, `next-class`, `attendance`, `cgpa`, `quick-bar`, `outing`, `auto-semester`).
- **Portal Adapter & Storage (`src/adapters/`, `src/core/`)**: VIT-AP DOM selectors, parsers, and `chrome.storage.local` wrappers.

### Prerequisites

- **Node.js** 20+ and **npm**

### Build & test

```bash
npm install
npm run typecheck
npm test
npm run build             # Chrome MV3 -> .output/chrome-mv3
npx wxt build -b firefox  # Firefox MV3 -> .output/firefox-mv3
npx wxt zip               # Chrome distributable archive
npx wxt zip -b firefox    # Firefox distributable + sources archives
```

## Credits & license

- **Offline CAPTCHA solver:** Ported to TypeScript from [itsAster0/vitap-mate](https://github.com/itsAster0/vitap-mate)'s MIT-licensed Rust implementation and pre-trained model weights. See [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) for full attribution and license text.
- **V+:** Released under the [MIT License](LICENSE).
