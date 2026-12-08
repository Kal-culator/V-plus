# VTOP Sanitized HTML Fixtures

Save sanitized HTML snapshots from `https://vtop.vitap.ac.in/` here before finalizing Milestone 3 (`src/parsers/*`) and `src/adapters/vitap.ts` selectors.

## Sanitization Checklist
Before saving any snippet:
1. Replace personal/account values with dummy placeholders (`STUDENT_NAME`, `22BCE0000`, `student@vitapstudent.ac.in`, `+910000000000`).
2. Remove or redact hidden CSRF/session token values (`TOKEN_REDACTED`) and profile image URLs.
3. Preserve all tag names, IDs, classes, table `<thead>` / `<tbody>` column structures, `onclick`, `data-*`, and `href` attributes, plus at least 2–3 representative rows (Theory and Lab).

## Required Files
- `shell-logged-in.html` — Outer logged-in layout: top navbar (with native Logout button/form), left sidebar menu (`Marks`, `Grades / Grade History`, `Attendance`, `Outing -> Weekend / General`), and main AJAX content wrapper.
- `timetable.html` — Main content container HTML on the Time Table page (registered course list + weekly slot grid with Theory/Lab rows, rooms, timings).
- `attendance.html` — Main content container HTML on the Class Attendance page (headers, Theory row, Lab row, attended/total/% columns).
- `marks.html` — Main content container HTML on the Marks page (for Privacy Mode selector mapping).
- `grade-history.html` — Main content container HTML on the Grade History page (CGPA/credits summary + grade rows for `grades.ts` and Privacy Mode).
- `login.html` *(optional)* — Login screen HTML if Dark Mode should also theme the login view.
