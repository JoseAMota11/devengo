# L03 independent fixtures and acceptance matrix

**2026-12-07 · Test-first specification.** Money is DOP. Values below are independently derived expectations for the [L03 contract](LABOR_L03_PREPARATION.md). The monetary oracle ran with Python Decimal and no application imports. Dates and branches were checked against the statutes and LAB-FECHA. These expectations predate the L03 implementation. Audit additions below specify the mandatory tie-breakers.

## Reproduce the monetary oracle

```python
from decimal import Decimal, ROUND_HALF_UP, localcontext

D = Decimal
with localcontext() as context:
    context.prec = 60

    def cents(value):
        return value.quantize(D(".01"), rounding=ROUND_HALF_UP)

    daily = D("30000") / D("23.83")
    days = (0, 6, 7, 8, 13, 14, 21, 23, 28, 34, 42, 48, 55, 84, 97, 105, 115, 161, 174, 519)
    pay = {count: cents(daily * count) for count in days}
    short = (pay[14], pay[13], cents(D("240000") / 12), D("0.00"), pay[8])
    mixed = (pay[28], pay[55], pay[14], cents(D("300000") / 12))
    assert sum(short) == D("64062.11")
    partial = (short[0] - 6000, D("0.00"), short[2] - 5000, D("0.00"), short[4] - 2500)
    assert sum(partial) == D("34196.18")
    assert sum(mixed) == D("147114.98")
    assert sum(mixed[:-1]) == D("122114.98")
    assert pay[8] - 5000 == D("5071.34")
    assert pay[28] + pay[55] + (pay[8] - 5000) + mixed[3] == D("134561.48")
    assert sum(short) - short[1] == D("47696.18")
    assert cents(D("244800") / 12) == D("20400.00")
    assert cents(D("224000") / 12) == D("18666.67")
    assert cents(D(".01") / 12) == cents(D(".01") * 6 / D("23.83")) == D("0.00")
    assert pay[7] + pay[6] == D("16365.92")
    assert cents(daily * 13) == D("16365.93")
    assert cents(D("100000000") * 519 / D("23.83")) == D("2177926982.79")
    print(pay)
```

Rates derive independently from the clear statutory tiers. For uncomplicated thresholds manually subtract one calendar day from the calendar anniversary. For missing anniversary dates derive the adjusted and overflow endpoints, subtract one day from both, and use the full closed exclusion window. For granted notice check the day difference and brackets on both endpoints. No JavaScript date math or Devengo output supplied the oracle.

## Shared synthetic inputs

Unless overridden, use D-06 ordinary-private-nonsectorized indefinite employer desahucio, completed on `endDate` with all applicable protections answered `no`, `otherProhibitionOrDispute=no`, valid continuity/actual completion/art. 77 attestations, no applicable advances or nonstandard terms, and empty confirmed vacation dates. Notice is omitted with `exerciseDate=endDate`, both fixed monthly bases are 30000.00, and all payment histories are `none-paid`. Use `asOf=2026-12-07`, `today=2026-12-07` except as specified. For a future test year explicitly inject a matching `today`; coverage still gates results. Unspecified L02 data is `unknown`; these cases exercise the named components and do not imply a complete aggregate.

- **SHORT** · 2026-01-01 → 2026-08-31, actual 30000.00 per full month January–August, no commissions, complete vacation history with no accrued periods or vacation days enjoyed. Gross / unpaid by key `[notice, severance, christmas, vacationAcquired, vacationProportional]` is `[17624.84, 16365.93, 20000.00, 0.00, 10071.34]`. The first-year scale awards eight days at exactly eight months. L02 supplies the two vacation states and regalía due date. Total pending is 64062.11.
- **MIX** · L01 MIX-01 corrected to identify the acquired period by its civil interval. 2024-02-01 → 2026-10-31, actual 30000.00 per full month January–October, no commissions, one wholly unused completed service period 2025-02-01 → 2026-01-31 and confirmed vacation history. Known balances by key are `[35249.69, 69240.45, 25000.00, 17624.84, N/D]`. Post-first-year proportion is unavailable, subtotal 147114.98. This L02 cash basis assumes habitual monthly pay is still 30000.00.

## Eligibility and scope

