# ShiftClear — release test register
Baseline: v5.6-preview.13, 11 December 2026.

## Evidence and blockers
Previous conversations reported syntax and targeted calculation passes, but full browser tests were blocked by administrator restrictions. Do not treat historical reports as fresh functional evidence. No production data should be used for destructive tests. Use a separate test profile and synthetic records. Record version, expected/actual result and evidence for each test.

## Release gates — all pending unless explicitly evidenced
- [ ] Fresh install and seven onboarding stages; manual and smart routes; existing user not forced to restart.
- [ ] Help links, tutorial next/back/close, first-use triggers/dismissal and persistence.
- [ ] Salary £33,800/year → £2,816.67/month and £16.25/hour at 40h/week (manual £16.19 override preserved); basis switching and rounding; validation and rate update scopes.
- [ ] Fixed salary empty historical period: basic salary shown, missing extras unknown; hourly missing records warning; partially recorded period warning.
- [ ] Unpaid sickness, other absence and late deductions; enhanced rates; no double counting; comparison and take-home agree.
- [ ] Payroll cycles weekly/fortnightly/four-weekly/monthly; manual and calendar/period sources; PAYE/NI/loans/pension methods; annualised estimate disclaimer.
- [ ] Custom fixed and percentage earnings/deductions; salary sacrifice/before/after tax; frequency conversions; start/end boundaries; one-off date; invalid dates and amounts; duplicate and generic overlap warnings.
- [ ] Percentage allowance £3,000 + 10% = £3,300; no recursive allowance base.
- [ ] Smart detection first aid/supervision/Cycle to Work/Smart Tech; multi-column ambiguity; no auto-save; unfinished edit protected; cancel resets fields; salary detection integration.
- [ ] Payslip import PDF/image/manual; loading, success count, error, scroll, validation, save dialog, history and comparison.
- [ ] Comparison reference: gross before sacrifice £3,249.69; pension £134.95; C2W £30.83; gross after sacrifice £3,083.91; tax £405.80; NI £162.87; other £51.75; net £2,463.49. November 16 payday for October period. Confirm gross basis and period.
- [ ] Calendar shifts, planner overwrite protection, OT before/after/within, enhanced rate periods, notes, late, payday and BH markers, UK dates, shift editor scroll and unsaved dialog.
- [ ] Holiday entitlement days/hours, carryover, prior adjustments, BH exclusion, paid/unpaid absences; attendance occasions, Bradford, review ranges and CSV.
- [ ] Regression: enhanced attendance example 13 unpaid hours and £195.50 estimated loss; 2 late arrivals, 1 sick day, 1 other absence.
- [ ] Empty states, home buttons, dropdowns, popups, contrast, light/dark, narrow/mobile and desktop layouts, accessibility.
- [ ] Backup export/restore round trip: v5.5 legacy data, new payroll items, tutorial preferences, malformed records, cancellation, reset; preserve all old keys and data.
- [ ] Offline launch, manifest/icons, service worker update/cache, installed app name/version, no stale app shell.
- [ ] Final source diff, syntax checks, version labels, README, release package, backup before deployment, rollback plan and versioned commit summary under 50 characters.

## Release policy
Do not mark a test passed without evidence. Document any blocker or accepted limitation. Do not publish previews to the live app. Keep deferred features in ROADMAP.md.

## Preview 14 — 11 December 2026
Salary basis switching retains the unrounded annual amount until pay or hours are edited. Source matched uploaded preview 13 byte-for-byte. 29 script syntax checks and seven targeted salary assertions passed. Browser, backup and full regression gates remain open.

## Preview 15 — 11 December 2026
Backup validation accepts saved earnings-source strings and blank payday; rejects impossible payday dates. Two previous failures reproduced; 12 new validation assertions and 29 script syntax checks passed. Full browser restore, rollback and legacy migration remain unverified.

## Preview 16
- Pending: mobile navigation, notification visibility, setup completion, payroll item editing/detection, enhanced earnings display, full regression and backup restore.
