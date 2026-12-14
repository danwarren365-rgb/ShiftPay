# ShiftClear — master roadmap
Updated 11 December 2026. Live: v5.5. Development baseline: v5.6-preview.20.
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

## Preview 17 — candidate, 12 December 2026
- Source: uploaded preview 16 matches all five files in delivered preview 16 ZIP byte-for-byte; private main screenshot consistent, exact commit hash not independently verified.
- Changes: single pink bank holiday border, preserve absence colour, today dot, compact calendar, borderless home actions, clarify prior leave inclusion, remove superseded take-home handler and viewport offset, field-specific missing pay input, payslip save details/actions and file input styling, enhanced earnings markup, worker icon synchronization.
- PASS: 30 inline script syntax checks, worker syntax, version and embedded HTML equality (except test banner), embedded assets refreshed.
- BLOCKED: rendered browser/device audit, complete notification coverage, scanner/OCR, payroll/attendance/holiday regression, backup and offline tests. Full visual acceptance checklist remains open; not an approved release.

Foundation stage 2: initial payroll and backup handler tests added (70 checks passing in total). Full attendance, holiday totals, payslip, browser, visual, offline and compatibility checks remain outstanding. No release approval.

### Foundation stage 3 evidence
- [x] Initial attendance, home leave and payslip parsing regression cases (86 total checks passing).
- [ ] Real browser flows, visual snapshots, OCR/PDF imports, CSV download and end-to-end comparison.
- [ ] Central design system and release protection; private commit verification.

### Foundation stage 4 blockers
- [ ] Fix cross-script runtime reference errors for netEstimateSource and selectEarnings; verify browser startup and dependent workflows.
- [ ] Verify real persistent storage and offline behaviour in a normal origin; establish visual baselines before CSS consolidation.

Foundation stage 5: scope defects repaired in preview18 candidate; isolated and limited browser tests pass. Full visual audit, notification redesign, design consolidation, real storage/offline/OCR/PDF testing and GitHub required checks remain open.

## Foundation stage 6 — preview 19
Private test worker lacks sw.js; skip service worker registration only on the private test hostname prefix to avoid a known missing-asset request. Production registration unchanged. 86 regression checks and five simulated-storage Chromium flows pass before and after. Real-origin persistence test added but blocked by Chromium ERR_BLOCKED_BY_ADMINISTRATOR on loopback; offline, visual, migration, OCR and remote release gates remain open. No public release approval. Rollback: preview 18.

## Foundation stage 7 — preview 20
Verified preview 19 candidate hashes and 86 baseline checks. Strict HH:MM validation now rejects malformed shift and enhanced-rate times; overnight shifts retained. Added eight regression checks including worker HTML parity. GitHub workflow now runs Chromium smoke and real-origin persistence tests after Node tests. 94/94 Node checks and five isolated-storage browser flows passed locally. Real-origin navigation remains blocked by administrator policy (both loopback in stage 6 and intercepted HTTPS attempted in stage 7); CI execution and required branch protection not verified. No public release approval. Visual, offline, migration, OCR and full device audit remain open. Rollback: preview 19.

## Foundation stage 8 — preview 20, testing-only update
Source: owner-uploaded GitHub archive ab3cc7df0b585f1a21c21c3f1a64e486c0109ece; candidate hashes matched. Owner screenshots show remote workflow #2 succeeded, including smoke and real-origin payslip/onboarding persistence steps. Individual assertion logs not supplied. Acceptance: preserve application and worker byte-for-byte; 94 Node tests and five existing smoke flows pass; add browser backup export, invalid restore, cancellation and partial restore checks; include new test in CI. All local acceptance checks passed using Chromium with simulated storage for smoke and backup. Backup test stops before reload; legacy migration, actual restored data after reload, offline, OCR and full visual/device audit remain open. Two export controls with identical labels observed; audit their respective purposes in visual overhaul. CI runner remains Ubuntu 24.04; update checkout/setup-node to v5 and setup-python to v6 (Node 24 action runtime) to address deprecation; remote compatibility and warning removal pending next GitHub run. Required branch protection and live deployment parity remain unverified. No public release approval. Application version remains preview 20; rollback is commit ab3cc7d. No application code changed.

## Foundation stage 9 — preview 20, recovery test candidate
Source: owner-uploaded GitHub archive 4ab51c0fb39169a553ddd278a0446ca4c68ee4c4; candidate hashes verified. Owner screenshot confirms workflow #5 passed including backup.py. Acceptance: preserve app and worker bytes; retain 94 Node tests and existing browser tests; add real-origin legacy-format partial restore, reload, restart and offline navigation checks; upgrade action runtime versions. Local: 94/94 Node, five smoke and four simulated-storage backup checks passed. New recovery.py compiles but execution blocked at first navigation by ERR_BLOCKED_BY_ADMINISTRATOR; no recovery/offline pass claimed. Synthetic legacy envelope is not a historical export; full migration remains open. Workflow upgrades checkout/setup-node to v5 and setup-python to v6; remote execution and warning removal pending. Stage 8 action upgrades were proposed, not present in source. Visual checklist, OCR, device audit, branch protection and deployment parity remain open. No release approval; app and worker unchanged; rollback commit 4ab51c0.

