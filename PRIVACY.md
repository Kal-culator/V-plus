# Privacy Policy — V+

**Effective Date:** December 2026  
**Scope:** V+ browser extension (`Chrome MV3` & `Firefox MV3`)

## Summary

**V+ collects zero personal data, makes zero external network requests, and runs 100% locally in your browser.**

## What Data Is Handled

1. **Preferences & Local Cache (`chrome.storage.local` / `localStorage`)**
   - Feature toggles (Dark Mode, Privacy Mode, Auto-Open Student Login, Auto-Solve Image CAPTCHA, Auto-Submit Login, Redesigned Timetable, Attendance Calculator, CGPA Planner, Quick Navbar, Remember Semester).
   - Attendance defaults (Target %, 9-Pointer mode) and Privacy Mode display flags.
   - Parsed timetable slots (keyed by semester for your `NOW / NEXT` class indicator and Attendance/Course Page auto-semester selection) and parsed CGPA summary cache.
   - UI state such as last selected semester filter (`localStorage` on `vtop.vitap.ac.in`).

2. **Credentials & Session Security**
   - **Passwords are NEVER read, stored, logged, or transmitted.**
   - Optional **Auto-Submit Login** only checks whether username and password fields have been populated by your browser's own password manager, pauses cleanly on OTP / additional verification screens or error banners, and stores only a temporary per-session attempt counter in `sessionStorage` (`vh_auto_login_attempts`, reset on sign-in) to prevent submit loops.
   - All VTOP session requests remain strictly between your browser and `https://vtop.vitap.ac.in/*`.
   - Offline CAPTCHA solving executes completely on-device inside the extension using an embedded local linear model—CAPTCHA images never leave your browser.

3. **Data Sharing, Analytics & Telemetry**
   - **None.** No analytics SDKs, crash reporters, remote configs, remote scripts, ads, or third-party servers are contacted.

4. **Host Access Justification**
   - `storage`: Persist your extension settings and local timetable/CGPA caches locally on your device.
   - `https://vtop.vitap.ac.in/*`: Restrict content scripts exclusively to VIT-AP VTOP pages.

## Deleting Your Data

You can clear cached timetable and CGPA data at any time from **Extension Options**, or remove all stored extension data completely by uninstalling the extension.

## Disclaimer

*V+ is an independent, unofficial student-built project and is not affiliated with, endorsed by, or maintained by VIT-AP University.*