| ID | Challenge | Expected |
|---|---|---|
| E01 | SHORT. Change each art. 75 protection individually to yes and then to unknown, including art. 26 and the separate suspension and vacation answers. | Yes → global `desahucio-without-effect`; unknown → global `eligibility-unknown`. No amount, trace points to the applicable article. |
| E02 | All specific flags no, generic other prohibition/dispute yes or unknown. Test prohibited causal termination under Ley 135-11 art. 8 via generic answer, and separately an open cause/end-date dispute. | Yes → global `prohibition-or-dispute`; unknown → `eligibility-unknown`. No diagnoses or dispute text in form/state/output. |
| E03 | SHORT grant exercised on 2026-08-17 with vacation range 2026-08-17→2026-08-21, even if explicit vacation flag is no and vacation estimate omitted. Then use a 2026-07-15→2026-07-17 prior vacation, confirmed and complete. | At exercise: global prohibited. Past only: prior vacation neither bars a clean case nor decrements service. Test inclusive endpoints and a known range beginning during notice with the generic answer explicitly no (M1). |
| E04 | An affirmative protection and another unknown, then outside coverage and a positive protection, then outside coverage and reversed shared dates. | Confirmed prohibition wins within the guard. Coverage precedes guard. Shared invalid dates precede coverage. Global variants emit no amounts. |
| E05 | Cause `despido`, worker `desahucio`, `dimisión`, mutual agreement or retirement, even when given a full notice or paid amount. Fixed-term, `por obra`, public, domestic or special regime. | Global unsupported by cause/contract/regime. No acquired-rights amount inside L03. Standalone L02 coverage unaffected. |
| E06 | Continuity, actual termination or art. 77 written communication/timely participation is negative or unknown. | Global unsupported with fact-specific reason. The estimator makes no finding of nullity from these answers. |
| E07 | Hire 2003-05-01, exit 2026-01-31. `priorAnnualSettlements` yes or unknown, then explicitly no and no other advances. Repeat yes/unknown at 2005-01-01. | Yes/unknown → `law-187-07`. Clean 2003 case → 519 cesantía days, 653378.09. The exact cutoff remains guarded. |
| E08 | Hire 2006-01-01 with known annual advance or unknown settlement attribution. Pre-1992 start with otherwise clean input. | `complex-history` for first cases, `pre-1992-service` for second. No automatic credit, date truncation or days estimate. |
| E09 | Inverted order, nonleap 2026-02-29, future `asOf`, or a well-formed 2025/2027 exit and assessment, or a 2026 exit with a 2027 assessment. An early-2026 exit covered by a valid 2025 notice. | Dates invalid as applicable; well-formed outside 2026 → `coverage`. Earlier exercise can be in scope if all other guarded facts hold. |
| E10 | Two vacation ranges overlap, a range is reversed, or a range extends beyond the employment. | Shared input `invalid`. A malformed range cannot establish protected exercise or an all-clear. |

## Dates and notice

| ID | Start and effective inclusive end | Expected notice / cesantía |
|---|---|---|
| B01 | 2026-01-15 → Apr 13 / 14 / 15 | 0 / 0; 7 / 6; 7 / 6 days. At Apr 14, 8812.42 / 7553.50. |
| B02 | 2026-01-01 → Jun 29 / 30 / Jul 01 | 7 / 6; 7 / D-02; 14 / 13 days. |
| B03 | 2025-02-01 → 2026 Jan 30 / 31 / Feb 01 | 14 / 13; 14 / D-02; 28 / 21 days. |
| B04 | 2021-02-01 → 2026 Jan 30 / 31 / Feb 01 | 28 / 97; 28 / D-02; 28 / 115 days. No tiering of the first five years at 21 days after the boundary. |
| B05 | 2024-02-01 → 2026 Apr 29 / 30 / May 01 | 28 throughout. Cesantía 42, 42, 48 days. Exactly three months of remainder adds zero. |
| B06 | 2024-02-01 → 2026 Jul 30 / 31 / Aug 01 | 28 throughout. Cesantía 48, D-02, 55 days. No payable piece for the 42-day year portion when blocked. |
| B07 | 2025-11-30 → 2026 Feb 26 / 27 / 28 / Mar 01 / 02 | 0 / 0 before the window. Both unavailable for Feb 27 through Mar 01. 7 / 6 after. |
| B08 | 2024-02-29 → 2026 Feb 26 / 27 / 28 / Mar 01 | Notice 28 throughout. Cesantía 34, date edge, date edge, 42 days. |
| B09 | 2026-03-31 → Jun 28 / 29 / 30 / Jul 01 | 0 / 0, both date edge for Jun 29 and 30, then 7 / 6. |
| B10 | 2024-02-29 → 2026 Aug 27 / 28 / 29 | Notice 28 throughout. Cesantía 48, D-02, 55; the remainder threshold is anchored to original hire on the 29th. |
| B11 | 2024-05-01 → 2026 Apr 29 / 30 / May 01 | Notice 28 throughout. Cesantía 34, 42, 42 days. |
| B12 | B06 exact boundary with variable or unknown fixed-only basis. B07 within window with variable or unknown basis. | First cesantía unavailable for base; second date edge takes precedence. Zero below three months can resolve without a base. |

