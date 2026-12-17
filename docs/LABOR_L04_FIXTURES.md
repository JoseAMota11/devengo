# L04 acceptance specifications

**Proposed scope.** Follow the [L04 contract and evidence](LABOR_L04_PREPARATION.md). Each matrix row is a future parameterized test with exact state, reason, path or cent amounts. Historical [L01 cases](LABOR_L01_FIXTURES.md#horas-extra-lab-hex-) remain reproducible as originally documented where the original facts suffice. L04 adds evidence requirements and narrower dispositions below. All data are synthetic.

## Common fixture construction

- **W (daytime).** Week `[2026-02-07 12:00, 2026-02-14 12:00)` in RD. All regime, wage, calendar and evidence attestations are known and in scope. The ordinary weekday plan is 07:00–11:00 and 12:00–16:00. Closing Saturday is 07:00–11:00. The opening Saturday and Sunday are known empty for both plans and actual work. Actual equals the plan unless changed, with each elapsed interval expressed in seconds. Use RD$30,000.00 monthly and assess at 2026-02-14 12:00. Use the same calendar and local evidence when switching modes. If the fixture moves the week, use the new closing instant as its assessment timestamp unless the test supplies another one.
- **T (threshold).** Derived from W. Extend Monday–Thursday to 21:00 and Friday to 20:00. Cumulative work is 64h at Friday close, including 24 extraordinary hours. Saturday's planned 07:00–11:00 brings the observed total to exactly 68h when fully worked. Alter Saturday up to noon to test the next second/minute/hour. Earlier effective time and interval counts are explicit so the test cannot infer a threshold from a weekly total alone.
- **N (night).** Within W, planned and actual 2026-02-09 22:00 to 2026-02-10 06:00, same known regime and no excluded overlap. Full verified week report totals 44h including this 8h ordinary shift. Use exact intervals. These fixtures value remuneration and make no break-compliance or legal-authorization determination.
- **B (bonificación).** Private for-profit employer under CT, no exclusion, covered by art. 24 INFOTEP, calendar fiscal exercise 2026. As-of `2027-04-15`, final company data date `2027-03-31`, actual payment date unknown. Employment entered `2024-02-01`, continuous and active at close, and earns the fixed RD$30,000.00 ordinary per month. Expected 38.b cap RD$56,651.28. Use `profits: unknown` unless supplied; “positive” means confirmed profits of RD$1,000,000.00 with a verified three-positive-cap-person census and `sumOfCaps=250000.00`, both including this person's independently calculated cap. For a changed service branch with confirmed profits, update the attested subject cap unless testing inconsistency.

## Working-time domain

| ID | Input delta | Exact expected output |
|---|---|---|
| W01 | W, Monday extends to 17:00, Saturday ends 10:00 (HEXD-01 with dates) | 44h effective, 1h extra at 35%, none at 100%. H01; `quarterlyLimit: not-assessed`. |
| W02 | W with weekdays extended to 18:00 (HEXD-02) | 54h effective, 10h at 35%, H03. |
| W03 | W, Monday second interval 12–14, Tuesday ends 18 (HEXD-06) | 44h effective, 2h at 35%, H02. |
| W04 | W unchanged, or all eight work rows confirmed empty | Confirmed zero extra in both, effective totals 44h and 0h respectively. |
| W05 | Delete opening Saturday or Sunday row, or set a worked/scheduled series to unknown | `unknown(incomplete-week)`, no gross. |
| W06 | Weekly total 44h with detailed mode and no date/records (HEXD-05) | `invalid(daily-detail-required)`; do the same with a bare total in preclassified mode and require `unknown(preclassification-unverified)` if it has valid shape. |
| W07 | Add Sunday Feb 8 07:00–13:00 to W; alternatively attach to week Jan 31–Feb 7 | `unsupported(weekly-rest-work)` in W; `invalid(outside-week)` in the preceding week. This is dated HEXD-07. |
| W08 | W Saturday 11:00–12:00 as extension, with no other extra; then add 12:00:00–12:00:01 | First segment H01 in W, second belongs to next week and is `outside-week` if sent with W; when assigned to next week `weekly-rest-work`. A single unsplit crossing interval is invalid. |
| W09 | Sat Feb 14 11:59:59, 12:00:00, 12:00:01 start points, and Mon Feb 9 00:00 | First belongs to W, last three respective checks assign the two noon-and-after points to next week/rest and Monday midnight to W/outside default rest. If worked Monday at midnight the daytime mode still excludes it. |
| W10 | Work begins on Feb 27 holiday (week Feb 21), or confirm no work that date despite a standard plan | Worked → `holiday-work`. No work → permitted and excluded from cumulative effective time. |
| W11 | Work on Tue Jan 6 in week Jan 3, then identical extra on observed Mon Jan 5 | Jan 6 can qualify. Jan 5 → `holiday-work`. Repeat May 1/4 and Nov 6/9 with correct weekly windows. |
| W12 | Work on observed Aug 16 Sunday 08:00; separately add 22:00 on holiday Feb 27 | `weekly-rest-work` with secondary holiday reason for Aug 16. Feb 27 → `holiday-work` before night. No amounts. |
| W13 | Known local non-working day coincides with weekday work; unknown local calendar plus otherwise valid work | `local-nonworking-day`; then `unknown` with calendar field path. |
| W14 | Rest basis unknown; rest agreed from Sunday evening; employer has art. 147 resolution changing boundary | `working-regime-unknown`; `alternate-weekly-rest`; `schedule`. |
| W15 | Director or intermittent role, 40h contract, averaged week, 44h ordinary plan with unsafe overlap, unclassified variable pay | `art-150` for role/intermittent; `schedule` for 40h/averaged/known variable basis; overlapping planned intervals `invalid` before regime checks. |
| W16 | Extra before start, excluded lunch work, or work entirely outside plan with no actual ordinary time that date | `unsupported(schedule-deviation)`, even if scalar worked minutes equal the schedule. |
| W17 | Duplicate rows, partial Saturday slice with wrong date, negative/reversed/overlapping or 24:00:00 endpoints | Path-specific `invalid`, even if total alone looks legal. A touching interval is allowed. |
| W18 | Entire legal week crosses a 2026 boundary (Dec 27 2025 or Dec 26 2026 start); same but one active time malformed | Correct records → `unsupported(coverage)`. Malformed input → `invalid` first. |
| W19 | Preclassified T plus 1h at end: 69h effective, 24h at 35%, 1h at 100%, zero ordinary tail | H08; matches T detailed. Same facts with record attestation unknown → `preclassification-unverified`. |
| W20 | Preclassified 44.01h with 0.01h at 35% (HEXP-02), then switch to all zeros with a complete zero report | First H04. Second `confirmed-zero`. A blank band or weekly total → `preclassification-unverified`. |
| W21 | Preclassified total 69h, 100% 0, ordinary-tail 0; total 44h but 45h extra; or 70h total, 24/2 extras and no ordinary tail (HEXP-01) | All `invalid(preclassified-inconsistent)`. The first lacks a classified tail, the second exceeds total, the third claims 44h ordinary and two Saturday tail hours at 100%. HEXP-01's historical arithmetic remains H09 only. |
| W22 | Preclassified declared otherwise consistent on one observed holiday week, effective total 71h or ordinary 44h, or confirmed classified holiday working hours | Arithmetic impossibility → `preclassified-inconsistent` if no excluded work is declared and bounds apply. Explicit excluded holiday work with otherwise consistent raw totals → `unsupported(preclassified-overlap)`. |
| W23 | Complete facts and valid shapes but feature decision not adopted; repeat with malformed active amount | `blocked` with relevant decision ID; malformed → `invalid`. |
| W24 | Week Feb 21–28. Monday is missed, Friday Feb 27 holiday is unworked, Tuesday extends to 17:00. Other dates match W’s relative schedule. | 29h effective. The one overtime hour survives, H01. |
| W25 | T with 1h extra plus replacement of one ordinary weekday second by one excluded-break second | `unsupported(schedule-deviation)` precedes threshold valuation. No reconciliation by scalar total. |
| W26 | Assess T with Saturday work ending at 11:01, one second before the week closes, then at the closing instant. Repeat with an actual record after the assessment timestamp. | First `incomplete-week`. Closing noon allows valuation. Known future actual interval → `invalid(actual-after-assessment)`. |

## Threshold and night domain

| ID | Treatment and exact monetary oracle in DOP |
|---|---|
| H01 | 1h × 1.35: base equivalent 157.36, premium 55.08, gross additional 212.44. |
| H02 | 2h × 1.35: 314.73 / 110.15 / 424.88. |
| H03 | 10h × 1.35: 1573.65 / 550.77 / 2124.42. |
| H04 | 36 seconds × 1.35 (0.01h): 1.57 / 0.55 / 2.12. |
| H05 | T closing at 10:59 (67h59m) or at 11:00 (68h): 24h at 35%, 0 at 100%. 3776.75 / 1321.87 / 5098.62 in both. |
| H06 | T closing 11:00:01 (68h + 1s): 24h at 35% + 1s at 100%. The tail carries positive duration even when its gross rounds to 0.09. |
| H07 | T closing 11:01 (68h01m): 24h at 35%, 1 min at 100%. Tail 2.62 / 2.63 / 5.25, total 5103.87. |
| H08 | T closing at noon (hour 69 entirely extraordinary), 24h at 35% and 1h at 100%. Tail 157.36 / 157.37 / 314.73, total 5413.35. Same monetary reference as HEXD-03 with different actual time facts. |
| H09 | Historical HEXP-01 arithmetic only: 24h at 35% + 2h at 100% → 5098.62 + 629.46 = 5728.08. Assert the proposed gate using W21 before any money is emitted. Historical HEXD-08 (84h) is also arithmetic only because its original schedule exceeds the 75h available in the bounded daytime windows. |
| H10 | HEXD-04: extend all five weekdays to 21:00 and Saturday actual = 08–12 scheduled. Total 69h, last hour ordinary. At 68h exactly if Saturday actual ends 11:00, base 3934.12, premium 1376.94, additional 5311.06. At 11:00:01 or noon, `ordinary-after-68`. Preclassified equivalent 69h/25h/0/1h ordinary tail → same exclusion. Counterfactual 69th paid at 2× adds gross 314.73 (base 157.36 already paid, reconciled incremental premium 157.37): gross selected 5625.79, incremental 5468.43. |
| H11 | N ordinary full night: ordinary equivalent 1258.92 already included in salary, premium 188.84, reference shift value 1447.76. Replace the night report with complete known no-night work → `confirmed-zero(no-night-work)`. |
| H12 | N shift partly daytime, use exactly 3h nighttime and 5h daytime; repeat just below/above 3h | `mixed-shift` in all. Pure 21:00–05:00, and 23:00–07:00 with otherwise compatible evidence yield H11. |
| H13 | Night shifts extended or otherwise classified as overtime; same but intersects holiday after local midnight (e.g. Feb 26–27) | `night-overtime` for a verified extension; `holiday-work` first for the overlap. A short or mixed shift ending exactly at the holiday's first midnight has no overlap. The 21:00–00:00 window cannot contain a full eight-hour pure night shift. |
| H14 | N actual/stated hours contradiction (weekly total 7h), no confirmed weekly total, and night in Sunday rest | `invalid`, `unknown`, and `weekly-rest-work` respectively. No stacking. |
| H15 | Preclassified otherwise known week with 69h total, 25h at 35%, 0 at 100%, 1h ordinary-tail and verified holiday work | `preclassified-overlap` with no monetary output. For a clean context exactly the same duration record triggers H10's `ordinary-after-68`. |

## Bonificación domain

| ID | Input delta from B | Expected state, rule or amount |
|---|---|---|
| B01 | Start 2026-05-01, verified ordinary sum 240000.00 within overlap | 38.a, cap 37767.52, allocation N/D. |
| B02 | Start 2026-07-01, sum 180000.00 | 38.a, 28325.64. |
| B03 | Start 2026-01-02 / 2026-01-01 / 2025-12-31 | Just under 1 year with verified partial-period sum 359000.00 → 38.a, 56493.92. Exact 1 year and just over → 38.b, 56651.28 each. |
| B04 | Start 2024-01-02 / 2024-01-01 / 2023-12-31 | Before / at / after three years at close: 38.b 56651.28 / 38.c 75535.04 / 38.c 75535.04. |
| B05 | Start 2023-09-01, exit 2026-08-31, verified 240000.00 | Exact 3 years at exit, 38.d, 50356.69. Exit one day later with verified additional earnings recalculates 38.d; one day earlier → `partial-exercise-38b`. |
| B06 | Start 2024-12-31, exit 2026-09-30, annual salary sum supplied | `partial-exercise-38b`; no cap/extrapolation using 38.a or 38.d. |
| B07 | Start 2025-04-15, exit 2026-04-13 / 04-14 / 04-15, with known 103000.00 fiscal earnings before the threshold | Day before one year → 38.a, cap 16208.56. Exact and above one year → `partial-exercise-38b`. The partial exercise invalidates the 38.b valuation even though reaching a year would activate 38.b at a full year close. |
| B08 | Start 2024-01-01, exit 2026-12-31, verified 360000.00. Exit after close alternative | 38.d 75535.04 for actual exit on closing day; 38.c 75535.04 continuing at close or exited later. Compare rule IDs even when gross matches. |
| B09 | Last day 2025-12-31 or first day 2027-01-01; then reversed dates. Repeat ending 2026-01-01 with start 2025-12-02 and verified positive earnings covering the one in-year day. | `invalid(no-fiscal-year-overlap)`; `invalid(date-order)`; one-day positive overlap → 38.a. |
| B10 | Zona franca, known valid contract by obra, and unknown/disputed indefinite facts | `exempt-free-zone`; `contract-scope`; unknown gives `eligibility-unknown`; known disputed classification outside scope is `contract-scope`. |
| B11 | Agricultural capital RD$999999.99 / 1000000.00 / 1000000.01; operations began 2020, no special coverage | First two `exempt-agricultural-capital`. Last eligible; unknown capital gives N/D. |
| B12 | New industrial/an included sector starts 2024-01-01, no contrary agreement / agreement exists / agreement unknown. Compare retail start 2024-01-01, industrial start 2023-01-01 and 2023-07-01. | `exempt-startup` / `agreement-scope` / `eligibility-unknown`. Retail and exact third anniversary on 2026-01-01 eligible. Threshold reached during 2026 → `employer-scope`. |
| B13 | Start 2023-03-01, exit 2026-02-27 / 02-28 / 03-01. Separately operations start 2024-02-29 and a three-year anniversary after this exercise. | First → `partial-exercise-38b`; exact or later → 38.d. Operations leap-day ambiguity outside the exercise does not suppress the verified startup result. |
| B14 | Profit unknown / final record zero / confirmed loss of 40.00, with same eligible facts | Cap only (gross and INFOTEP N/D) / confirmed gross and INFOTEP 0.00 / same confirmed zero. ISR/net N/D in all. |
| B15 | Positive with agreed aggregate exactly as B | 22660.51 gross; 113.30 worker INFOTEP; ISR/net N/D. The independently computed 22547.21 difference is neither displayed nor labelled net. |
| B16 | Positive with P = 2500000.00, then P = 5000000.00, same Σ cap | At and above capacity: 56651.28 gross, INFOTEP 283.26 in each. |
| B17 | Positive P = 0.04 and 250000.00 aggregate; separately P = 1000.00 for one included positive cap, Σ 56651.28 | Gross calculated 0.00 with `roundedToZero` and INFOTEP calculated 0.00. Second gross 100.00, INFOTEP 0.50. |
| B18 | Positive profit, no aggregate / unknown count or completeness / subject company cap is 56651.29 | First two `aggregate-unverified`, cap only. Third `invalid(aggregate-subject-mismatch)`, no gross. |
| B19 | Matching attested cap but Σ = 50000.00 or 0; positive P with count 1 and Σ 250000.00; count 3 with Σ 56651.29 | `aggregate-below-individual` for smaller Σ; `aggregate-count-mismatch` for latter two. Cap remains available. |
| B20 | Positive source for another fiscal period/company, subject not included, date before close, or bad decimal | `aggregate-period-or-unit` for mismatch/subject exclusion; date or syntax invalid on source fields. Absence of evidence gives unknown, not positive. |
| B21 | Fiscal 2027 or alternate fiscal dates, December future earnings promised, as-of 2026-12-07 before close, then resolved regime with known final zero but unknown earnings | Fiscal `coverage`; a mere promise is `earnings-unknown`; company allocations before close unavailable; known final zero resolves eligible gross/INFOTEP while cap remains N/D. |
| B22 | Payment unknown / actual 2027-04-01 / actual after Apr 30 but on/before assessment / actual 2026-12-31 | First three keep gross; projection window 2027-03-31…2027-04-30, ISR/net N/D and late-date explanation where applicable. Fourth invalid. `payrollContextForNet` rejected at domain schema. |
| B23 | Positive profit vs a zero-profit discriminant with a positive-only aggregate, then optional active earnings negative/zero/missing/crosses exit | Superseded aggregate invalid at domain boundary. Negative or impossible earnings interval invalid. Verified zero earnings or unknown earnings leaves cap N/D by its distinct reason; no positive allocation. |
| B24 | Combine malformed aggregate with unknown earnings, then known out-of-scope employer and well-formed unknown profits | Active syntax issues always surface; no allocation. Known employer exclusion takes precedence over missing positive-amount facts. |
| B25 | Start 2024-02-29, exit 2026-02-28: no threshold ambiguity at either 1 or 3 years. Separately operations start 2022-02-28 (three years before fiscal start). | First `partial-exercise-38b`; second otherwise eligible. Exercise coverage makes actual one/three-year leap ambiguity rare. Contract must still support the D-03 helper's neighborhood tests with artificial reference dates. |
| B26 | Otherwise B15 with verified late 2028 actual payment and a later as-of date | Gross unchanged. Worker INFOTEP, ISR and net N/D under the payment coverage rule. |

## Paid overtime and N04 transfer

| ID | Input | Expected |
|---|---|---|
| I01 | In W, extend Mon–Wed to 18:00 each. Confirm complete February 2026 receipt on Feb 27, gross 1274.65, covered payer, ordinary base 50000.00 | Estimate 944.19 / 330.46 / 1274.65 (base equivalent / premium / gross). Actual transfer via explicit action. Direct gross 51274.65, AFP 1435.00, SFS 1520.00, ISR base 48319.65, ISR 2045.20, net 46274.45. |
| I02 | Sunday HEXD-07 in W and no receipt evidence | `weekly-rest-work`; no transfer. INT-05's independent paid amount remains valid in I01. |
| I03 | W/I01 estimate alone, then receipt separately declares paid gross explicitly different from estimate but correctly classified | First `payment-unverified`. Active value is the paid receipt amount after action, no copying the estimate and no equality requirement. |
| I04 | Additional category already populated with same canonical gross (manual or imported) and repeat double click | `already-applied`; exactly one slot, same direct result. |
| I05 | Existing 100.00, then try 1274.65, cancel, retry and accept | `replace-required`, then no mutation on cancel; successful replacement contains exactly 1274.65, never 1374.65. |
| I06 | Wage plus receipt exceeds N04 gross bound or base invalid | Reject candidate against N04, destination unchanged, field error visible. |
| I07 | Payment on 2026-03-03 for February work, with February destination then March destination | Mismatch first, March only if matching payer/coverage; no February assignment. |
| I08 | 2027 payment, or assessment future relative to as-of, or covered but different employer | `payment-coverage`; invalid future actual; `target-month-or-employment` respectively. |
| I09 | Night rate, due unpaid overtime, holiday/rest line, fixed recurrence, partial month's overtime, already embedded base, premium-only or mixed/ambiguous amount | Explicit excluded cases → `payment-scope`; absent verification → `payment-unverified`; no candidate. |
| I10 | Verified zero received, and zero typed with assertion of a positive receipt | First `confirmed-zero(no-paid-overtime)`; second `invalid(payment-conflict)`. |
| I11 | Attempt import to ordinary forecast, annual regalía wrapper, inverse or both A/B simulator drafts | `unsupported(destination)` for L04 direct-only handoff. Verify annual/L02 2026 ordinary numbers and 2027 block without changes. |
| I12 | After candidate confirmed, edit any destination field, source amount/date/employer evidence, or restore older form before acceptance | Pending confirmation stale, no mutation. New confirmation may apply only against revised valid assumptions. |
| I13 | Commit a transfer, edit source, then switch receipt or target year, and return to previous state | Editing source alone keeps the applied snapshot. Switching target month/employment clears imported slot with announcement. Revisit does not resurrect stale candidate. |
| I14 | Check 2026 totals externally using an actual operating-month aggregation plus I01; additionally attempt a duplicate monthly entry | Gross sum increases 1274.65 once over the same ordinary monthly baseline. Payroll recomputation contributes one monthly result. Do not add a separate estimated line. Current projection contract remains ordinary only. |

## Form-adapter acceptance and durable evidence

Create dedicated unit suites for working-time/night, bonificación and transfer form adapters, as well as separate domain suites. Exercise raw form events/strings and assert normalized domain payload and error path without invoking the calculator. Use component/integration tests and Chromium for behavior needing a mounted UI.

| ID | Adapter or UI probe | Assertion |
|---|---|---|
| A01 | Day time invalid (24:00, bad seconds, reversed); valid touching records; duplicate/removed rows | Reject malformed records with active stable row paths. Recovery removes stale errors and old totals; errors follow row IDs after operations. |
| A02 | Daily ↔ preclassified ↔ daily, with a malformed field in inactive branch | Strip all inactive fields. When branch is active again rebuild confirmation from current visible facts. Malformed active value invalidates submit before calculation. |
| A03 | Blank vs explicit zero on daily rows, preclassified band fields, profit and signed loss | Empty fields unresolved, zero only upon explicit documented confirmation, signed loss accepted only for profit. Invalid money never becomes zero or unknown. |
| A04 | Canonical money / durations: localized accepted money per existing parser, surrounding whitespace, too many decimals, Infinity/NaN, long amounts, negative unsigned fields | Preserve cent strings and exact seconds (0.01h = 36s). Reject malformed or excessive values with linked field errors. Company amounts can exceed the individual technical ceiling within their separate stated limit. |
| A05 | Confirmed positive profit + aggregate → unknown/zero profits → positive, or ongoing/ended switches cap branches | Drop inactive aggregate/earnings. Prior confirmation cannot authorize re-entered branch; no stale positive gross or cap. |
| A06 | Gross known → corrupt a payment date or aggregate → correct → unsupported year | Clear affected results and actions immediately. Preserve the independently valid cap where allowed. No stale net or “so far” sum. Confirmed zero and N/D remain visually and programmatically distinct. |
| A07 | N04 preview → target month/current amount/employer edit → confirm twice → reset/remount or restore schema v1 draft | Articulate stale state, never merge automatically. No import metadata or source facts serialized, no cross-scenario contamination, and explicit saving still required. |
| A08 | Reorder invalid rows, enter old covered-to-uncovered values, restore unknown facts, keyboard-submit | Correct visible field receives focus and described error; no hidden control blocks submission; live result/error announcement follows actual state. |
| A09 | Browser native calendar, local midnight crosses holidays/rest, valid/invalid flows and transparent N/D under both themes | Exact outcomes and explainable labels; no data in URL/network/logs, no storage without explicit action, no runtime official service dependency. Capture both theme widths per TEST_PLAN. |

**Test-first requirement.** Build assertions before implementation in `tests/unit/labor-overtime.test.ts`, `labor-night.test.ts`, `labor-profit-sharing.test.ts`, a focused integration suite, and dedicated `*-form.test.ts` suites for the three financial adapters. Future Chromium cases exercise actual navigation, focus, stale display, local privacy, exact thresholds and visible N/D through normal routes. Save a replayable evidence package under the existing ignored `tmp/` checkpoint path with a README, baseline, test overlay or equivalent replay procedure, exact commands/exit codes, targeted RED assertions (separate environment errors), GREEN outcomes on the same suites, final gates, and SHA-256 manifest. Keep core repro instructions in the handoff record and arrange durable owner/AGY access before gate closure. See [TEST_PLAN](TEST_PLAN.md) and [Audit Standard v1.1](AUDIT_STANDARD.md). The tables specify future feature tests. This preparation ran the independent oracle below.

## Mandatory audit additions

| ID | Acceptance condition |
|---|---|
| M1 | Five of eight ordinary hours plus three after the schedule, and one ordinary minute plus five after it, both give `schedule-deviation`. The same partial days without excess remain supported. |
| M2 | Effective 74h / extra35 30h / extra100 0 / ordinary tail 6h; 69h / 29h / 0 / 1h with non-working Saturday; and 70h / 31h / 0 / 2h → `preclassified-inconsistent`. |
| M3 | Inline receipt preview preserves sector context, commission, incentive, expense and authorizations. Replacing 10000.00 with 1274.65 when union dues are 50000.00 fails before mutation. Malformed commission or unconfirmed incentive also fails. Edit and revert, reset, cancellation, reload, navigation and repeated apply invalidate previews. |
| M4 | One-day overlap with earned 0.03 produces a positive raw cap rounded to 0.00; positive verified profits with a reconciled zero cap produce rounded-zero gross/INFOTEP. Open employment on 2026-12-07 remains unknown; a supported earlier exit can return a cap. Confirmed zero/loss plus known payment date is invalid. |
| L1 | Wage 1000.00 and one extra second at 35% → calculated 0.00. INFOTEP from gross 0.99 / 1.00 → rounded 0.00 / 0.01. Midnight-ending short/mixed shift is assessed on its actual interval. Full December salary after a fixed raise supplies 38.b or 38.c. Individual rounding may leave aggregate residuals; UI explains the 51-week coverage. |

## Independent Decimal and civil-date oracle

Extract and run this block with Python 3 from the repository root:

```sh
awk '/^```python$/{capture=1; next} /^```$/{if(capture)exit} capture' docs/LABOR_L04_FIXTURES.md | python3
```

Precision 60, cent rounding `ROUND_HALF_UP`, exact seconds/hours and calendar-day offsets. Expected values are literal; each executed check prints expected, actual and difference (zero tolerance). Branch and form-state fixtures above are specifications for future tests, with no runtime claim.

```python
from datetime import date, datetime, timedelta
from decimal import Decimal as D, ROUND_HALF_UP, getcontext
from fractions import Fraction

getcontext().prec = 60
cent = D("0.01")
money_checks = 0
date_checks = 0


def q(value):
    return value.quantize(cent, rounding=ROUND_HALF_UP)


def check_money(case, actual, expected):
    global money_checks
    target = D(expected)
    diff = actual - target
    print(f"{case}: expected {target:.2f}, actual {actual:.2f}, diff {diff:.2f}")
    assert diff == 0, case
    money_checks += 1


def check_date(case, actual, expected):
    global date_checks
    print(f"{case}: expected {expected}, actual {actual}, match {actual == expected}")
    assert actual == expected, case
    date_checks += 1


normal = D("30000.00") / D("23.83") / 8
check_money("hourly.reference", q(normal), "157.36")
for case, seconds, multiplier, references in (
    ("H01", 3600, "1.35", ("157.36", "55.08", "212.44")),
    ("H02", 7200, "1.35", ("314.73", "110.15", "424.88")),
    ("H03", 36000, "1.35", ("1573.65", "550.77", "2124.42")),
    ("H04", 36, "1.35", ("1.57", "0.55", "2.12")),
    ("H05", 86400, "1.35", ("3776.75", "1321.87", "5098.62")),
    ("H06.tail", 1, "2", ("0.04", "0.05", "0.09")),
    ("H07.tail", 60, "2", ("2.62", "2.63", "5.25")),
    ("H08.tail", 3600, "2", ("157.36", "157.37", "314.73")),
    ("H09.tail", 7200, "2", ("314.73", "314.73", "629.46")),
    ("H10.35", 90000, "1.35", ("3934.12", "1376.94", "5311.06")),
    ("I01", 21600, "1.35", ("944.19", "330.46", "1274.65")),
):
    raw = normal * D(seconds) / 3600
    base = q(raw)
    gross = q(raw * D(multiplier))
    for field, actual, expected in zip(("base", "premium", "gross"),
                                       (base, gross - base, gross), references):
        check_money(f"{case}.{field}", actual, expected)

weekday_35 = q(normal * 24 * D("1.35"))
for case, seconds, expected in (
    ("H06.total", 1, "5098.71"),
    ("H07.total", 60, "5103.87"),
    ("H08.total", 3600, "5413.35"),
    ("H09.arithmetic", 7200, "5728.08"),
):
    check_money(case, weekday_35 + q(normal * 2 * D(seconds) / 3600), expected)

prior_extras = q(normal * 25 * D("1.35"))
check_money("H10.A", prior_extras, "5311.06")
check_money("H10.B.gross", prior_extras + q(normal * 2), "5625.79")
check_money("H10.B.additional", prior_extras + q(normal * 2) - q(normal), "5468.43")
night_base, night_premium = q(normal * 8), q(normal * 8 * D(".15"))
check_money("H11.base", night_base, "1258.92")
check_money("H11.premium", night_premium, "188.84")
check_money("H11.shift", night_base + night_premium, "1447.76")

for case, wages, periods, days, expected in (
    ("B01", "240000", 12, 45, "37767.52"),
    ("B02", "180000", 12, 45, "28325.64"),
    ("B03.below", "359000", 12, 45, "56493.92"),
    ("B03.at/above", "30000", 1, 45, "56651.28"),
    ("B04.at/above", "30000", 1, 60, "75535.04"),
    ("B05", "240000", 12, 60, "50356.69"),
    ("B07.before", "103000", 12, 45, "16208.56"),
    ("B08.38d", "360000", 12, 60, "75535.04"),
):
    check_money(case, q(D(wages) / periods * days / D("23.83")), expected)

cap = q(D("30000") * 45 / D("23.83"))
for case, profits, caps, expected, inf in (
    ("B15", "1000000", "250000", "22660.51", "113.30"),
    ("B16.at", "2500000", "250000", "56651.28", "283.26"),
    ("B16.above", "5000000", "250000", "56651.28", "283.26"),
    ("B17.rounded-zero", "0.04", "250000", "0.00", "0.00"),
    ("B17.sole", "1000", "56651.28", "100.00", "0.50"),
):
    unrounded = min(cap, (D(profits) / 10) * cap / D(caps))
    assert 0 < unrounded <= min(cap, D(profits) / 10)
    gross = q(unrounded)
    check_money(f"{case}.gross", gross, expected)
    check_money(f"{case}.infotep", q(gross / 200), inf)
check_money("B15.gross-less-infotep.arithmetic-only", D("22660.51") - D("113.30"), "22547.21")

wage, paid = D("50000"), D("1274.65")
gross, afp, sfs = wage + paid, q(wage * D(".0287")), q(wage * D(".0304"))
base = gross - afp - sfs
isr = q((base * 12 - D("416220.01")) * D(".15") / 12)
for field, actual, expected in (
    ("gross", gross, "51274.65"), ("afp", afp, "1435.00"), ("sfs", sfs, "1520.00"),
    ("isr-base", base, "48319.65"), ("isr", isr, "2045.20"),
    ("net", base - isr, "46274.45"), ("annual-gross", 12 * wage + paid, "601274.65"),
):
    check_money(f"I01.{field}", actual, expected)


def positive_fraction_to_cents(value):
    cents = value * 100
    return (2 * cents.numerator + cents.denominator) // (2 * cents.denominator)


# Alternative derivations with integer cent rounding.
rate = Fraction(30000 * 100, 2383 * 8)
assert positive_fraction_to_cents(rate * 25 * Fraction(135, 100)) == 531106
assert positive_fraction_to_cents(rate * 2) == 31473
assert positive_fraction_to_cents(Fraction(5665128, 100) * Fraction(2, 5)) == 2266051

close = date(2026, 12, 31)
check_date("B22.day90", close + timedelta(days=90), date(2027, 3, 31))
check_date("B22.day120", close + timedelta(days=120), date(2027, 4, 30))
check_date("B03.exact-year", close + timedelta(days=1), date(2027, 1, 1))
check_date("B04.exact-three", date(2024, 1, 1).replace(year=2027), close + timedelta(days=1))
check_date("B05.exact-three", date(2026, 8, 31) + timedelta(days=1), date(2026, 9, 1))
check_date("B09.one-day-overlap", (date(2026, 1, 1) - date(2026, 1, 1)).days + 1, 1)
start = datetime(2026, 2, 7, 12)
end = start + timedelta(days=7)
check_date("W08.week-end", end, datetime(2026, 2, 14, 12))
check_date("W07.Sunday-rest", start <= datetime(2026, 2, 8, 13) < start + timedelta(hours=36), True)
check_date("W09.noon-in-old-week", start <= end < end, False)
check_date("W09.noon-in-next-week", end <= datetime(2026, 2, 14, 12) < end + timedelta(days=7), True)
check_date("W09.Monday-rest-end", start + timedelta(hours=36), datetime(2026, 2, 9))
check_date("W09.one-second-before-end", (end - timedelta(seconds=1)).time().isoformat(), "11:59:59")
worked_before_saturday = timedelta(hours=4 * 13 + 12)
for case, saturday_minutes, total_seconds in (("H05.before", 239, 244740),
                                                ("H05.exact", 240, 244800),
                                                ("H07.after", 241, 244860),
                                                ("H08.hour69", 300, 248400)):
    duration = worked_before_saturday + timedelta(minutes=saturday_minutes)
    check_date(case, duration // timedelta(seconds=1), total_seconds)
print(f"PASS {money_checks} Decimal assertions, {date_checks} time/date assertions, 3 Fraction cross-checks")
```
