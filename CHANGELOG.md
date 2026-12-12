# ShiftClear — changelog

## v5.6 (unreleased)
Baseline: preview.14. The following is a retrospective record of reported changes, not independent functional certification. See TESTING.md.

- Preview 1: comparison salary fallback, period suggestions, UK dates, import feedback and validation, terminology and interface improvements.
- Preview 2: salary entry redesign.
- Preview 3: custom payroll deductions and earnings.
- Preview 4: onboarding/help work.
- Preview 5: calendar colours/icons, home buttons and empty states.
- Preview 6: one-off payroll items, walkthroughs, shift editor scroll reset.
- Preview 7: smart payroll suggestions with manual review.
- Preview 8: contextual first-use guidance, empty states and interface contrast.
- Preview 9: unpaid salary adjustments and overlapping deduction dates.
- Preview 10: duplicate protection and backup/payroll validation.
- Preview 11: smart detection integration with salary fields.
- Preview 12: percentage allowance base, incomplete records warning, shared validation.
- Preview 13: protect unfinished payroll edits, cancel/reset controls.
- Project documentation: roadmap, changelog and testing register created; no application code change.

## v5.5 (live, reported)
ShiftClear branding, icons, manifest/service worker update, pay fixes. Existing ShiftPay repository and storage identifiers retained.

## Earlier milestones (reported)
- v5.4: payslip comparison foundation.
- v5.3: enhanced-rate attendance loss correction.
- v4.5: unsaved changes dialog.
- v4.1: attendance review and Bradford factor.
- v3.8: payroll periods and payday markers.

Historical entries are summaries, not a complete reconstruction of every commit.

## Preview 14 — 11 December 2026
Salary basis switching retains the unrounded annual amount until pay or hours are edited. Source matched uploaded preview 13 byte-for-byte. 29 script syntax checks and seven targeted salary assertions passed. Browser, backup and full regression gates remain open.

## Preview 15 — 11 December 2026
Backup validation accepts saved earnings-source strings and blank payday; rejects impossible payday dates. Two previous failures reproduced; 12 new validation assertions and 29 script syntax checks passed. Full browser restore, rollback and legacy migration remain unverified.

## v5.6-preview.16 — 12 December 2026
- Unified notification styling and restored explicit calculation feedback.
- Collapsible payroll items, separate enhanced earnings display, updated shift breakdown and chart.
- Navigation viewport adjustment and setup salary conversion reset; browser verification pending.
