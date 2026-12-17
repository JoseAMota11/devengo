# Devengo — L05 Independent Preparation Audit

> **Public publication copy.** Machine-local paths and private operational metadata were removed. The original report is retained byte-for-byte in the owner’s private archive and was independently verified against its SHA-256 checksum. The findings, results and historical verdict are preserved. [Evidence availability](../LABOR_G04_ARCHIVE.md).

## 1. Executive Verdict

- **Checkpoint / Scope:** Stage 04 — **L05 Pre-Implementation Preparation Audit** (`C-L05-01` through `C-L05-04`, `D-05`, proposed owner decisions `P-L05-01` through `P-L05-04`, [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [LABOR_L05_FIXTURES.md](../LABOR_L05_FIXTURES.md), plus limited L04 closure integrity review of [LABOR_L04_ARCHIVE.md](../LABOR_L04_ARCHIVE.md) and [PROGRESS.md](../../PROGRESS.md)).
- **Repository / Branch / Baseline:** `repository root` · `feat/04-labor` · HEAD `553a06e` (`main` and `origin/main` at `553a06e`) · Review date: `2026-12-17` (`America/Santo_Domingo`).
- **Auditor / Mode:** Antigravity (AGY, Gemini 4 Neon, Medium reasoning, read-only on source/tests/Git). Prior involvement: independent L02 R2, L03 preparation/implementation/R1, L04 preparation/implementation audits; zero authorship in L05 preparation or L04 formal closure.
- **Verdict:** **`PASS WITH OBSERVATIONS`**
- **Implementation Status:** **Remains `BLOCKED`** pending owner adoption of `P-L05-01` through `P-L05-04` (with mandatory modifications `L05-AUD-M1` through `L05-AUD-M3` and optional low-severity additions `L05-AUD-L1(a–b)`) and explicit owner authorization to begin L05 implementation.
- **Decisive Reasons:**
  1. **Core legal & arithmetic foundations are sound:** Employer AFP (`7.10%`, 20 SMN), SFS (`7.09%`, 10 SMN), SRL (`1.00%–1.60%` statutory Ley 87-01 art. 199 band, 4 SMN operational cap), and INFOTEP (`1.00%`, uncapped fixed payroll under Ley 116-80 art. 24(a)), 2026 TSS ceiling periods (Res. 01-2025), L02-linked regalía cumulative cent provision, and calendar-2026 actual-month paid-overtime boundaries are legally grounded and mathematically consistent.
  2. **Exact independent arithmetic reconciliation:** Independent Python `Decimal` (precision 60, `ROUND_HALF_UP`) and exact rational `Fraction` oracle matched **37/37** Decimal checks and **25/25** `Fraction` cross-checks across all `E01`–`E13`, `P01`–`P02`, and `I01`–`I02` rows to `RD$0.00`, plus **5/5** new adversarial probes. Codex's embedded oracle separately passed **52/52** assertions.
  3. **Three bounded, deterministic medium conditions identified (`L05-AUD-M1..M3`):** (a) May–June `unresolved` vs July–December `decree-287-26` conflates legal entry into force under G.O. 11239 (`2026-05-01`) with unverified operational SUIR billing; (b) missing `roundedToZero` contract for sub-cent positive employer contributions, missing exact closed-month civil-date predicate (`asOf >= monthEnd`) in `A2`, and missing January cap-neighbor / high-salary Jan→Feb cap-transition fixtures; (c) cross-consumer scenario-restore and invalid-row isolation rules across `SalaryProjection` and `OfferSimulator` (Offer A vs Offer B). All three are bounded and eligible for pre-implementation carry-forward under [AUDIT_STANDARD.md](../AUDIT_STANDARD.md).
  4. **L04 closure & baseline integrity verified:** L04 approval (`2026-12-17`), `L04-IMPL-L1..L3` dispositions, preserved deferrals, zero source/test/dependency changes, and AGY's untouched 42-file L04 evidence inventory are confirmed.

---

## 2. Scope and Methodology

Conducted strictly as a documentation-only pre-implementation audit per [AUDIT_STANDARD.md](../AUDIT_STANDARD.md) (no production code/test edits, no repeated L04 implementation audit, no unnecessary full runtime regression suite, no Git writes):

- **Baseline & dossier review:** Inspected [AGENTS.md](../../AGENTS.md), [AGENT_STRATEGY.md](../../AGENT_STRATEGY.md), [PROGRESS.md](../../PROGRESS.md), [CHANGELOG.md](../../CHANGELOG.md), [CALCULATION_SPEC.md](../CALCULATION_SPEC.md), [TEST_PLAN.md](../TEST_PLAN.md), [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [LABOR_L05_FIXTURES.md](../LABOR_L05_FIXTURES.md), and [LABOR_L04_ARCHIVE.md](../LABOR_L04_ARCHIVE.md).
- **Integration boundary inspection:** Read [annual-christmas.ts](../../src/domain/labor/annual-christmas.ts) and [scenario-schema.ts](../../src/lib/storage/scenario-schema.ts) to verify reuse of `projectAnnualWithChristmas` and strict preservation of schema v1 (`2dc42636…`).
- **Independent primary-source verification:** Executed grounded web searches on official Dominican domains (`cnss.gob.do`, `sisalril.gob.do`, `tss.gob.do`, `presidencia.gob.do`, `dgii.gov.do`, `dida.gob.do`) on `2026-12-17` to verify Ley 87-01 art. 199, TSS Res. 01-2025, Decreto 287-26 arts. 16–19 & 70, and Ley 116-80 art. 24(a). Search-indexed excerpts are explicitly distinguished from full-PDF direct reads.
- **Independent numerical oracle:** Wrote and executed a separate Python `Decimal` / `Fraction` oracle (`l05_independent_oracle.py`) outside the repository without importing Devengo code.

---

## 3. Normative Source Assessment

Consulted `2026-12-17` (`America/Santo_Domingo`). Direct binary PDF downloads were not performed in shell; verification used grounded web searches over official Dominican authorities corroborated against L01/N01 approved records:

| Claim / Area | Issuing Authority, Document & Provision | Publication & Effective Dates | What Source Establishes | What Remains Unverified / Interpretation Needed | Evidence Label |
|---|---|---|---|---|---|
| **Employer AFP (7.10%) & SFS (7.09%)** | Congreso Nacional, Ley 87-01 (arts. 56, 140), amended by Ley 188-07 & Ley 13-20; DIDA / TSS operational guidance. | Ley 87-01: G.O. 10086 (`2001-05-12`); Ley 13-20 (`2020-02-07`); active in 2026. | Employer statutory shares are `7.10%` (pension/AFP) and `7.09%` (SFS), strictly separate from employee deductions (`2.87%` / `3.04%`). | SUIR invoice-level vs per-line cent rounding parity remains unverified (`D-08`). | **Independent** (search-verified official guidance + N01 approved baseline) |
| **2026 SDSS Caps (AFP 20 SMN, SFS 10 SMN, SRL 4 SMN)** | CNSS Res. 151-10 (`2007-01-11`); TSS Res. 01-2025 (`2025-03-11`, based on CNS-01-2025). | Step 1 effective `2025-04-01` (applies Jan 2026: SMN `RD$21,674.80`); Step 2 effective `2026-02-01` (Feb–Dec 2026: SMN `RD$23,223.00`). | Confirms exact operational ceilings: Jan `433,496.00 / 216,748.00 / 86,699.20`; Feb–Dec `464,460.00 / 232,230.00 / 92,892.00`. Operational SRL cap is 4 SMN (CNSS Res. 151-10), overriding literal 10 SMN in Ley 87-01 art. 201. | No post-`2026-02-01` 2026 TSS ceiling revision located through `2026-12-17`. | **Independent** (search-verified `tss.gob.do` + N01 baseline) |
| **SRL Financing & Band (1.00%–1.60%)** | Congreso Nacional, Ley 87-01 art. 199. | G.O. 10086 (`2001-05-12`); active in 2026. | 100% employer-funded; statutory `1.2%` is a system average, NOT a default rate. Exact statutory band is **`1.00%` fixed + `0%..0.60%` variable = `1.00%–1.60%` inclusive**. | Employer-specific notified rate cannot be derived from statute; requires employer-confirmed SUIR/notified rate. | **Independent** (search-verified `dgii.gov.do` statutory text) |
| **SRL Regulatory Transition (Decreto 287-26)** | Poder Ejecutivo, Decreto 287-26 (arts. 16–19, 70); Código Civil art. 1 (Ley 1930 of 1949); Presidencia notice (`2026-06-02`). | Signed `2026-04-27`; published G.O. 11239 (`2026-05-01`); legally repeals Decreto 548-03 via art. 70. | Establishes new SRL regulation; art. 16 delegates premium table to SISALRIL proposal + CNSS approval; art. 17 delegates risk categorization to MT (CNAE-2019); art. 19 orders TSS/MT automation. | **Operational SUIR billing month** and any new CNSS-approved rate catalog remain **unverified** for all post-publication months (May–Dec 2026). See §6 & `L05-AUD-M1`. | **Independent** (search-verified `cnss.gob.do`, `sisalril.gob.do`, `presidencia.gob.do`) |
| **Employer INFOTEP (1.00%)** | Congreso Nacional, Ley 116-80 art. 24(a); INFOTEP & TSS FAQ guidance. | G.O. 9522 (`1980-01-20`); SUIR collection since `2007-12-01` (Ley 173-07). | `1.00%` employer contribution on monthly fixed payroll with **no SDSS cap**, separate from `0.5%` worker withholding on profit sharing (art. 24(b)). | Fixed-salary scope cleanly avoids statutory vs SUIR-FAQ divergence on commissions/vacations. Non-profit/exempt employer status excluded (`employer-scope`). | **Independent** (search-verified + L04 direct-read baseline) |
| **Regalía & Paid Overtime Integration** | Ley 16-92 arts. 219–222; DGII CA080 / Decreto 139-98 art. 65; CNSS Res. 72-03 / 390-01 (approved N04/L02/L04). | Active in 2026 (prior approved L02/L04/N04 contracts). | Regalía excludes overtime/bonificación and carries D-01 art. 219 warning; paid overtime is ISR-taxable in receipt month and non-contributory for TSS when genuine daytime overtime. | Official Ministerio/SUIR parity and 2027 payroll remain unverified/blocked. | **Inspection** (prior approved N04/L02/L04 records) |

---

## 4. Requirement and Contract Traceability Matrix

| Condition / Decision | Proposed Contract Reference | Audit Result | Evidence Label | Disposition & Conditions |
|---|---|---|---|---|
| **C-L05-01** — SRL transition attribution (`Decreto 287-26` vs `548-03`) | [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [L18](../LABOR_L05_PREPARATION.md), [L52](../LABOR_L05_PREPARATION.md) | **Conditionally Closed** | **Independent** (official source search) | Requires **`L05-AUD-M1`** (correct May–June vs July–Dec regime label split) + owner adoption of `P-L05-02`. |
| **C-L05-02** — SRL technical rate band & explicit confirmation | [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [L19](../LABOR_L05_PREPARATION.md), [L52](../LABOR_L05_PREPARATION.md) | **Closed** (pending owner decision) | **Independent** (Ley 87-01 art. 199 + Decimal/Fraction oracle) | `1.00%–1.60%` inclusive band + explicit employer/month confirmation verified; no default rate allowed. |
| **C-L05-03** — L02-linked regalía planning provision | [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [L20](../LABOR_L05_PREPARATION.md), [L66](../LABOR_L05_PREPARATION.md) | **Closed** (pending owner decision) | **Independent** (oracle + `annual-christmas.ts` inspection) | Reuses `projectAnnualWithChristmas` directly; zero residual across 12 months; optional `L05-AUD-L1(a)`. |
| **C-L05-04** — Executable transition & below-floor acceptance cases | [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [LABOR_L05_FIXTURES.md](../LABOR_L05_FIXTURES.md) | **Conditionally Closed** | **Independent** (oracle + adversarial walk) | Monetary expectations verified; executable tests required in L05 implementation + **`L05-AUD-M1`** & **`L05-AUD-M2`**. |
| **P-L05-01** — Fixed-salary 2026 monthly employer cost | [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [L41-L62](../LABOR_L05_PREPARATION.md) | **Conditionally Ready** | **Independent** | **Accept with mandatory modifications** (`L05-AUD-M2(a,c)`, `L05-AUD-L1(b)`). |
| **P-L05-02 / D-05** — SRL confirmed rate & regime flag | [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [L52](../LABOR_L05_PREPARATION.md) | **Conditionally Ready** | **Independent** | **Accept with mandatory modifications** (`L05-AUD-M1`). |
| **P-L05-03** — Separate regalía planning provision | [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [L66](../LABOR_L05_PREPARATION.md) | **Ready** | **Independent** | **Accept as proposed** (optional `L05-AUD-L1(a)`). |
| **P-L05-04** — Calendar-2026 actual-month paid-overtime supplement | [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [L68-L72](../LABOR_L05_PREPARATION.md) | **Conditionally Ready** | **Independent** | **Accept with mandatory modifications** (`L05-AUD-M2(b,c)`, `L05-AUD-M3`). |

---

## 5. Independent Calculation and Fixture Verification

Executed independent Python oracle (`l05_independent_oracle.py`, precision 60, `ROUND_HALF_UP`, plus exact rational `Fraction` cent rounding across all 25 employer-cost rows) and separately verified Codex's embedded oracle in [LABOR_L05_FIXTURES.md](../LABOR_L05_FIXTURES.md):

- **Independent executable assertions (matched to `RD$0.00`):**
  - **25/25** employer-cost rows (`E01`–`E13`, including all `E05a–c`, `E07a–c`, `E08a–c`, `E09a–c`, `E10-04..07`, `E11-low/high`, `E12` per-line rounding `RD$4,890.19` vs unrounded-sum `RD$4,890.21`, and `E13` `RD$100M` ceiling) verified in BOTH `Decimal` AND exact `Fraction` integer-cent arithmetic.
  - **6/6** regalía cumulative cent provisions (`50,000.00`, `50,000.01`, `200,000.00`, plus adversarial tiny entitlements `0.01`, `0.05`, `0.11`) sum to exact `R` with zero residual and zero negative months.
  - **4/4** N04 actual-month paid-overtime reconciliations (`I01` ordinary `542,292.00`, actual year `543,375.45`, Feb receipt net `46,274.45`; `I02` two-month subtotal `91,465.45`).
  - **Codex embedded oracle:** Confirmed `PASS {'employer-and-bases': 39, 'provision': 4, 'N04-and-annual': 6, 'fraction': 3} total 52`.
- **5 New Adversarial Probes & Missing Mandatory Fixtures Identified:**
  1. `ADV-L05-SUBCENT`: `2026-02`, `M = RD$0.01`, `SRL = 1.00%` → all 4 positive raw employer contributions round to `RD$0.00` (`employer cost = RD$0.01`). Needs explicit `roundedToZero` flag (`L05-AUD-M2(a)`).
  2. `ADV-L05-INFOTEP-HALFCENT`: `M = RD$0.49` → INFOTEP `0.00` vs `M = RD$0.50` → INFOTEP `0.01` (`L05-AUD-M2(a)`).
  3. `ADV-L05-JAN-CAPS`: January SFS cap neighbors (`216,747.99 / 216,748.00 / 216,748.01` → SFS `15,367.43`) and AFP cap neighbors (`433,495.99 / 433,496.00 / 433,496.01` → AFP `30,778.22`), which are missing alongside `E08`/`E09` (`L05-AUD-M2(c)`).
  4. `ADV-L05-HIGH-SALARY-CAP-TRANSITION`: `M = RD$250,000.00` spanning Jan→Feb 2026 TSS cap change: Jan with `RD$10,000.00` paid OT → AFP `7,175.00`, SFS `6,589.14`, ISR `50,141.90`, net `196,093.96`; Feb with `RD$0.00` OT → AFP `7,175.00`, SFS `7,059.79`, ISR `47,524.24`, net `188,240.97` (`L05-AUD-M2(c)`).
  5. `ADV-L05-PROV-TINY`: `R = RD$0.01` → month 6 = `0.01`, other 11 months = `0.00`, sum = `0.01` (`L05-AUD-L1(a)`).
- **Documentary/future-state specs:** `V01`–`V07`, `P03`–`P04`, `I03`–`I07`, and `F01`–`F05` are pre-implementation behavioral specifications; no runtime L05 code exists yet.

---

## 6. SRL Regulatory Transition Assessment

Distinguishing all six required dimensions for **Decreto 287-26**:

1. **Promulgation / Signing date:** `2026-04-27` (Poder Ejecutivo).
2. **Publication date:** `2026-05-01` (Gaceta Oficial No. 11239).
3. **Legal effective date:** Under Código Civil art. 1 (Ley 1930 of 1949), binding 1 day after publication in the Distrito Nacional (`2026-05-02`) and 2 days in the provinces (`2026-05-03`); official CNSS/SISALRIL summaries cite May 2026 entry into force, repealing Decreto 548-03 via art. 70. Presidencia's `2026-06-02` publication was a public notice, **not** a legal effective date.
4. **Regulatory transition period:** Art. 16 delegates the revised premium table to a SISALRIL proposal + CNSS approval; art. 17 delegates risk categorization to Ministerio de Trabajo (CNAE-2019); art. 19 orders TSS/MT automation. No located official resolution sets a July 1, 2026 transition cutoff.
5. **Operational implementation date & first affected SUIR billing month:** **Not established** in any located CNSS, SISALRIL, or TSS official document through `2026-12-17`.
6. **Employer-specific risk classification:** Determined per employer by MT/TSS/CNSS; cannot be inferred from the statutory `1.2%` average.

**Audit Assessment:**
- **Numeric calculation (`1.00%–1.60%` + explicit employer/month confirmation):** **Sufficient and safe** to prevent misleading results. Because SRL is never defaulted or inferred from a decree label, any unconfirmed rate leaves SRL, total employer contributions, and total monthly employer cost **`N/D`** (while preserving employee payroll, employer AFP/SFS/INFOTEP, and any independently eligible regalía provision).
- **Documentary regime label (`L05-AUD-M1`):** Codex's proposed split (`Jan–Apr: decree-548-03`, `May–Jun: unresolved`, `Jul–Dec: decree-287-26`) has no legal or operational justification for placing the boundary at July 1. June 2026 was already legally under Decreto 287-26, while operational SUIR billing remains unverified across all of May–December 2026. The label must be corrected per §10 (`L05-AUD-M1`).

---

## 7. Architectural and Integration Assessment

- **Employer cost boundary (`M1`–`M4`):** Cleanly separates employee deductions (reusing N04 at the first civil day of the month) from employer contributions (`AFP`, `SFS`, `SRL`, `INFOTEP`) and base monthly employer cost (`M + employer contributions`). Correctly excludes variable pay, vacation accruals, severance reserves, bonificación, and non-profit/exempt regimes from the fixed-month total without implying those obligations are optional.
- **Regalía planning provision (`A1`):** Directly consumes `projectAnnualWithChristmas` ([annual-christmas.ts](../../src/domain/labor/annual-christmas.ts#L39-L85)) using `fixedSalaryForecastScenario` from the same salary; introduces zero second entitlement formula, preserves D-01's `art-219-textual-tension` warning, never double-counts December cash outflow, and leaves provision `N/D` whenever annual eligibility is missing.
- **Actual-month paid-overtime supplement (`A2`–`A3`):** Correctly reuses L04-C's strict receipt predicates, places each verified payment into its receipt month (never moving Jan 2027 into Dec 2026), keeps ordinary forecast, L02 regalía, and S01 declared net benefits/bonuses strictly separate, and preserves `scenario-schema.ts` v1 untouched (`2dc42636…`). Requires **`L05-AUD-M2(b)`** (explicit closed-month civil-date predicate) and **`L05-AUD-M3`** (deterministic reset on scenario restore/shared-context edit and per-offer invalid-row isolation).
- **Privacy & persistence:** Local-only volatile memory for all employer-cost and actual-month inputs; no URL params, no network calls, no schema v1 migration, and explicit save/restore omission notices.

---

## 8. Proposed Owner-Decision Dispositions

| Decision | Recommendation | Rationale & Required Modifications |
|---|---|---|
| **P-L05-01** (2026 monthly fixed-salary employer cost) | **Accept with mandatory modifications** | Core formula, caps, and exclusions are verified. Require `L05-AUD-M2(a,c)` (`roundedToZero` on sub-cent positive contributions + Jan AFP/SFS cap neighbor fixtures) and `L05-AUD-L1(b)` (non-profit INFOTEP disclosure). |
| **P-L05-02 / D-05** (Confirmed SRL rate `1.00%–1.60%` + transition label) | **Accept with mandatory modifications** | Adopt the Ley 87-01 art. 199 `1.00%–1.60%` band and explicit employer/month rate confirmation. Require `L05-AUD-M1` to replace the unsupported July 1 cutoff with accurate legal vs operational-billing attribution (`Jan–Apr: decree-548-03`; `May: transition-may-2026 / unresolved`; `Jun–Dec: decree-287-26` + explicit unverified-SUIR-billing-month disclosure). |
| **P-L05-03** (Optional L02-linked regalía planning provision) | **Accept as proposed** | Reconciles to `RD$0.00` residual with `projectAnnualWithChristmas` and preserves all L02/D-01 safeguards. Optionally add `L05-AUD-L1(a)` tiny-entitlement test. |
| **P-L05-04** (Calendar-2026 actual-month paid-overtime supplement in projection & offers) | **Accept with mandatory modifications** | Preserves L04-C, ordinary forecast, S01 deltas, and schema v1. Require `L05-AUD-M2(b,c)` (closed-month predicate `asOf >= monthEnd` + Jan→Feb high-salary cap-transition fixture) and `L05-AUD-M3` (restore/shared-edit reset + Offer A/B invalid-row isolation). |

---

## 9. Findings Categorized by Severity

**Critical:** None.  
**High:** None.

### Medium Findings (Mandatory Pre-Implementation Conditions)

| ID | Severity | Requirement / Location | Finding, Impact & Required Closure |
|---|---|---|---|
| **L05-AUD-M1** | **Medium** | `C-L05-01`, `P-L05-02` · [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [L52](../LABOR_L05_PREPARATION.md); [LABOR_L05_FIXTURES.md](../LABOR_L05_FIXTURES.md) | **Unsupported July 1 SRL regime cutoff:** Labeling May–June `unresolved` and July–Dec `decree-287-26` treats Presidencia's `2026-06-02` notice as a legal cutoff while implying July 1 is operationally resolved. Under G.O. 11239 (`2026-05-01`) + Código Civil art. 1, Decreto 287-26 was already legally in force in June, whereas SUIR operational billing remains unverified across May–Dec. **Fix:** Label `Jan–Apr: decree-548-03`, `May: transition-may-2026` (mid-month legal transition), `Jun–Dec: decree-287-26` with an explicit disclosure across May–Dec that operational SUIR billing / CNSS rate-table effective month is unverified. Update `E10`/`V03`. |
| **L05-AUD-M2** | **Medium** | `P-L05-01`, `P-L05-04`, `C-L05-04` · [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [L68-L70](../LABOR_L05_PREPARATION.md); [LABOR_L05_FIXTURES.md](../LABOR_L05_FIXTURES.md) | **Three boundary/fixture gaps:** (a) Positive sub-cent employer contributions (`M = RD$0.01`, INFOTEP `0.49` vs `0.50`) lack a `roundedToZero` contract; (b) `A2` lacks an exact civil-date closed-month predicate (`asOf >= monthEnd(month)` vs `invalid(month-not-closed)`); (c) missing January AFP/SFS cap neighbor fixtures (`216,748 ± 0.01`, `433,496 ± 0.01`) and high-salary (`M = 250,000`) Jan→Feb actual-month cap-transition fixture. **Fix:** Add all three to contract and executable fixtures before L05 completion. |
| **L05-AUD-M3** | **Medium** | `P-L05-04` · [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md), [L82](../LABOR_L05_PREPARATION.md) | **Cross-consumer restore & invalid-row isolation underspecified:** Restoring a saved v1 scenario or changing shared offer context (`date`, `horizon`, `sectorMinimum`) must deterministically clear in-memory actual-month rows on all affected sides with an accessible notice; editing Offer A's salary or entering an invalid actual row on Offer A must isolate Offer A without mutating or suppressing ordinary projections, L02 regalía, S01 deltas, or Offer B's actual view. **Fix:** Codify in `A2` and verify in unit + Chromium tests. |

### Low Findings (Non-Blocking)

| ID | Severity | Requirement / Location | Finding & Optional Improvement |
|---|---|---|---|
| **L05-AUD-L1** | **Low** | [LABOR_L05_FIXTURES.md](../LABOR_L05_FIXTURES.md), [LABOR_L05_PREPARATION.md](../LABOR_L05_PREPARATION.md) | **(a)** Add tiny-entitlement provision test (`R = RD$0.01`, `ADV-L05-PROV-TINY`) confirming non-negative zero-residual allocation. **(b)** Explicitly state in UI copy that employer INFOTEP (`1%`) applies to covered private for-profit employers under Ley 116-80 art. 24(a) and that non-profit/exempt employers are `unsupported`, not `0.00%`. |

---

## 10. Mandatory Preparation Corrections

Before or at the start of authorized L05 implementation (per [AUDIT_STANDARD.md](../AUDIT_STANDARD.md), these are bounded and may be carried forward as mandatory implementation conditions upon owner adoption):

1. Adopt **`L05-AUD-M1`**: Revise `P-L05-02` / `E10` / `V03` SRL regime metadata to separate May 2026 legal transition from June–December `decree-287-26` legal status and disclose across May–December that operational SUIR billing effective month is unverified.
2. Adopt **`L05-AUD-M2`**: Add `roundedToZero` on sub-cent positive employer contributions, define exact `asOf >= monthEnd(month)` closed-month validation (`invalid(month-not-closed)`), and add `ADV-L05-SUBCENT`, `ADV-L05-INFOTEP-HALFCENT`, `ADV-L05-JAN-CAPS`, and `ADV-L05-HIGH-SALARY-CAP-TRANSITION` fixtures.
3. Adopt **`L05-AUD-M3`**: Enforce and test deterministic clearing on saved-scenario restore / shared-context edits and strict Offer A / Offer B & ordinary-forecast isolation when an actual-month row is invalid.

---

## 11. Remaining Uncertainties, Deferrals & L04 Closure Integrity

### Deferred Checkpoints Preserved
- **L05 implementation:** Remains `BLOCKED` until owner decisions on `P-L05-01..04`, `D-05`, `C-L05-01..04`, and `L05-AUD-M1..M3`.
- **L06 / G04 / Release:** `D-08`, live official Ministerio/SUIR parity (including SUIR invoice-level vs per-line rounding and any future CNSS SRL rate table), native screen-reader speech, native 200% zoom, Firefox/WebKit, and `L04-IMPL-L2` (L04 adapter defensive branches) remain deferred to their documented checkpoints.
- **2027 fiscal block:** Preserved across all payroll, projection, and labor tools.

### L04 Closure Integrity and AGY Evidence Inventory
- **Documentation closure verified:** [PROGRESS.md](../../PROGRESS.md), [L1055-L1067](../../PROGRESS.md), [CHANGELOG.md](../../CHANGELOG.md), and [LABOR_L04_ARCHIVE.md](../LABOR_L04_ARCHIVE.md) accurately record the `2026-12-17` owner approval of L04-A/B/C, acceptance of `L04-IMPL-L1`, deferral of `L04-IMPL-L2` to L06, resolution of `L04-IMPL-L3`, and preservation of all deferred checkpoints.
- **AGY L04 audit evidence:** Inspected `l04-audit` (**42 regular files**, read-only, zero files moved/deleted/modified). Key SHA-256 hashes for owner archive verification (full 42-file manifest saved to `l05-prep-audit/l04-scratch-inventory.sha256`):
  - `independent-l04-probe.mjs`: `5a3440dd52fef29b5c30152f559ce0c2f1de01822b798ffadea43a95e9453dcb`
  - `independent-l04-probe.json`: `29aa5f603d7af04c1554facdb56803ba9c676ec630e45d9ce9d57c9ef280ccbc`
  - `initial-git-status.txt`: `a369c6065f598d50cbc11d694a4c8873ea5f308b764c02476dd6423105495029`
  - `final-git-status.txt`: `c6bcb5a06cb180403a04bbf07ccca57850765464cbb7e62dc7ad76178096a89a`
  - `initial-protected.sha256`: `6a81c0025933b9ee1a375875058c3e3d30c4e7c1f7fdedfbc74346a02af9079c`
  - `playwright-report/index.html`: `746bc00576f89381bad341e4dc9123d5ce74b670b94ea4f4c49631a86cb2d0c7`
  - Plus 12 L04 screenshots under `playwright-output/labor-l04-.../`, 8 N04 attachments, 8 report data assets, and 5 extracted tar-inspection files.

---

## 12. Recommended Implementation Sequence (Post-Authorization)

1. **L05-A (Employer Cost):** Versioned employer-cost registry (`AFP`, `SFS`, `SRL`, `INFOTEP` + 2026 caps + `L05-AUD-M1` regime labels), pure `calculateEmployerCost` domain module (`roundedToZero` per `L05-AUD-M2(a)`), dedicated form adapter (`F01`), `/calculadoras/costo-empresarial` route, navigation/catalog & methodology updates, and full unit/adapter tests (`E01`–`E13`, `V01`–`V07`, `ADV-L05-SUBCENT`, `ADV-L05-INFOTEP-HALFCENT`, `ADV-L05-JAN-CAPS`).
2. **L05-B (Regalía Provision & Actual-Month Paid-Overtime Integration):** Separate L02-linked provision helper (`P01`–`P04`, `ADV-L05-PROV-TINY`) and canonical calendar-2026 actual-month paid-overtime adapter (`asOf >= monthEnd` per `L05-AUD-M2(b)`), integrated into `SalaryProjection.tsx` and `OfferSimulator.tsx` with strict restore/isolation rules (`L05-AUD-M3`), preserving `scenario-schema.ts` v1 untouched (`I01`–`I07`, `ADV-L05-HIGH-SALARY-CAP-TRANSITION`, `F02`).
3. **L05-C (Verification & Handoff):** Dedicated adapter suites, domain coverage ≥95% per metric, production builds, Chromium E2E (`F03`–`F05`, 320–1440px, light/dark, axe WCAG 2.2 AA, privacy, schema v1 save/restore), and replayable RED/GREEN evidence package for independent AGY implementation audit.

---

## 13. Explicit Owner Authorization Prerequisites

Before authorizing Codex to begin L05 implementation:

1. Approve **`P-L05-01`** subject to **`L05-AUD-M2(a,c)`** (and optional `L05-AUD-L1(b)`).
2. Approve **`P-L05-02` / `D-05`** subject to **`L05-AUD-M1`** (revised May transition vs June–December legal status + operational SUIR billing disclosure).
3. Approve **`P-L05-03`** as proposed (optional `L05-AUD-L1(a)`).
4. Approve **`P-L05-04`** subject to **`L05-AUD-M2(b,c)`** and **`L05-AUD-M3`**.
5. Confirm that L06/G04 items (`D-08`, Ministerio/SUIR parity, native screen-reader speech, native 200% zoom, Firefox/WebKit, `L04-IMPL-L2`) and the 2027 payroll block remain open.
6. Issue explicit authorization to start L05 implementation (`L05-A` → `L05-B` → `L05-C`).

---

## 14. Final Git Status and Evidence Index

- **Read-only audit verified:** Zero production source, test, contract, dependency, or historical review files were modified; zero Git writes were executed. The sole repository write is this authorized deliverable: `docs/reviews/L05_AGY_PREPARATION_REVIEW.md`.
- **Protected-file SHA-256 integrity (all matched initial snapshot and prior trusted baselines):**
  - `package.json` (`a42c79e7…`), `package-lock.json` (`12d002d4…`), `src/lib/storage/scenario-schema.ts` (`2dc42636…`), `docs/reviews/L04_AGY_IMPLEMENTATION_REVIEW.md` (`79d88e49…`), and all 8 earlier historical reviews unchanged.
  - Audited L05 deliverables unchanged: `docs/LABOR_L05_PREPARATION.md` (`12338538…`), `docs/LABOR_L05_FIXTURES.md` (`41bd5281…`), `docs/LABOR_L04_ARCHIVE.md` (`298ba06a…`); 0 whitespace issues (`git diff --check 553a06e` exit 0; 0 CRLF / trailing spaces).
- **Final Git state:** Branch `feat/04-labor` · HEAD `553a06e` · **18 modified tracked files**, **76 untracked files** (75 pre-existing + `docs/reviews/L05_AGY_PREPARATION_REVIEW.md`), nothing staged.
- **Temporary Independent Audit Evidence Index** (private audit evidence):
  - `l05_independent_oracle.py` & `l05_independent_oracle_output.json` (37 Decimal + 25 Fraction + 5 adversarial probes)
  - `l04-scratch-inventory.sha256` (full 42-file SHA-256 inventory of untouched `l04-audit/`)
  - `initial-git-status.txt` & `initial-protected.sha256`