| ID | Challenge | Expected |
|---|---|---|
| P01 | 2026-01-15→2026-04-13, omitted notice, base unknown; repeat unknown notice with both endpoints in below-three-month band. | Notice and cesantía zero, reason `below-three-months`. Below-threshold zero carries rule evidence. |
| P02 | 2024-02-01→2026-04-30, omitted notice. Then verified 28 days granted, exercise 2026-04-02, obligations continued and no special arrangement. | Omitted 28 compensable days, 35249.69. Given: statutory 28, verified 28, compensable 0, `notice-satisfied` even if pay base unknown. |
| P03 | Same job, 29 granted with exercise Apr 01. 27 with exercise Apr 03. Ten with exercise Apr 20. | 29 sufficient, reasoned zero. 27 and ten unavailable, `insufficient-notice-unverified`, even with full or partial payment claim. |
| P04 | Integer zero, negative, fraction or count greater than elapsed days in `given`; exercise after exit, or `omitted` with an earlier exercise date. | Invalid at component or shared date level. No coerced, clamped or implied notice count. |
| P05 | Unknown notice under positive statutory bracket, or confirmed grant with unknown continuation / unpaid contractual obligations / waiver. | `notice-unknown` or `notice-terms-unverified`. Preserve the separately calculated cesantía. |
| P06 | Hire 2025-02-01, exercise 2026-01-25, end 2026-02-05, verified 11 days. | Preaviso unavailable `notice-threshold-crossing` (14 vs 28); cesantía 21 days. |
| P07 | 2025-11-30 hire, exercise 2026-02-28, end 2026-03-20, given notice. | Notice date edge at exercise comparator. Cesantía 6 days. |
| P08 | Omitted with partial *cash* payment of 6000.00 against notice indemnity of 17624.84; separately try to identify ordinary wages during a sufficient grant as that credit. | First balance 11624.84. Ordinary wages do not offset indemnity. A claim of payment against a supported zero is invalid. |
| P09 | Fixed monthly salary changed within the art. 85 lookback, unverified salary or input consisting solely of a final partial paycheck. | Nonzero omitted notice and cesantía unavailable. No reuse of the vacation basis as the termination basis. |

## Payment, integration and stale-state counterexamples

