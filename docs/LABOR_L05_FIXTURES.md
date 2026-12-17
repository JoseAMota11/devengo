# L05 acceptance fixtures

All amounts are DOP. The scenarios are synthetic and apply to the contracts adopted on 2026-12-17. Compare every calculated amount to **RD$0.00 tolerance**, plus exact statuses, component bases and flags. The executable oracle below evaluates arithmetic independently of Devengo. The state matrices are proposed specifications for future domain, form and browser tests. [Preparation contracts and sources](LABOR_L05_PREPARATION.md)

## Employer costs

Base fixture **E**: full February 2026, one covered private for-profit employer and worker, positive fixed ordinary wage RD$50,000.00, no variable payroll, N04 standard context, verified total SRL 1.10% for the month, provision unrequested. Compare before-cap base, selected cap and rate, then the displays below. CAP rows must show the exact capped base even where a one-cent change is too small to change the assessment.

| ID | Month, gross, SRL | AFP / SFS / SRL / INFOTEP | Contributions / employer cost |
|---|---|---|---|
| E01 (EMP-01) | February, 50,000.00, 1.10% | 3,550.00 / 3,545.00 / 550.00 / 500.00 | 8,145.00 / 58,145.00 |
| E02 (EMP-02) | February, 500,000.00, 1.10% | 32,976.66 / 16,465.11 / 1,021.81 / 5,000.00 | 55,463.58 / 555,463.58 |
| E03 (EMP-03) | January, 120,000.00, 1.10% | 8,520.00 / 8,508.00 / 953.69 / 1,200.00 | 19,181.69 / 139,181.69 |
| E04 (EMP-04) | February, 120,000.00, 1.30% | 8,520.00 / 8,508.00 / 1,207.60 / 1,200.00 | 19,435.60 / 139,435.60 |
| E05a–c (EMP-05) | February, 92,891.99 / 92,892.00 / 92,892.01, 1.10% | 6,595.33 / 6,586.04 / 1,021.81 / 928.92 in all three | 15,132.10 / 108,024.09, 108,024.10, 108,024.11 |
| E06 (EMP-06) | January, 500,000.00, 1.20% | 30,778.22 / 15,367.43 / 1,040.39 / 5,000.00 | 52,186.04 / 552,186.04 |
| E07a–c | January, 86,699.19 / 86,699.20 / 86,699.21, 1.10% | 6,155.64 / 6,146.97 / 953.69 / 866.99 in all three | 14,123.29 / 100,822.48, 100,822.49, 100,822.50 |
| E08a–c | February, 232,229.99 / 232,230.00 / 232,230.01, 1.10% | 16,488.33 / 16,465.11 / 1,021.81 / 2,322.30 in all three | 36,297.55 / 268,527.54, 268,527.55, 268,527.56 |
| E09a–c | February, 464,459.99 / 464,460.00 / 464,460.01, 1.10% | 32,976.66 / 16,465.11 / 1,021.81 / 4,644.60 in all three | 55,108.18 / 519,568.17, 519,568.18, 519,568.19 |
| E10 | May, June, July, 50,000.00, 1.20% separately confirmed | 3,550.00 / 3,545.00 / 600.00 / 500.00 | 8,195.00 / 58,195.00 in all three. May `transition-may-2026`, June and July `decree-287-26` with operational SUIR billing still unverified from May through December. April with its own confirmed 1.20% gives the same amounts with `decree-548-03`. |
| E11 | February, 50,000.00, 1.00% and 1.60% | 3,550.00 / 3,545.00 / 500.00 and 800.00 / 500.00 | 8,095.00 / 58,095.00 and 8,395.00 / 58,395.00 |
| E12 | February, 30,000.35, 1.1105% | 2,130.02 / 2,127.02 / 333.15 / 300.00 | 4,890.19 / 34,890.54. Rounding once after adding exact contributions would yield 4,890.21 and violates the proposed convention. |
| E13 | February, 100,000,000.00, 1.60% | 32,976.66 / 16,465.11 / 1,486.27 / 1,000,000.00 | 1,050,928.04 / 101,050,928.04. Technical boundary with standard context. Derived totals may exceed the input ceiling. |