## Foundation stage 10 — preview 20, visual testing foundation
Source: owner-uploaded archive af0a3db7c63df3e05e7f3f52a635b60900126016; candidate hashes match. Owner screenshots confirm workflow #9 passed, including recovery.py and updated action versions; individual assertion logs not supplied. Stage 9 synthetic legacy restore/restart/offline scenario therefore passed remotely; historical migration remains open.
Acceptance: preserve application and worker bytes, retain existing tests, capture reproducible initial screenshots at 360x800, 390x844 and 844x390 in both themes, check visible pages, horizontal overflow, bottom navigation geometry, bank holiday outline and shift dialog. Local Chromium: 132/132 assertions, 45 screenshots, 94/94 Node tests, five smoke and four backup scenarios passed. Simulated storage and blocked external network; theme selected via hidden native control (not a user interaction test). Initial 390px screenshot contact sheet inspected; references are unapproved, no pixel-diff gate yet. CI now runs visual.py and uploads screenshots even on failure; remote execution pending. Full scroll/keyboard/safe-area, shift colour matrix, markers, all dialogs, notifications, errors, contrast, OCR/PDF, historical migration, physical devices, branch protection and deployment parity remain open. No application or worker changes, no release approval. Rollback: af0a3db.

## Stage 10 extension — preview 20
Source archive commit ad23b6abfda8ba7a84f86408ab7a27639112d990; candidate hashes matched. Owner evidence: workflow #12 passed and artifact generated; initial screenshot review identified coverage gaps. Added extended_visual.py and CI step, preserving existing tests and app/worker bytes. Local Chromium passed six viewport/theme scenarios: seven shift background colours, day shift on bank holiday with single pink border, four marker DOM visibility checks, invalid hourly rate rejection, and successful shift save with note in simulated storage. 94/94 Node tests passed before and after. 18 new screenshots generated; remote execution and screenshot review pending. Marker clipping, confirmation visibility, UK date rendering, landscape usability, full bank holiday matrix, other dialogs, physical devices, historical migration, OCR, branch protection and deployment parity remain open. Node 20 warning likely upload-artifact@v4; exact annotation not supplied; unchanged. No release approval. Rollback commit ad23b6a.

## Foundation stage 11 — preview 20, interaction checks
Source: owner-uploaded archive 80da94730c80e83a57e934682f31734b54489829; candidate hashes matched. Owner screenshots confirm workflow #16 succeeded, artifact 2.65 MB generated and prior Node 20 warning no longer displayed after upload-artifact@v6. Previous visual review identified narrow calendar readability and landscape space concerns. Added interaction.py and CI step; six viewport/theme scenarios passed locally, covering seven bank-holiday shift backgrounds with single pink border, editor scroll to note, continue/discard prompt, invalid hourly rate, save confirmation and saved note reopening. 94/94 Node tests, existing smoke, backup, visual and extended visual scripts passed locally. Simulated storage, desktop Chromium viewport emulation and blocked external network; not physical touch/keyboard or full control reachability testing. Error was explicitly scrolled into view by test; automatic error visibility not established. No pixel-diff gate, full dialog/marker audit, historical migration, OCR, branch protection or deployment parity approval. Existing real-origin persistence/recovery not rerun locally; CI pending. Application and worker unchanged; no public release approval. Rollback: 80da947.

## Preview 21 — compact homepage candidate
Source: owner-uploaded commit 2d9997b; candidate fingerprints matched. Workflow #19 success shown by owner. Acceptance: compact home earnings, four clickable stats (single payday countdown), upcoming shifts and holidays, collapsed allowance breakdown with existing year/edit controls, attendance and payslip; active navigation highlight. Preserve calculations, storage and existing tests. Two-column mobile stats chosen for readability; no new month selector or notification feature. Local: 94/94 baseline and 95/95 candidate Node checks; visual, smoke, backup, extended visual and interaction scripts passed in emulated Chromium. Initial 390px dark home screenshot inspected. Real-origin persistence/recovery, physical device, full visual checklist, OCR, historical migration and deployment parity remain unverified. Candidate only; rollback commit 2d9997b; public app unchanged.