| ID | Challenge | Expected |
|---|---|---|
| H01 | SHORT. Notice partially paid 6000.00 (two uniquely attributed receipts), cesantía fully paid with evidenced unknown gross receipt amount, regalía partially paid 5000.00, proportional vacation partially paid 2500.00. | Balances 11624.84, 0.00 already paid, 15000.00, 0.00 legal, 7571.34. Total 34196.18; no inferred amount received for cesantía. |
| H02 | SHORT cesantía full with sum 16365.93, partial with the same, or full at 16365.92. Test cent below the gross on the partial branch. | Exact full → already paid, paid 16365.93. Equal partial and underpaid full → invalid. Partial 16365.92 → 0.01 due. |
| H03 | Partial with missing amount, zero, three decimal places, negative or known amount above entitlement. Missing history vs explicit none vs unknown. | Reject invalid entries. State-aware UI uses explicit unknown, not none. Unknown payment history preserves a verified positive gross and withholds the pending total. |
| H04 | One credit ID repeats within or across components, is unknown, or exists unused. Split a documented receipt into two independently itemized lines with opposite component targets. | Invalid shared references suppress all amounts. Explicitly itemized distinct lines accepted. Wrong employment/key is global invalid. A wrong entitlement interval is component invalid even if the amount coincides. |
| H05 | Combined payment with only a total, or net-only vacation receipt with ambiguous withholding. | History unknown for affected keys, eligible gross still available. No estimated split or net-to-gross conversion. |
| H06 | Cash claim against a legal zero or rounded zero, and full attestation for D-02, missing regalía earnings or unsupported first-year history. | Zero plus known payment claim is invalid. Blocked/unavailable entitlement remains so. No complete aggregate via paid flags. |
| H07 | Paid after asOf, prior-year regalía, pre-exit indemnity, and lawful itemized 2026 early regalía credit before exit. | After-asOf is invalid. Out-of-window attribution gives no calculable balance. A valid 2026 regalía received early offsets only regalía. |
| H08 | Enter `partially-paid` → `unknown` → `none-paid` → partial. Change an amount or classification and undo it. | Hidden line no longer contributes. Partial with no re-confirmed credits cannot resurrect prior paid amount. Distinct duplicate-looking amounts are allowed when confirmed itemized lines independently exist. |
| H09 | End or asOf A→B→A; notice omitted→given→omitted; unprotected→protected/unknown→unprotected; L02 vacation period A→B→A. | Old confirmations and dependent amounts disappear, including accessible status. A prior result never returns without current confirmation. Keep only L02 rows with proven unchanged scope. |
| H10 | Valid date→incomplete→valid and valid intermediate calendar with zero rows; reset, reload, or reopen saved payroll/offer schema v1. | During invalid edit no totals. On recovery only still-valid raw drafts can be reused. Empty valid schedule purges rows. No persisted L03 answers, amounts, or credits, and no request, POST, URL or storage exposure. |
| I01 | SHORT using actual January–August and no acquired period. | Complete, 64062.11, using L02 first-year proportion once. No forecast, paycheck or net aggregation. |
| I02 | SHORT with 2026-08-14 exit and 14000.00 verified actual Aug 1–14. Try full August, August shifted one day, duplicate July, January missing, forecast, or partial August accidentally omitted on refill. | Valid regalía 18666.67. Bad rows fail with L02 reason or explicit forecast exclusion. Unknown or missing earnings never give zero. |
| I03 | All applicable actual earnings rows explicitly confirmed at zero versus a blank row or zero without confirmation. Also try total earnings 0.01 with required coverage. | `confirmed-no-ordinary-earnings` only in first case. Tiny positive raw amount gives `rounded-to-cent-zero`. |
| I04 | SHORT with 600.00 ordinary commissions per month confirmed, despite fixed-only art. 85 attestation. Same data with unknown classification. | Valid regalía 20400.00 and D-01 warning; contradictory fixed-only base invalid for positive indemnities. Unknown classification prevents relying on the extra earnings. |
| I05 | MIX; acquired period six days already enjoyed, verified eight left before settlement; 5000.00 paid towards same period in cash. Enter 5000.00 again under proportional or exclude the acquired period because it was settled. | Acquired cash balance 5071.34 and subtotal 134561.48. Reused line invalid; paid cash against a confirmed empty acquired inventory invalid. Ordinary pay for six enjoyed days never credits the eight-day amount. |
| I06 | Fifth-year vacation period from VAC-09, with a legal cesantía band independent of that vacation decision. Also replay VAC hybrid leap-date period and inventory with two payable periods. | Acquired blocked D-02 / proportional unavailable, invalid L02 pair, or unavailable pair respectively. Keep unrelated resolved amounts. No approved L02 policy changes. |
| I07 | MIX with verified regalía paid fully by asOf. | Subtotal 122114.98; `already-paid` distinct from zero. No double deduction from L02 payable or annual amount. |
| I08 | Exact one-year exit with acquired inventory empty and otherwise complete L02 facts. | Acquired zero if affirmed, first-year proportion unavailable as in L02, cesantía blocked D-02. Scope label lists both unresolved lines. |
| I09 | Provide an externally calculated L02 result, forecast, independently editable assessment/employment dates or a final partial paycheck in place of the L02 habitual amount. | Unexpected fields or explicit forecast exclusion. Shared dates feed the engines directly. |
| I10 | 2025-11-01 → 2026-12-31, `asOf=today=2026-12-31`, twelve actual 30000.00 regalía rows, no payments. | The actual annual and accrued L02 values coincide. L03 contributes only one 30000.00 regalía line. |

## Aggregate states and non-monetary checks