| ID | Adversarial change from E | Expected |
|---|---|---|
| V01 (EMP-07) | SRL blank, valid rate with confirmation missing, another month/employer or known intra-month rate change lacking a single documented invoice rate | SRL, employer contributions and base employer cost N/D. Employee gross/net and employer AFP 3,550.00, SFS 3,545.00 and INFOTEP 500.00 remain visible. No default, previous rate or inferred split. |
| V02 (EMP-07B) | Expressly confirmed 0.00%, 0.50%, 0.9999% or 1.6001%. Also try 1.60001%, a raw fraction typed in the percent UI, bad separators, exponentials, wrong unit or nonfinite | Range or syntax invalid on the active rate. `1.10` and `1.1000` normalize identically to a fraction numerically equal to `.011`. A raw `0.011` in the percent field is below range. Domain/API test may use a canonical fraction equal to `0.011`. |
| V03 | April → May → June → July → February with the same visible rate and no new attestations | The old confirmation cannot revive. While unavailable, show the appropriate documentary regime label and no SRL amount. Reject multiple active rates or conflicting facts. |
| V04 (EMP-08) | `2027-01`, `2025-12`, `2026-13` or full timestamp instead of month. Repeat valid outside-year input with malformed active rate. | Well-formed outside-year gives `unsupported(coverage)`. Invalid syntax or an invalid active rate gives a field issue before coverage. No UTC-dependent conversion. |
| V05 (EMP-10) | Non-profit, public/special or informal regime, multi-employer or partial-month case, unknown regime and unclassified/known variable pay | Known exclusions are scoped `unsupported`; missing eligibility is unavailable. Do not represent non-profit as a zero-rated INFOTEP result. |
| V06 | Blank, negative, zero, overflowed, malformed or excessive-scale salary. Sector minimum above wage, confirmed via N04. No sector minimum in standard context. | No compliant cost from invalid salary or minimum. Existing N04 context validation and warning apply. A salary above the SRL cap continues to drive uncapped INFOTEP within the bounded case. |
| V07 | Submit worker withholdings, unknown category, vacation provision, worker INFOTEP, free-form benefits, bonus or annual entitlement override as input | Strict boundary rejects extra active fields. Base employer cost is gross plus employer contributions. If paid annual or contingent amounts exist, they are excluded from the fixed-month view and never double counted. |

## Regalía and calendar integration

| ID | Case | Expected |
|---|---|---|
| P01 (EMP-09/11) | E with eligible L02 confirmation for the full uniform year and provision requested | L02 entitlement 50,000.00. January 4,166.67, February 4,166.66, March and December 4,166.67. All 12 allocations sum to exactly 50,000.00. Base February employer cost stays 58,145.00. |
| P02 | Apply the same method to 50,000.01, then to 200,000.00 with the approved ordinary L02 scope | Sum equals each L02 entitlement, including cents. Apply existing art. 219 textual-tension warnings, including for 200,000.00. Introduce no additional threshold or lower cap. |
| P03 | Partial/invalid/unknown L02 result, no full-year confirmation, variable/commission regime or rolling period | Requested provision N/D using underlying eligibility reason. No independent provision by dividing the visible salary. When option is off, hide the optional result and strip stale confirmation. |
| P04 | Valid provision and no SRL, then switch employer/ordinary salary and restore the old visible input | Valid provision can coexist with unavailable employer total. Identity and scope edits require reconfirmation. Disallow independent provision and December cash additions within the same employer forecast amount. |
| I01 (L04 I01/I14) | As-of 2026-12-31 or later. 12 verified full months at RD$50,000.00, same employer, Feb paid overtime 1,274.65 received Feb 27, all 11 other months expressly verified with none | February 51,274.65 gross, 2,045.20 ISR and 46,274.45 net. Actual-month aggregate 601,274.65 gross, 22,439.20 estimated ISR and 543,375.45 net. Ordinary forecast remains 600,000.00 gross, 22,248.00 ISR and 542,292.00 net. Eligible L02 regalía remains 50,000.00 and ordinary annual net with regalía remains 592,292.00. |
| I02 | Only January verified none and February verified paid as above. Then February only, then no confirmed month. | Two-month subtotal 101,274.65 gross, 3,899.20 ISR, 91,465.45 net. February alone equals its one-month row. No verified month produces no numerical subtotal. Missing months never become zero and the forecast never fills the actual ledger. |
| I03 | Receipt paid on March 3 for February work; a 2026 December shift whose actual receipt is paid the following January | The March receipt goes only into March. January 2027 is out of coverage and cannot populate December. Receipt-date mismatch with a row is invalid. A row on the day before month-end is invalid (`month-not-closed`); the last civil day itself qualifies. |
| I04 | Duplicate February row, same or different amount. Cross-employer line, excessive gross, future receipt, pay already embedded or override of the scenario wage | Reject duplicates or contradictory identity/date/amounts before summation. No overwrite or double application. Covered but unverified evidence leaves the month missing, with an explicit reason. |
| I05 | Offer A has I01, B has the same wage but verified zero overtime for all months. Edit only A, including A → B → A employer identity | A actual net 543,375.45, B 542,292.00. Only A loses affected evidence on an A edit. Existing offer delta, recurring declared net benefits, possible bonus, expenses and hourly metrics use their existing inputs. No automatic addition of a declared net benefit to an actual payroll result. |
| I06 | Attempt to enter a weekly estimate, nocturnal premium, unpaid overtime, special/rest pay, contribution-only adjustment, commission, performance incentive, bonificación, termination amount or union deduction in the first supplement | Unsupported or unexpected category under the proposed scope, without entering the actual-month net. Preserve existing N04 direct, S01, L02, L03 and L04 behavior. |
| I07 | Navigate from L04 or salary to projection or offers, change to rolling or a 2027 date, clear, reload, return by navigation or restore an existing scenario | No injected receipts or revived confirmations. Supplement is unavailable outside calendar 2026. Restore approved numeric inputs only, with omission notice. No 2027 fiscal activation. |