## Preview 22 — compact dashboard candidate
Source archive ee7a1be231ddffb9c06f89a8f73b99bb2638bd79; candidate hashes matched; owner workflow #20 passed and preview21 phone screenshots reviewed. Added shared calendar month navigation, moved existing payday button into earnings, three compact stats, inline calendar actions, reduced card spacing and turquoise home actions. Existing calculations and storage unchanged. Local baseline 95/95, candidate 96/96 Node checks, 132 visual assertions, smoke, backup, extended visual, interaction and new homepage month/payday browser check passed using emulated Chromium and simulated storage. Reviewed 390px dark empty-state screenshot. No measured 30–40% reduction, populated-state visual review, physical phone, real-origin persistence/recovery, historical migration, OCR or full visual acceptance approval. Upcoming holiday empty state remains a compact card, not a single clickable row; allowance and attendance remain stacked; payslip retains existing controls. CI pending. Rollback ee7a1be; public app unchanged.

## Preview 23 — calendar-first candidate
Source: owner-uploaded commit 80893776; preview 22 hashes matched and 96 baseline Node tests passed. Calendar moved above monthly overview, compact header and grid spacing, weekday names, Today control, compact existing planner/leave/attendance actions, collapsible pay guidance. Existing shift editor, colours, bank holiday borders, storage and payroll logic retained; homepage layout unchanged. Candidate 97/97 Node checks, homepage and calendar navigation/attendance checks and smoke passed locally. Visual, backup, extended visual and interaction passed before final attendance-button deduplication; final CI rerun required. Physical device, real-origin persistence/recovery, OCR and complete visual audit remain open. Rollback: 80893776. No production deployment.

## Preview 24 — calendar and shift editor refinement
Source b64a374; candidate hashes verified. Mint #bbf7d0 single bank holiday border and matching badge/legend; shift fills preserved. Calendar arrows match Home, leave balance reduced, action labels centred. Existing overtime, premium and note inputs grouped in collapsed sections with populated indicators; sticky save/error area and matching selected shift colours. Baseline 97/97, candidate 98/98 Node checks; smoke, backup, visual, extended visual, interaction, homepage22, calendar23 and editor24 passed in local emulated Chromium. Real-origin persistence/recovery, physical phone, full visual audit, OCR and historical migration remain open; CI and deployment pending. Rollback b64a374; no public release approval.

## Preview 25 — visual consistency candidate
Source owner-uploaded archive commit 30d7cd6, candidate hashes matched; baseline 98/98 Node checks. Shared homepage typography tokens, attendance cards and expandable Bradford explanation, financial impact card, existing history navigation restyled, ER/SP markers, exact calendar pay, filled success notices, session page restoration and editor viewport limit. Existing payroll and storage schema unchanged. 99/99 Node checks; existing eight emulated browser scripts passed before final dropdown styling; new design25 checks passed at 360, 390 and 844 widths. CI adds design25.py. Full app-wide CSS consolidation, full notification coverage, real reload/navigation, physical scrolling, all marker combinations, light-mode attendance review, OCR, real-origin persistence/recovery and deployment parity remain open. No production release approval. Rollback 30d7cd6.

## Preview 26 — readability candidate
Source db4856c, candidate hashes matched; owner workflow #34 success and phone preview 25 banner observed. Shared body 16px, secondary 14px, section 20px, navigation 13px, improved muted contrast and larger controls. Calendar cell text deliberately remains 9px after 11px trial split exact currency amounts at 360px; calendar date 14px, legend 13px. CSS and version labels only in app; worker banner 26 and embedded HTML parity checked. 99/99 Node checks; eight existing emulated scripts passed before final calendar adjustment; design25 and extended_visual passed after adjustment. New type26 check added to CI. Physical phone, full visual consistency, all marker combinations, real reload/navigation, historical migration, OCR, real-origin persistence/recovery and public release checks remain open; previous roadmap items retained. Rollback db4856c. No public deployment.

### Preview 26 contrast refinement
Owner phone screenshots identified low contrast in light-mode payday, holiday and payslip controls. Explicit light-mode colours added for those controls, footer and overtime totals; dark mode unchanged. Targeted computed-style and palette contrast checks added to type26.py. Full app-wide contrast audit and physical verification remain open; no public deployment.

## Preview 27 — attendance refinement
Owner-uploaded preview 26 archive fingerprints matched. Phone evidence: custom date filtering, empty state, populated CSV and absence reason preservation after note removal and refresh passed. Four fixes: full-width turquoise attendance action (summary retained), readable review selector and close control, reset report scroll on opening from Home or Calendar. Existing calculation and storage logic unchanged. Baseline and candidate 99/99 Node tests; attendance27 both themes at 360px, design25 at 360/390/844, type26, calendar23 and editor24 passed in emulated Chromium. Other regression scripts, full app-wide visual audit, real-origin persistence/recovery, physical phone retest, CI and deployment remain outstanding. No public release approval.