| ID | Challenge | Expected |
|---|---|---|
| T01 | SHORT with cesantía payment history unknown. | Gross 16365.93 for the key, balance N/D. Partial 47696.18, one unresolved key. Verified gross remains visible by line. The pending total remains absent. |
| T02 | Eligible under three months; notice and cesantía known zero, L02 both missing. Compare eligible 2024-02-01→2026-10-31 with notice and base unknown and both L02 inputs missing. | First is partial 0.00 with unresolved key list. Second has all amounts unavailable and no numeric aggregate. |
| T03 | Complete short case with every positive gross supported and paid in full, applicable legal zeros unchanged. | Complete 0.00, legal reasons on zero entitlements, payment reasons on settled rights. |
| T04 | 2026-01-15→2026-04-14 with ordinary fixed basis, omitted notice and unpaid indemnities. Try technical monthly cap 100000000.00 separately with stress-case 519 cesantía days. | Two displayed indemnities sum to 16365.92, while a single rounding of 13 combined days would give 16365.93. Cap stress amount 2177926982.79. No output cap or premature daily rounding. |
| T05 | Start a new job right after a clean employer desahucio. Enter ordinary wages, notice-period salary, final payroll, prior-year regalía, penalty or L04 benefit as extra amounts. | New job does not change cesantía. Excluded items never contribute. Labels retain boundaries and applicable statutory tax classification, with no net or entire-liquidation claim. |
| T06 | Exercise browser state transitions with keyboard, accessible status, both themes, reduced motion, mobile and desktop, zoom 200%, and manual screen reader; verify fiscal/routing/storage and L02 regression suites. | A pending or blocked result and its reason replace stale amounts in the rendered result and announcements. Privacy and existing approvals stay intact. L06/G04 require their own verification. |

## Counterexample walkthroughs

- **E03.** Shared vacation dates include the exercise date. Even with the vacation answer set to no and the compensation estimate hidden, the range triggers the global art. 75 guard before any amount is calculated. Move the same range to July and the guard clears after reconfirmation.
- **B06/H06.** Exact six-month remainder leaves the entire cesantía blocked. Adding a full coverage attestation supplies payment information only. The component stays blocked and the aggregate cannot become complete.
- **I05.** Fourteen legal days less six enjoyed leaves eight days. The L02 amount is 10071.34. A single identified 5000.00 cash credit makes the balance 5071.34. Reusing its ID for proportional vacation stops evaluation. Deleting the period and retaining the cash claim creates a component contradiction.
- **T01/H09.** Unknown cesantía payment history preserves 16365.93 gross and removes its pending balance. Only 47696.18 remains in the named subtotal. Restoring the previous end date does not restore the payment confirmation, because the employment snapshot changed along the way.

Local synthetic IDs protect against references reused within the calculator. Receipt authenticity and deliberate duplicate entry under new IDs remain outside a local estimate.

## Mandatory audit regressions

| ID | Input | Expected |
|---|---|---|
| M1 | 2024-02-01 hire, exercise 2026-08-01, end Aug 29; known vacation Aug 10–24, and then Aug 29 only; all declaration flags no. Compare ranges touching exercise and strictly before exercise. | In-notice range gives global `prohibition-or-dispute`. At exercise gives `desahucio-without-effect`. Prior dates alone do not block. |
| M2.1 | SHORT regalía with declaration of unclassified variable pay, or an unconfirmed positive commission in an applicable actual row. Repeat with commission outside the applicable period or in a forecast. | Applicable positive evidence invalidates potentially positive indemnities with `termination-base-contradiction`. Unrelated date/forecast defects remain isolated to regalía. |
| M2.2 | Vacation salary attests variable remuneration at exit while the termination lookback attests fixed-only. Then use a fixed vacation reference and an unverified or variable termination lookback. | First conflicts; second has unavailable indemnities and can still value vacation. |
| M2.3 | Valid ordinary actual earnings 30000.01 versus fixed 30000.00; repeat with lower actual earnings, a partial month, and out-of-window rows. | Above fixed rate in the valid shared interval is invalid for dependent indemnities. Lower actual earnings and unrelated rows do not create the contradiction. |
| M2.4 | Zero regalía, including 0.01 raw annual earnings rounded to cents, with a matching full attestation or partial receipt credited. | `payment-against-zero`; no L02 paid mapping. Standalone L02 behavior is preserved. |
| M2.5 | 0.00 or negative fixed termination salary. | Global schema invalid, no silent amount. |
| M3a | Empty credit arrays on D-02 or unavailable; duplicate or missing ID, orphan, foreign employment/key, wrong period, credit on indeterminate acquired period. | G1/G2 reject malformed ownership globally. Wrong known period is component invalid. An otherwise valid credit with unknown acquired period stays unavailable. |
| M3b.1 | Pre-exit indemnity receipt exceeds gross, equals/exceeds a verified zero, or is otherwise reconciled. | Overpayment/zero contradiction invalid before timing; a reconciled positive gross has `receipt-outside-scope`. |
| M3b.2 | After-cutoff credit for blocked or unavailable component. | Component invalid with `credit-after-assessment`. |
| M3b.3 | Ten days granted with obligations not fulfilled. | `notice-terms-unverified` precedes insufficient notice. |
| M3b.4 | Applicable contradictory variable evidence at D-02 or a date edge. | `termination-base-contradiction` precedes both for potentially positive indemnities. |
| M3b.5 | P07 with unknown notice. | `date-convention-edge` even though the end bracket is clean. |
| M3c | `not-applicable` on/before cutoff or any tri-state after cutoff. | `annual-settlement-applicability`, global invalid. |
| L1 | Unknown habitual remuneration and L02 proportional date edge. First day of new bracket at exercise (2025-02-01 hire, exercise 2026-02-01, end 2026-03-01). | Both vacation lines unavailable in each vacation case. No dummy salary. Notice crossing disclosed. All incomplete kinds use `unresolvedKeys`. |