## Adapter and browser acceptance

| ID | Required probe |
|---|---|
| F01 | Unit-test percentage versus canonical fraction, exact decimal conversion, cent strings, locale ambiguity and representable limits. Blank remains unknown. An invalid rate stays invalid. Do not pass through binary-number coercion. |
| F02 | Unit-test fixed and outside-scope inputs, stale inactive fields, explicit none vs missing month, trimmed duplicates, invalid dates, active issue order and no cross-offer confirmation reuse. |
| F03 | Chromium production test of invalid/valid/missing/changed rate, clear review amounts and labeled focus/error messages. Activate the provision and the actual-calendar supplement by keyboard. Check distinct live announcements for a subtotal, a complete result and N/D. |
| F04 | Chromium across 320, 375, 768, 1440 px and both actual themes, with reduced motion. Confirm no horizontal overflow, readable large amounts, no serious/critical axe issues, correct keyboard focus, empty/error states and no relevant console errors. Exercise request/URL/storage probes with synthetic inputs. Test explicit save/restore and omission messaging against schema v1. |
| F05 | Execute lint, typecheck, full unit/integration, domain coverage ≥95% per metric, dedicated adapter suites, build and full Chromium regression. Preserve historical approvals and test assertions. Archive test-first RED/GREEN with exact commands and replayable artifacts. Independent audits retain their own evidence. Native screen-reader speech, native 200% zoom, Firefox/WebKit and official parity remain separately tracked under L06/G04. |

## Adopted audit boundary fixtures

| ID | Input | Expected |
|---|---|---|
| ADV-L05-SUBCENT / INFOTEP-HALFCENT | February wage RD$0.01 with 1.00% SRL. Also RD$0.49 and RD$0.50 wages. | Four positive contributions rounded to zero at RD$0.01, cost RD$0.01. Employer INFOTEP is RD$0.00 flagged at RD$0.49 and RD$0.01 at RD$0.50. Synthetic arithmetic under standard context. |
| ADV-L05-JAN-CAPS | January cap ± RD$0.01, SFS RD$216,748.00 and AFP RD$433,496.00 | Cap-neighbor bases exact; SFS RD$15,367.43 and AFP RD$30,778.22 in all three respective cases. |
| ADV-L05-HIGH-SALARY-CAP-TRANSITION | Salary RD$250,000.00. January OT RD$10,000.00, February confirmed none | January AFP/SFS/ISR/net: 7,175.00 / 6,589.14 / 50,141.90 / 196,093.96. February: 7,175.00 / 7,059.79 / 47,524.24 / 188,240.97. |
| ADV-L05-PROV-TINY | Eligible L02 entitlement RD$0.01 | June allocation RD$0.01, eleven zeros, annual residual zero. |
| M3 | Restore saved v1; change shared scope; edit only A’s wage; introduce an invalid A row | Restore and shared edit clear affected ledgers with accessible notice. A-only edit clears A; invalid A suppresses only its ledger. B, ordinary forecasts, L02 regalía and S01 deltas remain independent. |
| L1(b) | Covered vs non-profit/exempt employer | Visible 1% INFOTEP scope and explicit unsupported non-profit/exempt estimation. |

## Independent arithmetic oracle

Copy only the Python block to a scratch file. Uses source rates and ceilings transcribed above, the published and already approved N04 second ISR bracket for the RD$50,000 examples (see N01 fixtures and N04/L04), and the proposed cumulative allocation. It asserts expected results against exact Decimal arithmetic plus integer-rational cross-checks. State assertions above require a future implementation or independent contract review.

