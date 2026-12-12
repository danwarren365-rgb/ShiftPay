# ShiftClear — master roadmap
Updated 11 December 2026. Live: v5.5. Development baseline: v5.6-preview.15.
Owner: Daniel Warren. Branding provisional pending legal clearance.

Status: unchecked means outstanding or not fully verified. Never delete deferred requirements; record their destination release. All features unlocked during development.

## v5.6 — Payroll and usability
- [ ] Seven-stage onboarding: welcome, smart/manual setup, employment, tax/deductions, payday/periods, shifts/holidays, review. Existing users retain data; manual Free and smart Pro eventually.
- [ ] Help and revisitable walkthroughs; dismissible first-use guidance for scanner, comparison, enhanced rates, attendance, holidays, backups.
- [ ] Hourly/monthly/annual salary conversion using weekly hours × 52; fixed versus hourly pay; manual rate override; one save, validation and confirmation.
- [ ] Rate changes: upcoming shifts, selected date, all existing or new only; affected count; protect enhanced rates and actual payslips.
- [ ] Multiple named fixed/percentage deductions: salary sacrifice, before tax, after tax; weekly/monthly and other pay cycles; optional start/end; avoid duplicate generic deductions.
- [ ] Recurring and one-off allowances (first aid, supervision, shift premiums, holiday adjustments); date applicability and confirmation of smart detection.
- [ ] Scanner loading, error and success feedback with extracted count, scroll to figures, styled upload controls; manual review before saving.
- [ ] Payslip save confirmation with date/gross/net and history/add another/close; field-specific validation, scroll to first error and clear on correction.
- [ ] Payslip comparison naming and description; gross basis help; suggested payroll period with confirmation; UK date formats; expected vs actual, individual sacrifices/allowances, missing records warnings; fixed salary fallback, unknown not zero.
- [ ] Navy/slate/turquoise interface audit: tabs, dropdowns, dialogs, checkboxes, attendance contrast, light/dark mode; consistent semantic feedback.
- [ ] Home buttons: take-home turquoise, holidays green, attendance amber, history blue, future events purple.
- [ ] Calendar: distinct day/night/holiday/BH/overtime/sick/absence/off colours; BH visible with shifts; note/late/payday icons and legend.
- [ ] Empty states: payslips, holidays, shifts, attendance, overtime; useful actions; hide comparison until payslip exists; local privacy wording.
- [ ] Shift editor scroll reset on new date, collapsed late/enhanced sections; preserve position on continuing edit.
- [ ] Full regression, backup migration, mobile and offline testing (see TESTING.md).

## v5.7 — Calendar and holidays
- [ ] Personal events: name/date/time/category, appointments/family/birthdays/other, recurrence and optional reminders; no payroll/leave/attendance impact.
- [ ] Partial-day holidays: working and holiday hours together, fractional allowance, distinct marker, no double counting; do not silently convert notes.
- [ ] Explore partial-day sickness and other absences with correct attendance/Bradford treatment.
- [ ] Holiday history: full/partial, hours, taken/booked, year filter, open original shift.
- [ ] Group consecutive booked holidays on Home; total, view all, edit/cancel.
- [ ] Add shift and Generate shifts above calendar; default viewed month, protect existing records.
- [ ] Am I working? Home/calendar date and range search, hours, estimated earnings, next working/off day, view calendar; distinguish unknown from confirmed off.
- [ ] Smart holiday planner to maximise time off.
- [ ] Google/Samsung/Apple calendar sharing/export without wage data.

## v5.8 — Personalisation
- [ ] Accent, dark/light/system theme, individual shift colours, presets/custom picker, automatic contrast, restore defaults.
- [ ] Built-in customisable icons for shift types, payday, BH, partial holiday, enhanced pay, late and notes; text/icons/both; live preview.
- [ ] Custom home dashboard: hide/reorder cards; persist and back up preferences.

## v5.9 — Advanced earnings
- [ ] Live earnings (scheduled vs actual), clock in/out, breaks, forgotten clock-ins/outs.
- [ ] Automatic weekend/night/overtime rules including weekly threshold; enhanced overtime detection and breakdown.
- [ ] Overtime take-home what-if calculator.
- [ ] Universal work history search including notes.
- [ ] Multiple jobs with independent paydays, rates, allowances and rules.
- [ ] Professional PDF earnings, attendance and holiday reports.

## v6.0 — Commercial launch
- [ ] Android/Google Play, widgets, payday and shift notifications, secure cloud backups and authentication.
- [ ] Secure Free/Pro entitlements and subscriptions, not merely client-side hiding.
- [ ] Proposed agreed pricing: £2.99/month, £24.99/year, seven-day trial; verify store requirements.
- [ ] Free: calendar, basic earnings, planner, payday countdown, basic holidays, manual settings, backup/restore.
- [ ] Pro: advanced take-home, scanner, smart detection, comparison, Bradford/attendance, enhanced rates, advanced personalisation, PDF reports.
- [ ] Privacy policy, terms, proprietary licence review, third-party licences, trademark clearance, domain, Play compliance.
- [ ] Beta with 10–20 users; marketing and launch preparation.

## Longer term
- [ ] Wider employment arrangements, part-time and self-employed workers, parents/family organisation, personal and financial organisation, potential iPhone app.

## Development rules
Verify current source before edits; preserve storage keys, features and data; compare source/output; test and disclose gaps; distinguish live and prepared versions. Commit summary must include version and be under 50 characters. Maintain roadmap, changelog and testing records with each update. Update README branding before release; keep repository path and backup identifiers compatible.

## Preview 14 — 11 December 2026
Salary basis switching retains the unrounded annual amount until pay or hours are edited. Source matched uploaded preview 13 byte-for-byte. 29 script syntax checks and seven targeted salary assertions passed. Browser, backup and full regression gates remain open.

## Preview 15 — 11 December 2026
Backup validation accepts saved earnings-source strings and blank payday; rejects impossible payday dates. Two previous failures reproduced; 12 new validation assertions and 29 script syntax checks passed. Full browser restore, rollback and legacy migration remain unverified.

## Preview 16 visual priority
- Implemented initial visual pass; remaining full-screen audit, scanner feedback, all dialog/error states, date consistency and device testing remain open.