## Executable evidence

The final Vitest suite passed 55 L03 domain tests and the 7 L03 Chromium flows passed against the production build. Several tests execute multiple neighboring dates or input permutations.

| Fixture families | Executable location |
|---|---|
| E01–E10, B01–B12, P01–P09 | Unit tests named by fixture; E03/M1 also exercises the actual calculator. |
| H01–H07, I01–I10, T01–T05 | Domain states and independent monetary values in unit tests. Chromium checks the output labels, totals, unknown payment and a protected case. |
| H08–H10, T06 | Chromium exercises changing payment, eligibility, notice, exit, cutoff and vacation inputs, rebooting the draft and rerunning the route without retaining sensitive values. Both themes and four widths include an axe scan and keyboard focus. |
| M1, M2.1–5, M3a/b/c, L1 | Named audit regressions in the unit suite, including individual notice references, mixed receipt conflicts and overlapping remuneration evidence; L1 and M1 also appear in the notice helper and browser flow. |

[Unit suite](../tests/unit/labor-termination.test.ts) · [Chromium suite](../tests/e2e/labor-l03.spec.ts) · [Results and limitations](../PROGRESS.md#stage-04--l03-implementation).

## L03 R1 regression cases

| Finding | Expected behavior |
|---|---|
| L03-IMPL-M1 | In SHORT, habitual rates above and below the invariable RD$30,000.00 rate invalidate potentially positive indemnities. Equivalent input formats recover the approved RD$64,062.11 total. Unknown habitual pay and a non-fixed lookback retain their separate availability. Verified statutory preaviso and cesantía zeros survive. |
| L03-IMPL-M2 | With unknown earnings and declared unclassified variable pay, regalía is unavailable and the fixed lookback is contradicted. Switching to and from a known schedule keeps the variable-pay answer independent and discards inactive earnings rows. |
| L03-IMPL-M3 | Blank partial payment, negative, zero, malformed and unverified entries show inline errors and suppress stale totals. One verified, amountless full-payment attestation is valid. A blank habitual rate is unknown; a malformed rate requires correction. An eligibility change discards active receipt drafts. |
| L03-IMPL-M4 | An after-cutoff receipt error identifies its date even with earlier credits on another component. Sum errors identify contributing amount inputs. Removing or reordering receipts keeps error identity, and correction clears the inline state. Invalid remaining vacation days reopen a collapsed section with an accessible error on the days control. Omitted earnings rows do not redirect the error for a later interval. |
| L03-IMPL-L1 | Ordinary pay and commissions that contradict a row's zero confirmation are treated consistently as unreliable pay evidence. Only applicable incomplete commission intervals affect regalía and the fixed-base check. Dedicated adapter tests exercise contract mapping separately from the browser and domain engine. |

[Adapter tests](../tests/unit/labor-termination-form.test.ts) · [R1 gate results and RED/GREEN evidence](../PROGRESS.md#stage-04--l03-r1-remediation).