```python
from decimal import Decimal as D, ROUND_HALF_UP, getcontext
from fractions import Fraction

getcontext().prec = 60
cent = D("0.01")
checks = {"employer-and-bases": 0, "provision": 0, "N04-and-annual": 0, "fraction": 0}

def check(group, label, actual, expected):
    assert actual == expected, (label, actual, expected)
    print(label, "expected", expected, "actual", actual)
    checks[group] += 1

def q(value):
    return value.quantize(cent, rounding=ROUND_HALF_UP)

def employer(month, gross, sr):
    m = D(gross)
    minimum = D("21674.80") if month == 1 else D("23223.00")
    bases = tuple(min(m, minimum * multiple) for multiple in (20, 10, 4)) + (m,)
    rates = (D("0.071"), D("0.0709"), D(sr), D("0.01"))
    lines = tuple(q(base * rate) for base, rate in zip(bases, rates))
    return (*lines, sum(lines), m + sum(lines)), bases

rows = [
    ("E01", 2, "50000", ".011", "3550.00 3545.00 550.00 500.00 8145.00 58145.00"),
    ("E02", 2, "500000", ".011", "32976.66 16465.11 1021.81 5000.00 55463.58 555463.58"),
    ("E03", 1, "120000", ".011", "8520.00 8508.00 953.69 1200.00 19181.69 139181.69"),
    ("E04", 2, "120000", ".013", "8520.00 8508.00 1207.60 1200.00 19435.60 139435.60"),
    ("E05a", 2, "92891.99", ".011", "6595.33 6586.04 1021.81 928.92 15132.10 108024.09"),
    ("E05b", 2, "92892.00", ".011", "6595.33 6586.04 1021.81 928.92 15132.10 108024.10"),
    ("E05c", 2, "92892.01", ".011", "6595.33 6586.04 1021.81 928.92 15132.10 108024.11"),
    ("E06", 1, "500000", ".012", "30778.22 15367.43 1040.39 5000.00 52186.04 552186.04"),
    ("E07a", 1, "86699.19", ".011", "6155.64 6146.97 953.69 866.99 14123.29 100822.48"),
    ("E07b", 1, "86699.20", ".011", "6155.64 6146.97 953.69 866.99 14123.29 100822.49"),
    ("E07c", 1, "86699.21", ".011", "6155.64 6146.97 953.69 866.99 14123.29 100822.50"),
    ("E08a", 2, "232229.99", ".011", "16488.33 16465.11 1021.81 2322.30 36297.55 268527.54"),
    ("E08b", 2, "232230.00", ".011", "16488.33 16465.11 1021.81 2322.30 36297.55 268527.55"),
    ("E08c", 2, "232230.01", ".011", "16488.33 16465.11 1021.81 2322.30 36297.55 268527.56"),
    ("E09a", 2, "464459.99", ".011", "32976.66 16465.11 1021.81 4644.60 55108.18 519568.17"),
    ("E09b", 2, "464460.00", ".011", "32976.66 16465.11 1021.81 4644.60 55108.18 519568.18"),
    ("E09c", 2, "464460.01", ".011", "32976.66 16465.11 1021.81 4644.60 55108.18 519568.19"),
    ("E11-low", 2, "50000", ".01", "3550.00 3545.00 500.00 500.00 8095.00 58095.00"),
    ("E11-high", 2, "50000", ".016", "3550.00 3545.00 800.00 500.00 8395.00 58395.00"),
    ("E12", 2, "30000.35", ".011105", "2130.02 2127.02 333.15 300.00 4890.19 34890.54"),
    ("E13", 2, "100000000", ".016", "32976.66 16465.11 1486.27 1000000.00 1050928.04 101050928.04"),
]
for month in (4, 5, 6, 7):
    rows.append((f"E10-{month:02}", month, "50000", ".012",
                 "3550.00 3545.00 600.00 500.00 8195.00 58195.00"))
for label, month, gross, sr, expected in rows:
    amounts, _ = employer(month, gross, sr)
    check("employer-and-bases", label, amounts, tuple(map(D, expected.split())))
for group, (month, base_index, cap) in {
    "E05": (2, 2, "92892.00"), "E07": (1, 2, "86699.20"),
    "E08": (2, 1, "232230.00"), "E09": (2, 0, "464460.00"),
}.items():
    cap = D(cap)
    for suffix, change, expected in (("a", -cent, cap - cent), ("b", D(0), cap), ("c", cent, cap)):
        _, bases = employer(month, str(cap + change), ".011")
        check("employer-and-bases", group + suffix + ".base", bases[base_index], expected)
check("employer-and-bases", "E06.base-ceilings", employer(1, "500000", ".012")[1],
      tuple(map(D, "433496 216748 86699.20 500000".split())))
check("employer-and-bases", "E02.base-ceilings", employer(2, "500000", ".011")[1],
      tuple(map(D, "464460 232230 92892 500000".split())))
for index, cap, rate, expected in (
    (0, D("433496.00"), D(".071"), D("30778.22")),
    (1, D("216748.00"), D(".0709"), D("15367.43")),
):
    for change in (-cent, D(0), cent):
        gross = cap + change
        lines, bases = employer(1, str(gross), ".011")
        expected_base = cap - cent if change < 0 else cap
        check("employer-and-bases", f"M2.Jan-{index}-{change}", (bases[index], lines[index]),
              (expected_base, expected))
        assert q(expected_base * rate) == expected
check("employer-and-bases", "M2.sub-cent", employer(2, ".01", ".01")[0],
      (D("0.00"),) * 5 + (D(".01"),))
for gross, expected in ((".49", "0.00"), (".50", "0.01")):
    check("employer-and-bases", "M2.INFOTEP-" + gross, employer(2, gross, ".01")[0][3], D(expected))

def provision(entitlement):
    # Compute 12 independent cumulative values, followed by cent differences.
    cumulative = [q(D(k) * entitlement / 12) for k in range(13)]
    return [right - left for left, right in zip(cumulative, cumulative[1:])]

R = D("50000.00")
check("provision", "P01.months", provision(R), list(map(D, ("4166.67 4166.66 4166.67 " * 4).split())))
for amount in ("50000.00", "50000.01", "200000.00"):
    check("provision", "P01/P02.total-" + amount, sum(provision(D(amount))), D(amount))
tiny = provision(D(".01"))
check("provision", "L1a.tiny", (tiny, sum(tiny)), ([D(0)] * 5 + [D(".01")] + [D(0)] * 6, D(".01")))

def n04_example(receipt):
    ordinary = D("50000.00")
    gross = ordinary + receipt
    afp, sfs = q(ordinary * D(".0287")), q(ordinary * D(".0304"))
    base = gross - afp - sfs
    assert D("416220.01") <= base * 12 <= D("624329.00")
    isr = q((base * 12 - D("416220.01")) * D(".15") / 12)
    return gross, isr, base - isr

regular = n04_example(D(0))
paid = n04_example(D("1274.65"))
check("N04-and-annual", "I01.ordinary-month", regular, tuple(map(D, "50000.00 1854.00 45191.00".split())))
check("N04-and-annual", "I01.receipt-month", paid, tuple(map(D, "51274.65 2045.20 46274.45".split())))
check("N04-and-annual", "I01.ordinary-year", tuple(12 * x for x in regular),
      tuple(map(D, "600000.00 22248.00 542292.00".split())))
check("N04-and-annual", "I01.actual-year", tuple(11 * x + y for x, y in zip(regular, paid)),
      tuple(map(D, "601274.65 22439.20 543375.45".split())))
check("N04-and-annual", "I02.two-month-subtotal", tuple(x + y for x, y in zip(regular, paid)),
      tuple(map(D, "101274.65 3899.20 91465.45".split())))
check("N04-and-annual", "I01.L02-ordinary-plus-regalia", 12 * regular[2] + R, D("592292.00"))
for month, extra, sfs_cap, expected in (
    (1, D("10000.00"), D("216748.00"), "7175.00 6589.14 50141.90 196093.96"),
    (2, D("0.00"), D("232230.00"), "7175.00 7059.79 47524.24 188240.97"),
):
    wage = D("250000.00")
    afp = q(wage * D(".0287"))
    sfs = q(sfs_cap * D(".0304"))
    taxable = wage + extra - afp - sfs
    withholding = q((D("79776") + (taxable * 12 - D("867123.01")) * D(".25")) / 12)
    check("N04-and-annual", f"M2.high-salary-{month}", (afp, sfs, withholding, taxable - withholding),
          tuple(map(D, expected.split())))

def integer_half_up(nonnegative_fraction):
    whole, remainder = divmod(nonnegative_fraction.numerator, nonnegative_fraction.denominator)
    return whole + int(2 * remainder >= nonnegative_fraction.denominator)

check("fraction", "E05b.SRL-cents", integer_half_up(Fraction(9289200 * 11, 1000)), 102181)
check("fraction", "P01.February-cents",
      integer_half_up(Fraction(2 * 5000000, 12)) - integer_half_up(Fraction(5000000, 12)), 416666)
# Monthly 15% bracket threshold is represented as annual cents before division by 12.
check("fraction", "I01.receipt-ISR-cents",
      integer_half_up(Fraction((4831965 * 12 - 41622001) * 15, 12 * 100)), 204520)

print("PASS", checks, "total", sum(checks.values()))
```
