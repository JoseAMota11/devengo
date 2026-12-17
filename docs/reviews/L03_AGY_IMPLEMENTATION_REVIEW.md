> **Public publication copy.** Machine-local paths and private operational metadata were removed. The original report is retained byte-for-byte in the owner’s private archive and was independently verified against its SHA-256 checksum. The findings, results and historical verdict are preserved. [Evidence availability](../LABOR_G04_ARCHIVE.md). Commands using a `DEVENGO_…_EVIDENCE` variable require access to the corresponding evidence package and its original runtime setup.

Analyzed AGENT_STRATEGY.md:L1-161
Analyzed AUDIT_STANDARD.md:L1-134
Analyzed PROGRESS.md:L1-800
Ran check git status and recent commits
Analyzed PROGRESS.md:L750-986
Analyzed LABOR_L03_PREPARATION.md:L1-182
Analyzed LABOR_L03_FIXTURES.md:L1-167
Analyzed L03_AGY_PREPARATION_REVIEW.md:L1-277
Analyzed CALCULATION_SPEC.md:L1-208
Analyzed TEST_PLAN.md:L1-35
Analyzed DESIGN_SYSTEM.md:L1-45
Ran list docs and prompts directories
Analyzed 04-labor.md:L1-22
Analyzed PLAN.md:L1-21
Ran capture initial SHA-256 hashes of protected files
Ran list all tracked and untracked changes
Analyzed CHANGELOG.md:L1-120
Analyzed LABOR_L01_CONTRACTS.md:L1-120
Analyzed labor-rules.ts:L1-84
Analyzed labor-sources.ts:L1-134
Ran inspect tracked diffs in shared app and navigation files
Ran verify L04/L05 blockers and open decisions in L01 docs
Analyzed termination-input.ts:L1-80
Analyzed termination-result.ts:L1-72
Analyzed termination-indemnities.ts:L1-108
Analyzed termination-payments.ts:L1-117
Analyzed termination.ts:L1-217
Analyzed dates.ts:L1-77
Analyzed christmas.ts:L1-326
Analyzed vacation.ts:L1-246
Analyzed page.tsx:L1-29
Analyzed termination-form.ts:L1-189
Analyzed TerminationCalculator.tsx:L1-127
Analyzed TerminationFields.tsx:L1-317
Analyzed TerminationPayments.tsx:L1-96
Analyzed TerminationResults.tsx:L1-201
Analyzed labor-messages.ts:L1-69
Analyzed christmas-form.ts:L1-137
Analyzed page.tsx:L1-200
Analyzed labor-termination.test.ts:L1-633
Analyzed labor-l03.spec.ts:L1-226
Analyzed labor-registry.test.ts:L1-50
Ran find all references to termination modules
Ran check Node, npm, and Python versions
Created l03_probe.ts
Created l03_oracle.py
Ran run independent L03 probe and Python Decimal oracle · Exited with code 1
Ran execute L03 probe via Vite loader and run Python oracle
Ran run lint, typecheck, and unit tests
Ran run domain test coverage
Ran run git diff whitespace check
Ran run production build
Ran check whitespace in untracked files
Ran run full Chromium E2E test suite
Created l03_browser_probe.mjs
Ran run independent Chromium browser probe against production build · Exited with code 1
Edited l03_browser_probe.mjs
Ran run independent Chromium browser probe against production build

Running the independent Chromium browser probe against the production build (`127.0.0.1:3007`) and waiting for completion.

Analyzed h01-complete-light-1440.png
Analyzed prestaciones-light-320.png
Analyzed prestaciones-dark-1440.png
Edited l03_browser_probe.mjs
Ran re-run Chromium browser probe with verified overpayment and late-credit checks

Re-running the independent Chromium browser probe with verified overpayment and post-cutoff credit checks; waiting for completion.

Ran verify final repository state and protected-file hashes
Ran generate SHA-256 manifest of independent audit artifacts

## 1. Verdict and Recommendation

- **Checkpoint / Scope:** Stage 04 — **L03 implementation** (`prestaciones laborales`, `/calculadoras/prestaciones`) and shared navigation/methodology/regulation updates.
- **Branch / Baseline:** `feat/04-labor` · HEAD and baseline `553a06e` · Audit date: `2026-12-07` (`America/Santo_Domingo`).
- **Auditor / Mode:** Antigravity (Gemini 4 Neon, High, read-only). Prior involvement: independent L02 R2 audit and L03 pre-implementation audit; zero authorship in L03 implementation.
- **Verdict:** **`BLOCKED`**
- **Owner Approval Recommendation:** **Do NOT mark L03 `APPROVED` yet.** Return the four confirmed Medium defects (**`L03-IMPL-M1` through `L03-IMPL-M4`**) to the implementer for a bounded R1 remediation and focused independent closure review.
- **Decisive Reasons:**
  1. The core statutory math, civil-date LAB-FECHA thresholds, D-06/D-02/C-L03-05 rules, all 57 approved fixtures, and all prior audit conditions (`L03-AUD-M1`, `M2`, `M3`, `L1`) are accurately implemented (**297/297** independent Python Decimal/Fraction/date oracle assertions matched at `RD$0.00` tolerance; all 7 quality gates passed).
  2. However, independent adversarial probing and live Chromium verification against the production build exposed **four reproducible Medium defects** — one cross-component domain contradiction (`L03-IMPL-M1`) that silently combines two conflicting fixed monthly salaries on `endDate` into a `"complete"` total, and three form-adapter/accessibility defects (`L03-IMPL-M2`, `M3`, `M4`) in `termination-form.ts` / `TerminationCalculator.tsx` that render unactionable errors for hidden inputs, degrade invalid payment inputs to `history-unknown` with a misleading `"Resultado actualizado"` live announcement, and leave offending credit/vacation inputs without `aria-invalid` or `<InlineError>`.
  3. **Clearance criteria:** Fix `L03-IMPL-M1` through `L03-IMPL-M4` with RED→GREEN unit tests (including a dedicated `termination-form.ts` unit test suite) and live Chromium regressions, preserve all 7 quality gates and protected-file hashes, and pass focused AGY R1 re-verification. No legal research or approved policy decisions need to be reopened.