## Preview 27 — release governance
Source ac928d5, consolidated attendance candidate and governance controls. AGENTS.md is the entry point; TEST_RESULTS.json preserves owner evidence; RELEASE_CHECKLIST.md defines public blockers. Run tests/release_gate.py in CI and --public before production. Previously passed manual attendance tests are retained; only targeted physical UI confirmation is pending. Remote required checks and production protection are not configured by this package.

## Preview 27 — historical backup compatibility audit
Source b3cb6c5, candidate fingerprints verified. Public v5.5 archive index SHA-256 d8bffc549ee0f416602b6678d11abfe74fc8d6e4fb5685f577a61bbf105846f2. Added synthetic fixture covering all 15 legacy backup keys and actual candidate restore handler test with simulated storage and source-derived allowlist. 100/100 Node checks passed. Not a real historical export or same-origin upgrade; post-reload rendering remains open. Workflow #41 success evidenced by owner screenshot, individual logs not inspected. No app or worker changes; public gate remains blocked. Next: real-origin upgrade and payroll boundary audit.

## Preview 27 — payroll boundaries and migration CI
Source b3cb6c5 plus prior migration audit; app and worker fingerprints unchanged. 113/113 Node tests passed, including 13 new annualised tax/NI/loan boundary assertions. These test the estimate model, not independent statutory PAYE compliance. New browser/migration27.py seeds synthetic legacy storage and checks shift, payslip and settings preservation across reloads; local Chromium navigation blocked by administrator policy, including actual v5.5-to-candidate attempt. CI execution pending; actual historical upgrade and rendered data remain open. Candidate gate passed; public gate blocked. No owner manual retest required.

### Public blockers identified in statutory/parser audit
- Clarify supported tax jurisdictions and NI category A limitation; verify exact period loan rounding and estimator limitations.
- Reject ambiguous comma-decimal OCR amounts and flag inconsistent gross/net/deduction totals; verify image/PDF import runtime.


## Preview 28 — payslip safeguards
Preview 28 working candidate: reject malformed UK OCR monetary tokens; warn when scanned gross minus total deductions differs from net; explicitly disclose category A, supported jurisdictions and annualised non-cumulative estimate. 122/122 Node tests and Chromium smoke passed, including new warning and rejection UI checks. Worker parity and candidate gate passed. Full browser regression, OCR/PDF runtime, exact PAYE and unsupported categories remain open. No upload or deployment.

## Preview 28 — full local regression
122/122 Node tests and 11/14 browser suites passed. Migration27, persistence and recovery blocked by Chromium ERR_BLOCKED_BY_ADMINISTRATOR on localhost navigation; rerun in CI, not owner manual retest. Backup UI passed export, invalid/cancelled restore and partial restore preservation. Production service worker retains v5.5 cache identifier; production upgrade and offline verification remain release blockers. No application changes or deployment.

## Preview 28 — payslip runtime CI coverage
Added synthetic PDF/image integration test to CI; Python syntax passed; 122/122 Node checks and candidate gate passed. Local CDN DNS resolution failed and default Playwright browser unavailable. Runtime integration remains unverified. No application changes.

## Preview 28 production upgrade
Versioned cache, reload precache and current-cache fallback. Three mocked lifecycle tests passed; 125/125 Node tests. Embedded worker HTML mismatch corrected. Exact public v5.5 fixture and same-origin upgrade/rollback CI test added; local navigation blocked. Public gate remains blocked.

## Preview 28 — CI #49 correction
Source 780f7b0, six fingerprints verified. CI migration reload timed out; OCR and production upgrade skipped. Replace intercepted document with real HTTP seed and two reloads; clear prior PDF result before image scan and require successful extraction; run all three integration steps even if earlier steps fail (unless cancelled). No application changes. Local migration blocked by administrator browser policy; remote verification required. Existing manual results retained; public release remains blocked.


## Preview 28 — legacy payday startup correction
Source 29105d2. CI #52 migration navigation timeout; OCR and production upgrade steps show success in owner screenshot, detailed logs not reviewed. Found incomplete synthetic payday rules {} enter monthly candidate branch with undefined day, yielding NaN and unbounded payday adjustment loop. Guard invalid cycles/days and nonfinite adjustment dates; no storage rewrite. 129/129 Node tests, seeded Chromium startup with simulated storage and smoke passed locally; real-origin migration still blocked locally by administrator policy. Worker HTML parity and candidate gate passed. Public gate remains blocked. Preview 28 correction, no production deployment.

## Preview 29 — path migration candidate
Relative manifest launch/scope, legacy manifest ID retained, scope-isolated new-path cache; existing storage keys and UI unchanged except version. Public gate remains open; verify installed app identity and same-origin dual-path offline behavior before rename. Rollback: cae36e4.