---

## 2. Closure Matrix — L03 Blocking Conditions (`C-L03-01` through `C-L03-05`)

| ID | Requirement | Result | Evidence Label | Reference |
|---|---|---|---|---|
| **C-L03-01** / D-06 | Lawful 2026 employer `desahucio` eligibility gate; art. 75 protections, `otherProhibitionOrDispute`, Ley 187-07, pre-1992, continuity, completion, art. 77 formalities | **Closed** | **Independent** (domain probe + live Chromium) · **Existing suite** | [termination.ts](../../src/domain/labor/termination.ts#L36-L58) · [labor-termination.test.ts](../../tests/unit/labor-termination.test.ts#L97-L181) |
| **C-L03-02** | Four-state per-component payment history, single credit pool, unique IDs, one-to-one attribution, gross reconciliation, explicit `balance-unknown` | **Partly open** (domain closed; UI adapter degraded by `L03-IMPL-M3`, `M4`) | **Independent** (domain probe + live Chromium) · **Existing suite** | [termination-payments.ts](../../src/domain/labor/termination-payments.ts#L9-L101) · [termination-form.ts](../../src/components/labor/termination-form.ts#L163-L189) |
| **C-L03-03** | Typed `ZeroReason`, fixed 5-component set, derived `complete`/`partial`/`unavailable` balance aggregates, `unresolvedKeys` | **Closed** | **Independent** (oracle + live Chromium) · **Existing suite** | [termination-result.ts](../../src/domain/labor/termination-result.ts#L15-L61) · [termination-payments.ts](../../src/domain/labor/termination-payments.ts#L103-L117) |
| **C-L03-04** / D-02 | Four CT art. 80 `cesantía` boundary exclusions (`initial-six-months`, `one-year`, `five-years`, `remainder-six-months`) + L02 5-year vacation exclusion | **Closed** | **Independent** (oracle + live Chromium) · **Existing suite** | [termination-indemnities.ts](../../src/domain/labor/termination-indemnities.ts#L68-L108) · [termination.ts](../../src/domain/labor/termination.ts#L162-L165) |
| **C-L03-05** | Omitted vs sufficiently granted `preaviso`; insufficient, interrupted, waived, threshold-crossing, and unknown notice excluded with `compensableDays: null` | **Closed** | **Independent** (oracle + live Chromium) · **Existing suite** | [termination-indemnities.ts](../../src/domain/labor/termination-indemnities.ts#L35-L61) · [TerminationFields.tsx](../../src/components/labor/TerminationFields.tsx#L122-L135) |

---

## 3. Closure Matrix — Preparation Audit Observations (`L03-AUD-M1` through `L03-AUD-L1`)

| Observation / Subcase | Required Behavior | Result | Evidence Label | Reference |
|---|---|---|---|---|
| **L03-AUD-M1** (at exercise) | `actualVacationRanges` covering `exerciseDate` → global `desahucio-without-effect` | **Closed** | **Independent** + **Existing suite** | [termination.ts](../../src/domain/labor/termination.ts#L41-L43) · E03/M1 |
| **L03-AUD-M1** (during notice) | `actualVacationRanges` overlapping `(exerciseDate, endDate]` (incl. `endDate`) → global `prohibition-or-dispute` even when `otherProhibitionOrDispute="no"` | **Closed** | **Independent** + **Existing suite** | [termination.ts](../../src/domain/labor/termination.ts#L44-L46) · [labor-l03.spec.ts](../../tests/e2e/labor-l03.spec.ts#L157-L171) |
| **L03-AUD-M2.1** | `hasUnclassifiedVariablePay="yes"` or unconfirmed/incomplete positive commissions in applicable actual rows contradict fixed-only lookback; out-of-window/forecast ignored | **Closed** (with UI defect `L03-IMPL-M2` when `earnings="unknown"`) | **Independent** + **Existing suite** | [termination.ts](../../src/domain/labor/termination.ts#L102-L110) |
| **L03-AUD-M2.2** | Vacation `hasVariablePay="yes"` contradicts fixed-only lookback; non-fixed lookback coexists with fixed exit vacation salary | **Closed** (new gap: conflicting fixed amounts tracked as `L03-IMPL-M1`) | **Independent** + **Existing suite** | [termination.ts](../../src/domain/labor/termination.ts#L99-L100) |
| **L03-AUD-M2.3** | Valid actual `ordinary > terminationBase.monthly` (single or disjoint monthly sum) contradicts base; lower/partial/overlapping rows do not | **Closed** | **Independent** + **Existing suite** | [termination.ts](../../src/domain/labor/termination.ts#L111-L127) |
| **L03-AUD-M2.4** | H06 payment against zero regalía (including `0.01` rounded to `0.00`) → `invalid(payment-against-zero)` before L02; standalone L02 preserved | **Closed** | **Independent** (probe + L02 check) | [termination.ts](../../src/domain/labor/termination.ts#L71-L81) · [termination-payments.ts](../../src/domain/labor/termination-payments.ts#L74-L77) |
| **L03-AUD-M2.5** | `terminationBase.monthly <= "0.00"` rejected at global schema stage | **Closed** | **Independent** + **Existing suite** | [termination-input.ts](../../src/domain/labor/termination-input.ts#L10) |
| **L03-AUD-M3a** | Non-empty `creditIds` (`[token, ...token[]]`); global invalid for duplicate/missing/orphan/foreign target; component invalid for wrong period; unknown acquired period stays unavailable | **Closed** | **Independent** (incl. reversed credit period on unknown vacation) | [termination-input.ts](../../src/domain/labor/termination-input.ts#L12-L18) · [termination-payments.ts](../../src/domain/labor/termination-payments.ts#L9-L66) |
| **L03-AUD-M3b.1** | Overpayment or claim against zero precedes `receipt-outside-scope` on pre-exit receipts | **Closed** | **Independent** + **Existing suite** | [termination-payments.ts](../../src/domain/labor/termination-payments.ts#L74-L94) |
| **L03-AUD-M3b.2** | After-cutoff credit (`receivedOn > asOf`) on blocked/unavailable/zero component → `invalid(credit-after-assessment)` | **Closed** | **Independent** (incl. on zero entitlement) | [termination-payments.ts](../../src/domain/labor/termination-payments.ts#L67-L68) |
| **L03-AUD-M3b.3** | `notice-terms-unverified` precedes `insufficient-notice-unverified` | **Closed** | **Independent** + **Existing suite** | [termination-indemnities.ts](../../src/domain/labor/termination-indemnities.ts#L56-L58) |
| **L03-AUD-M3b.4** | `termination-base-contradiction` precedes `date-convention-edge` and `blocked(D-02)` for potentially positive indemnities; statutory zeros survive | **Closed** | **Independent** (`ADV_D2`, `ADV_D3`) + **Existing suite** | [termination-indemnities.ts](../../src/domain/labor/termination-indemnities.ts#L46-L54) · [L101-L106](../../src/domain/labor/termination-indemnities.ts#L101-L106) |
| **L03-AUD-M3b.5** | `notice="unknown"` checks ambiguity at both `exerciseDate - 1` and `endDate` (P07 → `date-convention-edge`) | **Closed** | **Independent** + **Existing suite** | [termination-indemnities.ts](../../src/domain/labor/termination-indemnities.ts#L41-L54) |
| **L03-AUD-M3c** | `priorAnnualSettlements` tri-state required for `startDate <= 2005-01-01` and `"not-applicable"` after it → `annual-settlement-applicability` | **Closed** | **Independent** + **Existing suite** | [termination.ts](../../src/domain/labor/termination.ts#L19-L22) |
| **L03-AUD-L1 (a–d)** | Explicit reason unions; `unresolvedKeys`; unknown vacation salary without dummy value + L02 date edge propagation; `exerciseDate - 1` helper disclosure | **Closed** | **Independent** (code + live Chromium `L1d`) | [termination-result.ts](../../src/domain/labor/termination-result.ts#L4-L22) · [termination.ts](../../src/domain/labor/termination.ts#L148-L150) · [TerminationFields.tsx](../../src/components/labor/TerminationFields.tsx#L125) |

*(Note: `L03-AUD-L2`, warm-cache Turbopack panic monitoring for L06/G04, did not recur during this audit's clean `npm run build`.)*

---

## 4. New Adversarial Findings

### Medium (Blocking — Must Be Resolved Before Approval)

#### `L03-IMPL-M1` — Conflicting fixed monthly ordinary salaries at `endDate` (`terminationBase` vs `vacation.habitualMonthlyRemuneration`) produce a misleading `complete` total
- **Severity:** Medium (blocking — cross-component consistency & misleading complete monetary total)
- **Requirement:** `AUDIT_STANDARD.md` §2.C (cross-component remuneration consistency) · D-06 · [LABOR_L03_PREPARATION.md](../LABOR_L03_PREPARATION.md)
- **Location:** [src/domain/labor/termination.ts](../../src/domain/labor/termination.ts#L95-L100)
- **Prerequisites / Reproduction:** Eligible SHORT case (`2026-01-01 → 2026-08-31`, `asOf = 2026-11-01`, `none-paid`) with `terminationBase = { state: "fixed-monthly", monthly: "30000.00", invariableOrdinaryLookback: "yes" }`, regalía rows `30000.00`/mo, and `vacation.habitualMonthlyRemuneration = { kind: "fixed-monthly", monthly: "50000.00", hasVariablePay: "no" }`. (Reproduced in `l03_probe.ts` `ADV_D1` and live Chromium `l03_browser_probe.mjs` `ADV_D1`.)
- **Expected vs Actual:** Both declarations refer to the exact same employment instance, gross DOP fixed ordinary monthly salary concept, and overlapping civil date (`endDate` is the end of the attested *invariable* lookback and the exit date of the habitual fixed salary). Having two different fixed ordinary monthly rates (`30,000.00` vs `50,000.00`) is mutually contradictory and should invalidate dependent indemnities (`termination-base-contradiction`, preserving vacation or preventing a silent complete sum). **Actual:** `calculateTermination` returns `{ status: "ok", aggregate: { kind: "complete", totalPending: "70776.33" } }`, valuing `notice`/`severance` on `30,000.00` and `vacationProportional` on `50,000.00` (`RD$ 16,785.56`), and the live UI renders `"Total pendiente de los componentes evaluados: RD$ 70,776.33"`.
- **Impact:** Users who mistype one salary field or enter incompatible fixed-pay declarations receive a `"complete"` pending total mixing two mutually impossible salaries on the same date.
- **Evidence:** **Independent** (`l03_probe.ts` + `l03_browser_probe.mjs`).
- **Suggested Fix & Acceptance Test:** In `salaryContradicted` ([termination.ts](../../src/domain/labor/termination.ts#L99-L100)), when `vacation.habitualMonthlyRemuneration.kind === "fixed-monthly"` and `hasVariablePay === "no"` (or any fixed-monthly declaration) and `vacation.habitualMonthlyRemuneration.monthly !== salary`, return `true` (contradicts `invariableOrdinaryLookback === "yes"`, while leaving non-fixed/unknown lookback free to coexist with exit habitual pay). Add unit + E2E tests for both `habitual > salary` and `habitual < salary`, plus confirm `invariableOrdinaryLookback = "no"` still allows differing exit pay.

#### `L03-IMPL-M2` — Form adapter turns `earnings = "unknown"` + `variable = "yes"` into `invalid(earnings-gap)` demanding hidden period inputs
- **Severity:** Medium (blocking — broken UI state / unactionable error)
- **Requirement:** C-L03-03 · L03-AUD-M2.1 · [LABOR_L03_PREPARATION.md](../LABOR_L03_PREPARATION.md)
- **Location:** [src/components/labor/termination-form.ts](../../src/components/labor/termination-form.ts#L100-L122) · [src/domain/labor/termination.ts](../../src/domain/labor/termination.ts#L60-L93)
- **Prerequisites / Reproduction:** In `/calculadoras/prestaciones`, fill an eligible SHORT case, open «Regalía pascual devengada», keep «¿Tienes tus salarios ordinarios devengados en 2026?» = `No puedo confirmarlos` (`earnings = "unknown"`), set «¿Hubo pagos variables sin clasificar como salario ordinario?» = `Sí` (`variable = "yes"`), and click «Calcular prestaciones». (Reproduced in `ADV_F1` in both `l03_probe.ts` and live Chromium.)
- **Expected vs Actual:** `notice` and `severance` should be `invalid(termination-base-contradiction)` (if `fixed = "yes"`), and `christmas` should be `unavailable("unclassified-variable-pay")` (or `christmas-earnings-unknown`). **Actual:** `earningsInput` emits `{ state: "provided", rows: [], hasUnclassifiedVariablePay: "yes" }`, causing `calculateChristmasSalary` Stage I5 to fail with `invalid(earnings-gap)`. The live `Regalía pascual` card renders *"Completa todos los períodos de salario ordinario devengado. Puedes confirmar un período sin salario."* while **`visibleEarningsInputs === 0`** (no period inputs exist in the DOM).
- **Impact:** Misleading, unactionable error state whenever a user without 2026 monthly records truthfully declares unclassified variable pay.
- **Evidence:** **Independent** (`l03_probe.ts` + `l03_browser_probe.mjs`).
- **Suggested Fix & Acceptance Test:** Allow `hasUnclassifiedVariablePay?: Tri` on the `christmas: { state: "unknown" }` variant (or pass a separate variable-pay fact), so `christmasEntitlement` returns `unavailable("unclassified-variable-pay")` (or `christmas-earnings-unknown`) without passing empty `rows: []` to `calculateChristmasSalary`, while `salaryContradicted` still flags `hasUnclassifiedVariablePay === "yes"`. Add unit tests in `labor-termination.test.ts` + new `labor-termination-form.test.ts` + E2E test.

#### `L03-IMPL-M3` — Invalid/unverified payment inputs and invalid vacation habitual salary silently degrade to `unknown` states with misleading `"Resultado actualizado"` live announcement
- **Severity:** Medium (blocking — validation, state integrity, and accessible live-region defect)
- **Requirement:** C-L03-02 · H03 · T06 · [LABOR_L03_PREPARATION.md](../LABOR_L03_PREPARATION.md)
- **Location:** [src/components/labor/termination-form.ts](../../src/components/labor/termination-form.ts#L132) · [L153-L154](../../src/components/labor/termination-form.ts#L153-L154) · [L184-L187](../../src/components/labor/termination-form.ts#L184-L187) · [src/components/labor/TerminationCalculator.tsx](../../src/components/labor/TerminationCalculator.tsx#L92-L102) · [src/components/labor/TerminationResults.tsx](../../src/components/labor/TerminationResults.tsx#L157-L159)
- **Prerequisites / Reproduction:**
  1. Calculate SHORT → set `Indemnización por preaviso` payment to `Recibí un pago parcial`, enter date `2026-08-31`, gross `-500` (or `0`, blank, or leave verification unchecked), set `Auxilio de cesantía` to `No he recibido pagos`, click «Calcular prestaciones». (Reproduced live in `ADV_F3`.)
  2. Enter `-100` (or `0`) in «Remuneración habitual mensual al terminar» (`#l03-habitual`) and click «Calcular prestaciones». (Reproduced in `ADV_F2`.)
- **Expected vs Actual:** Invalid payment entries should invalidate the component (or halt submission with `"Hay datos por corregir."`), and invalid non-blank `#l03-habitual` should be treated as invalid just like `#l03-monthly`. **Actual:**
  1. `attachPayments` hits `continue` on payment errors, leaving `paymentHistory.notice = { state: "unknown" }`. The notice card falsely says *"Falta confirmar los pagos recibidos."* (`balance-unknown / history-unknown`), and `role="status"` announces **`"Resultado actualizado. Subtotal pendiente de componentes calculados: RD$ 16,365.93."`** instead of `"Hay datos por corregir."` (and if all 4 positive SHORT lines have invalid payments, hero displays `RD$ 0.00`).
  2. Non-blank invalid `#l03-habitual` (`-100`, `0`) degrades to `{ kind: "unknown-monthly" }`, making both vacation cards claim *"Falta confirmar la remuneración habitual al terminar el contrato."* instead of showing an invalid state.
- **Impact:** Screen-reader and visual users receive contradictory feedback ("missing confirmation" / "Resultado actualizado") after submitting invalid negative/zero/unverified payment or salary values.
- **Evidence:** **Independent** (`l03_probe.ts` + `l03_browser_probe.mjs`).
- **Suggested Fix & Acceptance Test:** When `attachPayments` records errors for a component (or when any form-level payment error exists), either block payment evaluation with an explicit invalid state or mark affected components invalid and announce `"Hay datos por corregir."` in `role="status"`. For non-blank invalid `draft.habitual`, pass the raw value to Zod (mirroring `draft.monthly`) or emit a component-level invalid state rather than `unknown-monthly`. Add unit and Chromium regressions.

#### `L03-IMPL-M4` — Unmapped domain error paths omit `aria-invalid` and `<InlineError>` on offending credit and vacation-accrual inputs
- **Severity:** Medium (blocking — accessibility & form error association)
- **Requirement:** T06 · WCAG 2.2 AA error identification (`3.3.1`) · [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md)
- **Location:** [src/components/labor/TerminationCalculator.tsx](../../src/components/labor/TerminationCalculator.tsx#L97-L101) · [src/components/labor/TerminationFields.tsx](../../src/components/labor/TerminationFields.tsx#L218-L233) · [src/components/labor/TerminationPayments.tsx](../../src/components/labor/TerminationPayments.tsx#L57-L70)
- **Prerequisites / Reproduction:**
  1. In SHORT, enter a verified `partially-paid` credit on `notice` with gross `20000` (overpayment > `17624.84`) or date `2026-11-15` (after `asOf = 2026-11-01`) and submit. (Reproduced live in `ADV_OVERPAY_PATH`, `ADV_LATE_CREDIT_PATH`.)
  2. In MIX, set acquired vacation usage to `Disfruté una parte`, enter `14` in «Días pendientes verificados» (`#l03-accrual-0-remaining`), and submit. (Reproduced live in `ADV_REMAINING_PATH`.)
- **Expected vs Actual:** Offending inputs should carry `aria-invalid="true"` and an associated `<InlineError>` (`aria-describedby`). **Actual:** Domain emits `paymentHistory.notice` / `credits.0.receivedOn` / `accrualHistory.outstanding.0.usage`, whereas the form reads `payments.notice.0.gross` / `payments.notice.0.receivedOn` / `vacation.accrualHistory.outstanding.0.usage`. In live Chromium, `#l03-credit-notice-0-amount`, `#l03-credit-notice-0-date`, and `#l03-accrual-0-remaining` all remained **`aria-invalid=null`** with no inline error (only prose in the result card).
- **Impact:** Keyboard and assistive-technology users cannot programmatically locate the invalid field on overpayment, post-cutoff receipt date, or out-of-range remaining vacation days.
- **Evidence:** **Independent** (`l03_browser_probe.mjs`).
- **Suggested Fix & Acceptance Test:** Map `accrualHistory.outstanding.*` → `vacation.accrualHistory.outstanding.*` and map `credits.<idx>.(receivedOn|gross)` and `paymentHistory.<key>` back to the corresponding `payments.<key>.<lineIdx>.*` form keys in `TerminationCalculator.tsx` `submit`. Verify `aria-invalid="true"` and `<InlineError>` in Playwright.

### Low (Non-Blocking Observations)

- **`L03-IMPL-L1` (Low — Direct-API edge asymmetries & missing `termination-form.ts` unit suite):**
  - (a) [termination.ts](../../src/domain/labor/termination.ts#L109-L114): `actual.some((row) => row.ordinaryCommissions !== "0.00")` runs before skipping `zeroConfirmed` mismatch rows, creating an asymmetry between `{ ordinary: "35000.00", zeroConfirmed: true }` (`severance` remains `due`, `ADV_D10a`) and `{ ordinary: "0.00", ordinaryCommissions: "500.00", zeroConfirmed: true }` (`severance` becomes `invalid`, `ADV_D10b`).
  - (b) [termination.ts](../../src/domain/labor/termination.ts#L67-L69): non-empty `incompleteCommissionEvidence` invalidates `christmas` with `earnings-gap` even when all `rows` are complete and the entry is out-of-window (`2025-01-01..2025-01-31`, `ADV_D11`).
  - (c) `src/components/labor/termination-form.ts` currently has **0** dedicated unit tests (unlike `christmas-form.ts` which has 14 unit tests), which allowed `L03-IMPL-M2/M3/M4` to slip past Vitest. Recommend adding `tests/unit/labor-termination-form.test.ts` during R1.

---

## 5. Independent Mathematical, Date, and Adversarial Verification

An independent 60-digit Python `Decimal` + exact `Fraction` cross-checked + stdlib `datetime.date`/`calendar` oracle (`l03_oracle.py`, zero application imports) reconciled actual JSON outputs emitted by executing `calculateTermination` and L02 engines via `l03_probe.ts`:

- **Count breakdown (`AUDIT_STANDARD.md` §2.B):**
  - **297/297 executable numeric, date, and state assertions passed (0 failures, `RD$0.00` tolerance)** across 39 probe groups:
    - **Monetary & aggregate reconciliations:** `SHORT` (`64,062.11`), `MIX` (`147,114.98`), `E07` (`519d = 653,378.09`), `H01` (`34,196.18`), `I02` (`18,666.67`), `I04` (`20,400.00`), `I05` (`5,071.34` / `134,561.48`), `I07` (`122,114.98`), `I10` (`30,000.00` / `91,686.95`), `T01` (`47,696.18`), `T02` (partial `0.00` & all-`unavailable`), `T03` (complete `0.00`), `T04` (`8,812.42 + 7,553.50 = 16,365.92` vs 13d `16,365.93`; cap stress `100,000,000 × 519 / 23.83 = 2,177,926,982.79`).
    - **Date & threshold sweeps (56 date-pair executions):** all 37 `B01–B11` pairs plus 19 new adversarial date pairs (`ADV_INIT6M_FEB`, `ADV_REM6M_FEB` 4-day Feb 2026 ambiguity windows; `ADV_EXACT_1Y_DEC31`; `ADV_1DAY_DEC31`; `ADV_6Y_DEC31`; `1992-05-29` promulgation day; `1992-05-28` pre-promulgation exclusion).
    - **Domain adversarial probes passed:** `ADV_D2` (satisfied notice survives contradiction), `ADV_D3` (insufficient notice invalidated by contradiction), `ADV_D4` (`exerciseDate === startDate` below-3m & crossing), `ADV_D5` (pre-exit full-coverage attestation → `receipt-outside-scope`), `ADV_D6` (2026 regalía paid before hire → `receipt-outside-scope`), `ADV_D7a/b` (multi-credit exact full vs null gross), `ADV_D8` (reversed credit target on unknown vacation → `credit-period-mismatch`), `ADV_D9` (post-cutoff credit on zero → `credit-after-assessment` precedes `payment-against-zero`), `ADV_D12` (unknown history on zero resolves `0.00`), plus standalone L02 `calculateChristmasSalary` (`already-paid` on zero preserved) and `calculateVacation` (`10,071.34` preserved).
  - **All 57 approved fixture IDs (`E01–E10`, `B01–B12`, `P01–P09`, `H01–H10`, `I01–I10`, `T01–T06`) + `M1/M2/M3/L1`:** Verified across independent executable probes (above + browser probe) and inspection of [labor-termination.test.ts](../../tests/unit/labor-termination.test.ts) & [labor-l03.spec.ts](../../tests/e2e/labor-l03.spec.ts).

---

## 6. Test Quality and Test-First Assessment

- **Unit suite quality ([labor-termination.test.ts](../../tests/unit/labor-termination.test.ts), 55 tests):** Strong domain coverage; every fixture family (`E01–E10`, `B01–B12`, `P01–P09`, `H01–H07`, `I01–I10`, `T01–T05`) and all preparation audit regressions (`M1`, `M2.1–M2.5`, `M3a/b/c`, `L1`) have meaningful outcome assertions rather than brittle implementation checks.
- **E2E suite quality ([labor-l03.spec.ts](../../tests/e2e/labor-l03.spec.ts), 7 tests):** Covers `I01/T01`, `H08/H09/H10`, `E03/M1`, privacy, keyboard focus, themes, responsive widths, and axe WCAG 2.2 AA.
- **Coverage gaps identified:** No unit tests exist for `src/components/labor/termination-form.ts` (form-to-domain adapter), and no E2E test exercised `earnings="unknown" + variable="yes"`, invalid/unverified payment inputs, overpayment `aria-invalid`, or differing fixed monthly salaries — precisely where `L03-IMPL-M1..M4` occurred.
- **Test-first evidence assessment:**
  - **Independently verifiable:** Acceptance fixtures in [LABOR_L03_FIXTURES.md](../LABOR_L03_FIXTURES.md) predate L03 implementation (verified against prior review [L03_AGY_PREPARATION_REVIEW.md](L03_AGY_PREPARATION_REVIEW.md)).
  - **Claimed, not independently reconstructible:** The implementer's RED→GREEN narrative in [PROGRESS.md](../../PROGRESS.md) (initial Vitest failure before entry point existed and M2 missing-month RED→GREEN transition) cannot be independently reconstructed from Git history because all Stage 04 work is uncommitted on `feat/04-labor` (`HEAD = 553a06e`) and the implementation logs were temporary local evidence at review time.

---

## 7. Executed Quality Gates and Exact Coverage

All gates executed fresh on `2026-12-07` with Node `v26.13.0`, npm `11.20.0`, Python `3.14.4` (zero source modifications):

| Gate | Command | Exit | Exact Result | Evidence Label |
|---|---|---:|---|---|
| Lint | `npm run lint` | 0 | 0 errors, 0 warnings | **Independent** |
| Typecheck | `npm run typecheck` | 0 | 0 errors | **Independent** |
| Full unit suite | `npm run test` | 0 | **18 files, 364/364 passed** (55 in `labor-termination.test.ts`; existing Vite ESM config-loader warning) | **Existing suite** |
| Domain coverage | `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.reporter=text` | 0 | **All `src/domain/**`: 99.24% Stmts · 97.46% Branch · 100% Funcs · 99.76% Lines** (all ≥ 95%) | **Existing suite** |
| Production build | `npm run build` | 0 | Next.js 16.5.0 (Turbopack), compiled in 859ms, **16/16 static routes** (incl. `/calculadoras/prestaciones`), 0 panics | **Independent** |
| Full Chromium E2E | `npm run test:e2e -- --project=chromium --retries=0` | 0 | **75/75 passed** (27.8s, 0 retries) on live production server | **Existing suite** |
| Diff & untracked whitespace | `git diff --check 553a06e` + Python check on 45 untracked files | 0 | 0 tracked diff whitespace issues; 0 untracked whitespace issues | **Independent** |

**Domain coverage breakdown (`src/domain/labor/`):**
- `domain/labor` aggregate: **99.18% Stmts · 97.45% Branch · 100% Funcs · 99.64% Lines**.
- `termination-input.ts`: `100 / 100 / 100 / 100` · `termination-payments.ts`: `100 / 98.85 / 100 / 100` · `termination-indemnities.ts`: `98.90 / 99.00 / 100 / 100` · `termination.ts`: `97.41 / 93.33 / 100 / 98.23` (uncovered: lines 135, 171).

---

## 8. Independent Live Browser, Accessibility, Integration & Privacy Evidence

Executed `l03_browser_probe.mjs` in headless Chromium against the production build (`node scripts/run-next.mjs start --hostname 127.0.0.1 --port 3007`): **29/29 probe assertions passed** + live reproductions of `L03-IMPL-M1..M4`.

- **Core functional UI flows verified (`Independent`):**
  - Catalog navigation (`/calculadoras` → `/calculadoras/prestaciones`), «Rellenar meses completos» regalía fill, H01 mixed payments (two itemized `notice` credits `3000+3000`, `full-coverage-attestation` `severance` displaying `"Completo, monto sin confirmar"`, partial `christmas` `5000`, partial `vacationProportional` `2500`) → complete total **`RD$ 34,196.18`** (`Total pendiente de los componentes evaluados`) and `role="status"` update.
  - D-02 exact 6m boundary (`2026-06-30`) → `Auxilio de cesantía` withheld with `"Seis meses exactos"`, payment inputs suppressed for blocked component, partial subtotal `RD$ 8,812.42`.
  - C-L03-05 insufficient notice (`10d` given) → `N/D` (not `RD$ 0.00`), art. 79 explanation retained, `cesantía` `RD$ 52,874.53` preserved.
  - L1d cross-band notice (`2025-02-01 → 2026-03-01`, exercise `2026-02-01`) → helper text discloses `día anterior al aviso` and result reports threshold crossing.
  - All-unavailable aggregate (`N/D` + all 5 `unresolvedKeys` listed), excluded cause (`despido`), and out-of-coverage date (`2025-12-31`) suppress all monetary amounts.
- **Responsive, themes, visual captures & axe WCAG 2.2 AA (`Independent`):**
  - `320px`, `375px`, `768px`, `1440px` × `light` and `dark` with `prefers-reduced-motion: reduce`: **0px horizontal overflow** across all 8 combinations; **0 serious/critical `axe-core` WCAG 2.2 AA violations**.
  - Visually inspected captured screenshots (`h01-complete-light-1440.png`, `prestaciones-light-320.png`, `prestaciones-dark-1440.png`): clean layout, tabular numbers, clear gross/paid/pending hierarchy, high legibility.
- **Shared consumers verified (`Independent` + `Existing suite`):**
  - Live-checked `/metodologia#prestaciones` (anchor `#prestaciones` verified), `/calculadoras/regalia`, `/calculadoras/vacaciones`, `/calculadoras/salario`, `/simuladores/ofertas` (all load cleanly with 0 console/page errors).
  - Existing 68 non-L03 Chromium E2E tests and 309 non-L03 unit tests all passed (covering L02, payroll, inverse, frequencies, projection, offer comparison, raise simulator, saved scenarios v1, and 2027 block).
  - Consumers not independently probed beyond existing suites: `/simuladores/aumentos`, `/simuladores/proyeccion-anual`, `/mis-simulaciones`, `/calculadoras/neto-a-bruto`, `/calculadoras/frecuencias` (covered by the passing 75/75 Chromium E2E suite; no L03 code modified them).
- **Privacy (`Independent`):**
  - 0 external requests, 0 `POST` requests, 0 console/page errors, 0 `sessionStorage` keys, 0 cookies, `localStorage` contains only `devengo:theme`, no salary/date parameters in URL.

---

## 9. Repository Integrity and Limitations

- **Read-only audit confirmed:** Start and end `git status --short` are identical (15 tracked modified files, 45 untracked files; 0 audit edits, 0 Git writes, 0 dependency or approval changes).
- **Protected-file & historical-review SHA-256 verification (identical start → end AND identical to trusted hashes recorded in [L03_AGY_PREPARATION_REVIEW.md](L03_AGY_PREPARATION_REVIEW.md)):**
  - `docs/reviews/L01_CODEX_REVIEW.md`: `500a2563dec0cd5111c7cfaa72393bc5d67a2bafad181509255270f59402a60b` (matches baseline)
  - `docs/reviews/L01_CODEX_R1_REVIEW.md`: `d100d547a3116a42c307c8eebe7910ee99fcec529f17a18c3435958082becb3b` (matches baseline)
  - `docs/reviews/L01_CODEX_R2_REVIEW.md`: `e73c0f25b3a37ae83d771cb4ca3ddfa4c1852d94d941c45d1570e9bb98621e41` (matches baseline)
  - `docs/reviews/L02_CODEX_REVIEW.md`: `9477b96e8e3bd5c60fe7404606bc302109ad1c008b7842ea35c4611f33e4b1b3` (matches baseline)
  - `docs/reviews/L03_AGY_PREPARATION_REVIEW.md`: `907f86b2e9831a0cb99bcd8231aaae4266ef9ba034c0102b593595deab68526e` (unchanged during audit)
  - `package.json`: `a42c79e7d44b502a7566ed9e78d852a157ec9bc3d1a1824e62bde109ec0e0a2b` (matches baseline)
  - `package-lock.json`: `12d002d49e41a4bec9c566bfbb0d3c47e26ebaf106d47ba660a5f0e3c891c135` (matches baseline)
  - `src/lib/storage/scenario-schema.ts`: `2dc426363d8c428d7e456a30314aaf953d6059c6a05768c3e72e019a148312fd` (matches baseline)
  - G01-R18 files (`Header.tsx`, `ToolCard.tsx`, `globals.css`), all 10 payroll/ISR domain/regulation files, and all 5 L02 domain files (`christmas.ts`, `vacation.ts`, `annual-christmas.ts`, `contracts.ts`, `dates.ts`): unchanged throughout audit.
- **Preserved invariants:** L01, L02 R2, and G01–G03 approvals intact; 2027 payroll block intact; schema v1 explicit saving intact; all **8 remaining L04/L05 blockers** (`C-L04-01..04`, `C-L05-01..04`) plus `D-05` and `D-08` remain isolated and open in [LABOR_L01_EVIDENCE.md](../LABOR_L01_EVIDENCE.md) and [LABOR_L01_CONTRACTS.md](../LABOR_L01_CONTRACTS.md).
- **Limitations (`Not verified`, deferred to L06/G04 per approved plan):**
  - Live parity with Ministerio de Trabajo calculator and SUIR (`D-08`, L06/G04).
  - Manual screen-reader speech, native 200% browser zoom, Firefox, and WebKit (L06/G04).
  - Running `npm run build`, `test:coverage`, and `test:e2e` refreshed gitignored local caches (`.next/`, `coverage/`, `test-results/`).

---

## 10. Evidence Index (Temporary Audit Artifacts Outside Repository)

All independent audit scripts, outputs, and screenshots are stored outside the published repository:

| Artifact | Path | SHA-256 |
|---|---|---|
| Independent domain & form probe | `l03_probe.ts` | `0e015790142033957425d079699445a6a08efe7cc4d76c1fdf3a56a0d3730554` |
| Independent 60-digit Python Decimal/Fraction/date oracle | `l03_oracle.py` | `f2e346a4c425abaad5febaaecd30a497a7224ee426af10afb8e9c39cb3f0f706` |
| Recorded actual domain/form probe JSON | `l03_probe_actuals.json` | `8c15061735d4d17f2682b25c5104461835e5233d9f5dc57d1b404f4dd1e0c66f` |
| Independent live Chromium Playwright probe | `l03_browser_probe.mjs` | `e93355cb378d5d4425b0a5e4ca20ed6d9c3a67827d32ffb42fc17fcfee8f7d20` |
| Live browser probe report JSON | `l03_browser_probe_report.json` | `5b84eae1fc0d024759d49f46b3328d70f1678096ff9d9ec58c84e37c10e2d28f` |
| Screenshot: H01 complete light 1440px | `h01-complete-light-1440.png` | `da03545b83f2d1ec02d9afda5d9e9c2ba821d28e9e1342739db4e149ff94d9a1` |
| Screenshot: light 320px | `prestaciones-light-320.png` | `a7a773ef9a072157e0662d534d7cdf13b3e8febd35c0395852a45e66952903b4` |
| Screenshot: dark 320px | `prestaciones-dark-320.png` | `cca51ae8d602b289dc0ae351728e00ea7f7db963b2dafdcc9ab73c729f733111` |
| Screenshot: light 1440px | `prestaciones-light-1440.png` | `4b51b25f3a1dbc3ebc4ee542dab2d280bd5a4af2079d5792538fba13fcae8901` |
| Screenshot: dark 1440px | `prestaciones-dark-1440.png` | `5d4b9923b44840e12f3921fe399fd76cf3e3de248a27d42a9227ad4c2d123345` |

**Reproduction commands (Node `v26.13.0`, Python `3.14.4`, from repo root):**
- Oracle: run `l03_probe.ts` via Vite `ssrLoadModule` (`@ → ./src`), then `python3 "${DEVENGO_AUDIT_EVIDENCE:?}/l03_oracle.py"` (exit 0, 297/297 assertions).
- Browser probe: `node "${DEVENGO_AUDIT_EVIDENCE:?}/l03_browser_probe.mjs"` after `npm run build` (exit 0, 29/29 checks + live reproductions of `L03-IMPL-M1..M4`).

Stopping here per read-only independent audit scope.
