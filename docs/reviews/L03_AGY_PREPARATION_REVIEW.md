> **Public publication copy.** Machine-local paths and private operational metadata were removed. The original report is retained byte-for-byte in the owner’s private archive and was independently verified against its SHA-256 checksum. The findings, results and historical verdict are preserved. [Evidence availability](../LABOR_G04_ARCHIVE.md). Commands using a `DEVENGO_…_EVIDENCE` variable require access to the corresponding evidence package and its original runtime setup.

Ran check git status and docs directory
Analyzed AGENT_STRATEGY.md:L1-161
Analyzed AUDIT_STANDARD.md:L1-122
Analyzed PROGRESS.md:L1-800
Analyzed PROGRESS.md:L750-969
Analyzed LABOR_L03_PREPARATION.md:L1-153
Analyzed LABOR_L03_FIXTURES.md:L1-135
Ran list root and review documents
Ran capture initial file integrity hashes
Analyzed PLAN.md:L1-21
Analyzed CALCULATION_SPEC.md:L204
Analyzed LABOR_L01_CONTRACTS.md:L1-326
Analyzed 04-labor.md:L1-22
Analyzed CALCULATION_SPEC.md:L140-204
Analyzed LABOR_L01_EVIDENCE.md:L1-280
Analyzed LABOR_L01_FIXTURES.md:L1-288
Analyzed contracts.ts:L1-67
Analyzed dates.ts:L1-77
Analyzed christmas.ts:L1-326
Analyzed vacation.ts:L1-246
Analyzed ChristmasCalculator.tsx:L1-258
Analyzed labor-rules.ts:L1-71
Analyzed labor-sources.ts:L1-110
Analyzed CHANGELOG.md:L1-120
Analyzed L01_CODEX_R1_REVIEW.md:L1-76
Searched "artículo 75" "artículo 76" "artículo 79" "artículo 80" "Código de Trabajo" "Ley 16-92" República Dominicana
Searched "preaviso insuficiente" OR "plazo de preaviso" "artículo 79" "Código de Trabajo" Suprema Corte de Justicia República Dominicana
Searched "Ley 135-11" "artículo 8" "Gaceta Oficial 10621" desahucio República Dominicana
Searching "Ley 187-07" "artículo 1" "artículo 2" "TC/0391/17" OR "Bepensa" "Curiel Sarita" cesantía República Dominicana
Searched poderjudicial.gob.do for "artículo 80" "seis meses" "cinco años" "Código de Trabajo" "B.J." OR "16-92"
Searched poderjudicial.gob.do for "Bepensa" "Curiel Sarita" "187-07" OR "1173" "187-07" "desahucio"
Searched poderjudicial.gob.do for "artículo 79" "insuficiente" "preaviso" "Código de Trabajo" sentencia
Searching "Ley 187-07" "artículo 1" "artículo 2" "2005" "Gaceta Oficial 10429" República Dominicana
Searched "Después de un trabajo continuo no menor de cinco años" OR "mayor de cinco años" "artículo 80" "Código de Trabajo" "23 días"
Searched "Banco Latinoamericano" "Dolores Nieves del Castillo" "1062" OR "26 de mayo de 1999" cesantía
Searched "TC/0391/17" "187-07" Tribunal Constitucional República Dominicana
Searched "reforma laboral" OR "modificación del Código de Trabajo" 2026 promulgada OR Congreso República Dominicana
Searched "artículo 76" "exceda de seis meses y no sea mayor de un año" "artículo 77" "artículo 78" "Código de Trabajo" República Dominicana
Searched "Ley 135-11" "noventa días" OR "90 días" "Disposición Final" "Gaceta Oficial 10621" "9 de junio de 2011"
Searched "otorgue de modo insuficiente" OR "preaviso insuficiente" "días faltantes" OR "totalidad" "artículo 79" "Código de Trabajo" República Dominicana
Searched "artículo 81" "artículo 84" "artículo 85" "artículo 86" "Código de Trabajo" "diez días" "un día de salario" República Dominicana
Searched "artículo 232" "artículo 392" "desahucio" "fuero sindical" "tres meses después del parto" Código de Trabajo República Dominicana
Created l03_oracle.py
Ran run independent Python Decimal L03 oracle
Ran run lint, typecheck, and unit tests · Exited with code 127
Ran run domain test coverage · Exited with code 127
Ran run production build · Exited with code 127
Ran locate Node and npm binary path
Ran list fnm node versions
Analyzed .gitignore:L1-55
Ran run lint, typecheck, and unit tests
Ran run domain test coverage
Ran run production build
Analyzed playwright.config.ts:L1-33
Ran run full Chromium E2E test suite
Created l02_fill_probe.mjs
Ran run independent Chromium Rellenar meses probe · Exited with code 1
Ran check git diff and untracked doc whitespace
Edited l02_fill_probe.mjs
Edited l02_fill_probe.mjs
Ran run independent Chromium Rellenar meses probe · Exited with code 1
Edited l02_fill_probe.mjs
Ran run independent Chromium Rellenar meses probe

Running the independent Chromium probe against the production build to verify keyboard/pointer behavior, partial-month preservation, and layout geometry for «Rellenar meses»; waiting for completion.

Analyzed fill-light-320.png
Analyzed fill-dark-768.png
Ran verify final repository state and file hashes
Analyzed theme.ts:L1-53
Edited l02_fill_probe.mjs
Edited l02_fill_probe.mjs
Ran re-run Chromium Rellenar meses probe with theme key

Waiting for the updated Chromium layout probe (capturing the actual «Rellenar meses» container in light and dark themes) to finish.

Analyzed fill-light-320.png
Analyzed fill-dark-768.png

## 1. Verdict and Recommendation

- **Checkpoint / Scope:** Stage 04 — L03 pre-implementation audit (`docs/LABOR_L03_PREPARATION.md`, `docs/LABOR_L03_FIXTURES.md`) + outstanding L02 R2 production build, full Chromium E2E, and «Rellenar meses» verification.
- **Branch / Baseline:** `feat/04-labor` · HEAD/baseline `553a06e` · Review date: 2026-12-07 (America/Santo_Domingo).
- **Auditor / Mode:** Antigravity (Gemini 4 Neon, High, read-only). Prior involvement: independent L02 R2 audit (`PASS WITH OBSERVATIONS`); no authorship in L03 preparation or L02 implementation.
- **L03 Pre-Implementation Verdict:** **`PASS WITH OBSERVATIONS`**
- **L02 Outstanding Verification Verdict:** **`PASS` (no material regressions)**
- **Explicit L03 Implementation Readiness:** **Conditionally ready — NOT implementation-approved yet.** L03 implementation may start **only after** the owner:
  1. Approves **D-06** (lawful employer *desahucio* scope), the **cesantía portion of D-02** (all four art. 80 boundary exclusions), and retaining the **C-L03-05** insufficient-notice exclusion; and
  2. Adopts mandatory implementation conditions **`L03-AUD-M1`**, **`L03-AUD-M2`**, and **`L03-AUD-M3`** below (comparable to `L02-OBS-01/02`) to close three contract-edge precision gaps without reopening legal research or approved L01/L02 policies.

---

## 2. Closure Matrix (C-L03-01 through C-L03-05)

| ID | Condition | Proposed Closure | Result | Evidence Label | Reference |
|---|---|---|---|---|---|
| **C-L03-01** / D-06 | Prohibited or disputed termination eligibility | Global eligibility gate for confirmed 2026 employer *desahucio*; screens CT art. 75 protections (arts. 26, 232, 392, worker-inherent suspension, vacation) + generic `otherProhibitionOrDispute` (covering Ley 135-11 art. 8 and disputes without collecting medical diagnoses) + Ley 187-07, pre-1992, continuity, completion, art. 77 formalities. Positive or `unknown` suppresses all amounts. | **Closed with observation (`L03-AUD-M1`, `L03-AUD-M3c`)** | **Independent** (statutes + adversarial review) · **Inspection** | [LABOR_L03_PREPARATION.md](../LABOR_L03_PREPARATION.md) · E01–E10 |
| **C-L03-02** | Payment history per component | Four-state `PaymentHistory` per component (`none-paid`, `partially-paid`, `fully-paid`, `unknown`), single in-memory `Credit` pool with unique local IDs, one-to-one active attribution, gross reconciliation, explicit `balance-unknown` (`history-unknown` / `receipt-outside-scope`). | **Closed with observation (`L03-AUD-M2`, `L03-AUD-M3a/b`)** | **Independent** (oracle + adversarial review) · **Inspection** | [LABOR_L03_PREPARATION.md](../LABOR_L03_PREPARATION.md) · H01–H10, I05, I07 |
| **C-L03-03** | Legal zero reasons, completeness and totals | Mandatory typed `ZeroReason` distinguishing statutory zeros (`below-three-months`, `notice-satisfied`, `no-outstanding-acquired-period`, `not-more-than-five-months`, `confirmed-no-ordinary-earnings`) from `rounded-to-cent-zero` and `already-paid`. Fixed 5-component set; derived `complete` / `partial` / `unavailable` balance aggregates. | **Closed with minor naming note (`L03-AUD-L1b`)** | **Independent** (oracle + L02 code cross-check) · **Inspection** | [LABOR_L03_PREPARATION.md](../LABOR_L03_PREPARATION.md) · P01, I03, T01–T06 |
| **C-L03-04** / D-02 | *Cesantía* threshold overlaps | Excludes all four CT art. 80 textual overlaps component by component (`initial-six-months`, `one-year`, `five-years`, `remainder-six-months`) as `blocked(D-02, boundary)`. Preserves approved L02 exact-5-year vacation exclusion. | **Closed (pending owner D-02 decision)** | **Independent** (statute text + oracle) | [LABOR_L03_PREPARATION.md](../LABOR_L03_PREPARATION.md) · B01–B12, I06 |
| **C-L03-05** | Insufficient or partial *preaviso* | Supports omitted and sufficiently granted notice (`verifiedDays ≥ requiredDays` with clean art. 78 terms). Excludes insufficient, interrupted, waived, disputed, and threshold-crossing notice (`insufficient-notice-unverified`, `notice-terms-unverified`, `notice-threshold-crossing`) with `compensableDays: null`. | **Closed with precedence note (`L03-AUD-M3b`, `L03-AUD-L1d`)** | **Independent** (CT art. 79 text + oracle) | [LABOR_L03_PREPARATION.md](../LABOR_L03_PREPARATION.md) · P01–P09 |

---

## 3. Primary-Source Verification & Classification

Independently verified via web searches against primary Dominican authorities and official portals on 2026-12-07 (no L01/L02 approved policies reopened):

| Authority & Pinpoint | Independent Verification | Classification |
|---|---|---|
| **CT (Ley 16-92)**, promulgated 1992-05-29, G.O. 9836 (1992-05-31): **arts. 26, 75, 76, 77, 78, 79, 80, 81, 84, 85, 86, 232, 392** | **Independent:** Confirmed verbatim: (a) **art. 75** bars employer *desahucio* during art. 26 guarantee, suspension inherent to the worker, vacations, gestation through 3 months post-partum (art. 232), and *fuero sindical* (art. 392); (b) **art. 76** sets non-overlapping *preaviso* tiers: 3–6m inclusive = 7d, >6m to ≤1y = 14d, >1y = 28d; (c) **art. 77** written notice + 48h participation to labor authority; (d) **art. 78** contract obligations persist + two paid half-days/week during *preaviso*; (e) **art. 79** requires substitute indemnity *"equivalente a la remuneración que correspondería al trabajador durante los plazos señalados por el artículo 76"* for omitted OR insufficient notice (no shortfall formula in statutory text); (f) **art. 80.1–4** verbatim overlaps at exact 6m (`ni mayor de seis` vs `no menor de seis`), exact 1y (`ni mayor de un año` vs `no menor de un año`), exact 5y (`ni mayor de cinco` vs `no menor de cinco años`), and exact 6m remainder (via referral to ordinales 1–2 for fractions `> 3` months); (g) **art. 81** preserves *cesantía* upon immediate new employment; (h) **art. 84** includes holidays, weekly rest, vacations, and suspensions in continuous service; (i) **art. 85** last-year ordinary-hours average; (j) **art. 86** 10-day payment deadline and 1-day/day late penalty. | **Verified legal requirements** (outside overlaps and art. 79 partial quantification) |
| **Ley 135-11**, art. 8 & Disposición Final Segunda | **Independent:** Promulgated 2011-06-07, published G.O. 10621 on 2011-06-09, effective 90 days after publication (2011-09-07). Art. 8 renders *desahucio* *nulo de pleno derecho* if based on HIV/AIDS status, testing, or refusal. Validates generic prohibited-cause guard without collecting diagnoses. | **Verified legal requirement** |
| **Ley 187-07**, arts. 1–2; **SCJ Pleno No. 2 (2008-08-13, B.J. 1173)**; **TC/0391/17 (2017-07-12)**; **SCJ Tercera Sala No. 32 (2020-02-28, B.J. 1311, *Bepensa v. Curiel Sarita*)** | **Independent:** Confirmed Ley 187-07 (promulgated 2007-08-06, G.O. 10429 of 2007-08-09) gives definitive-settlement effect to annual sums received and accepted through 2005-01-01; upheld by SCJ Pleno (2008) and confirmed res judicata by TC/0391/17; *Bepensa* (2020) confirmed on Poder Judicial index regarding annual advances/settlements. Supports excluding pre-2005-01-01 annual settlements and post-2005 annual advances rather than truncating tenure. | **Verified legal framework**; blanket exclusion of complex histories is a **product scope choice** |
| **SCJ Tercera Cámara No. 67 (1999-05-26, B.J. 1062, *Banco Latinoamericano v. Dolores Nieves del Castillo*)** | **Independent:** Confirmed judgment in B.J. 1062 p. 944 addressing employer substitution, prescription, art. 86 penalty, and >5y tenure; does **not** resolve the exact 6m/1y/5y/6m-remainder overlaps. | **Jurisprudential support** for >5y 23d rate; overlaps remain **unresolved interpretations** |
| **2026 Labor Code Reform Status** | **Independent:** Confirmed no promulgated replacement of Ley 16-92 arts. 75–86 as of 2026-12-07; congressional bills underwent legislative debate/reintroduction without final enactment. Ley 16-92 remains in force for 2026. | **Verified current applicability** (recheck at release/G04) |
| **Ministry of Labor live calculator / guide** | **Not verified:** Live parity with `calculo.mt.gob.do` and SUIR remains unverified (tracked under D-08 for L06/G04). | **Not verified (deferred to L06/G04)** |

**Boundary Classification Summary:**
- **Verified legal requirements:** CT arts. 75, 76, 77, 78, 79 (right to indemnity), 80 (clear interiors + 23d above 5y + >3m remainder rule), 81, 84, 85, 86, 232, 392; Ley 135-11 art. 8; Ley 187-07 cutoff; Reglamento 258-93 art. 14 / Decreto 565-99 (`÷ 23.83` for fixed monthly); L01/L02 tax/TSS exemptions (CT art. 86, CT art. 299 k, Ley 30-26 art. 16 & 33).
- **Unresolved legal interpretations (excluded/blocked):** Exact 6m, 1y, 5y, and 6m-remainder *cesantía* overlaps (D-02); insufficient *preaviso* quantification (shortfall days vs full statutory period under art. 79, C-L03-05); cross-bracket notice reference date (`exerciseDate - 1` vs `endDate`); protections arising during notice.
- **Technical conventions:** LAB-FECHA anchored civil anniversaries + `[adjusted − 1, overflow − 1]` ambiguity window (D-03); 60/40-digit Decimal with per-component `ROUND_HALF_UP` to cents and reconciled sums (D-04); `0 < verifiedDays ≤ (endDate − exerciseDate)` elapsed-day technical bound; ephemeral `employmentKey` + local synthetic `Credit.id`.
- **Product exclusions (D-06):** Non-employer-*desahucio* terminations, non-indefinite/special/public/domestic regimes, pre-1992 service, Ley 187-07 / complex advances, variable pay for *preaviso*/*cesantía*, art. 82/86-penalty/95.3/profit-sharing/ordinary-wage aggregation, and 2027 coverage.

---

## 4. Independent Fixture Reconciliation (57 Acceptance Cases)

An independent 60-digit Python `Decimal` and stdlib civil-date (`datetime.date`, `calendar`) oracle (`l03_oracle.py`, zero application imports) recalculated every monetary, day-count, anniversary, ambiguity-window, and subtotal expectation across the 57 acceptance cases (`E01–E10`, `B01–B12`, `P01–P09`, `H01–H10`, `I01–I10`, `T01–T06`):

- **Result:** **0 discrepancies (RD$0.00 tolerance across all numeric cases; exact day/branch/window match across all date cases).**
- **Key independent reconciliations verified:**
  - **SHORT** (`2026-01-01 → 2026-08-31`, `M = 30,000.00`): `[17,624.84, 16,365.93, 20,000.00, 0.00, 10,071.34]` → total **`64,062.11`**.
  - **MIX** (`2024-02-01 → 2026-10-31`, 28d/55d/10m/14d): `[35,249.69, 69,240.45, 25,000.00, 17,624.84, N/D]` → subtotal **`147,114.98`**; regalía paid (**I07**) → **`122,114.98`**; 8 remaining vac days minus 5,000 (**I05**) → **`5,071.34`**, subtotal **`134,561.48`**.
  - **E07** (`2003-05-01 → 2026-01-31`, 22y 9m clean): `22 × 23 + 13 = 519` days → **`653,378.09`**.
  - **B01–B11** (37 date-pair checks): all preaviso/cesantía brackets, D-02 blocks (`B02 Jun 30`, `B03 Jan 31`, `B04 Jan 31`, `B06 Jul 31`, `B10 Aug 28`), and LAB-FECHA ambiguity windows (`B07 Feb 27–Mar 01`, `B08 Feb 27–28`, `B09 Jun 29–30`) match exactly.
  - **P02/P03/P06/P07/P08**: elapsed-day counts (`28, 29, 27, 10, 11`), P06 threshold crossing (`14` at `2026-01-24` vs `28` at `2026-02-05`; cesantía `21d`), P07 exercise-1 ambiguity (`2026-02-27` in window; cesantía `6d`), P08 balance **`11,624.84`** match.
  - **H01/H02/I02/I03/I04/T01/T04**: H01 total **`34,196.18`**; H02 `16,365.93 − 16,365.92 = 0.01`; I02 **`18,666.67`**; I03 `0.01/12 = 0.00` and `0.01×6/23.83 = 0.00`; I04 **`20,400.00`**; T01 subtotal **`47,696.18`**; T04 `8,812.42 + 7,553.50 = 16,365.92` vs combined 13d `16,365.93`, cap stress `100,000,000 × 519 / 23.83 = 2,177,926,982.79`.
- **Non-monetary / state-machine cases (`E01–E06, E08–E10, B12, P01, P04–P05, P09, H03–H10, I01, I06, I08–I10, T02–T03, T05–T06`):** Verified by contract inspection and cross-checking against existing L02 domain code (`christmas.ts`, `vacation.ts`, `dates.ts`); executable verification belongs to L03 implementation tests.

---

## 5. New Adversarial Counterexamples & Findings

### Medium (Mandatory Implementation Conditions for L03)

#### `L03-AUD-M1` — Vacation range during notice period bypasses `actualVacationRanges` guard
- **Severity:** Medium (mandatory L03 implementation condition)
- **Requirement:** C-L03-01 / CT arts. 75, 78, 177–181; [LABOR_L03_PREPARATION.md](../LABOR_L03_PREPARATION.md)
- **Counterexample / Reproduction:** `startDate = 2024-02-01`, `exerciseDate = 2026-08-01`, `endDate = 2026-08-29`, `notice = { state: "given", verifiedDays: 28, obligationsContinued: "yes", specialArrangement: "no" }`, all `protections = "no"`, `otherProhibitionOrDispute = "no"`, and `actualVacationRanges = [{ from: "2026-08-10", to: "2026-08-24" }]`.
- **Expected vs Actual (in proposed contract):** Line 48 states that protections arising *after exercise during a notice period* are excluded as an unsettled variant, yet line 50 only treats `actualVacationRanges` as affirmative guard evidence when a range covers `exerciseDate`. A range strictly inside `(exerciseDate, endDate]` passes silently if the user answers `otherProhibitionOrDispute = "no"`.
- **Impact:** Engine computes full *cesantía* and `notice-satisfied` despite possessing explicit date evidence of vacation overlapping the notice period.
- **Evidence:** **Independent** (adversarial contract analysis).
- **Required Fix & Acceptance Test:** Any valid `actualVacationRanges` entry overlapping `[exerciseDate, endDate]` (covering `exerciseDate` → `desahucio-without-effect`; overlapping `(exerciseDate, endDate]` → `prohibition-or-dispute`) must trigger the global guard automatically. Add an acceptance test (extending E03) with a vacation range inside `(exerciseDate, endDate]` and `otherProhibitionOrDispute = "no"`.

#### `L03-AUD-M2` — Cross-component variable-pay / salary contradictions & L02 zero-payment edge
- **Severity:** Medium (mandatory L03 implementation condition)
- **Requirement:** C-L03-02, D-06, D-07; [LABOR_L03_PREPARATION.md](../LABOR_L03_PREPARATION.md), [christmas.ts](../../src/domain/labor/christmas.ts#L268-L278)
- **Counterexamples / Reproduction:**
  1. User enters `hasUnclassifiedVariablePay = "yes"` or unconfirmed positive `ordinaryCommissions` in regalía (so regalía returns `unavailable`, not "valid 2026 rows") while attesting `terminationBase.invariableOrdinaryLookback = "yes"`. Line 90 only checks *"positive confirmed ordinary commissions in valid 2026 rows"*, allowing *preaviso*/*cesantía* to calculate on a contradicted fixed-only attestation.
  2. User enters `habitualMonthlyRemuneration.hasVariablePay = "yes"` in L02 vacation inputs while attesting `terminationBase.invariableOrdinaryLookback = "yes"`.
  3. A valid 2026 actual regalía row has `ordinary > terminationBase.monthly` (impossible for an invariable fixed monthly ordinary rate excluding overtime/bonuses).
  4. `accrued = "0.00"` (`confirmed-no-ordinary-earnings` or `rounded-to-cent-zero`) with `paymentHistory.christmas = { state: "fully-paid", creditIds: ["c1"] }`: L02 `calculateChristmasSalary` accepts `{ state: "fully-paid" }` when `accrued === "0.00"` and returns `already-paid`, whereas L03 H06/line 144 requires `invalid` (payment against a verified zero).
  5. `terminationBase = { state: "fixed-monthly", monthly: "0.00", invariableOrdinaryLookback: "yes" }`: schema must explicitly require `monthly > "0.00"` (matching `vacation.ts` `positiveMoney`) so a `"0.00"` salary never produces silent RD$0.00 indemnities.
- **Impact:** Contradictory pay classifications or zero-salary inputs could emit misleading positive or zero indemnities, or bypass H06 via L02 regalía delegation.
- **Evidence:** **Independent** (adversarial cross-check against `src/domain/labor/christmas.ts` & `vacation.ts`).
- **Required Fix & Acceptance Test:** (a) Treat declared variable pay (`hasUnclassifiedVariablePay === "yes"`, unconfirmed positive commissions, or vacation `hasVariablePay === "yes"`) and `row.ordinary > terminationBase.monthly` as contradicting `invariableOrdinaryLookback === "yes"` for positive indemnities; (b) enforce `terminationBase.monthly > "0.00"` at schema level; (c) enforce H06 (`gross === "0.00"` + payment claim → component `invalid`) **before** mapping `fully-paid` to L02 `calculateChristmasSalary`. Add dedicated unit tests for all 5 subcases.

#### `L03-AUD-M3` — Missing schema bounds & deterministic precedence rules in credits, dates, and notice
- **Severity:** Medium (mandatory L03 implementation condition)
- **Requirement:** C-L03-02, C-L03-03, C-L03-05; [LABOR_L03_PREPARATION.md](../LABOR_L03_PREPARATION.md)
- **Counterexamples / Gaps:**
  - **(a) Credit schema & global-vs-component invalidity:** `PaymentHistory` types `partially-paid` and `fully-paid` with `creditIds: string[]` instead of non-empty `[string, ...string[]]` (`min(1)`), permitting empty arrays on unavailable/blocked components. Also, line 142/H04 ("Invalid shared references suppress all amounts. A line for a different period/identity is invalid") vs line 53/143 does not explicitly separate which `Credit.target` errors are **global** `invalid` (duplicate/nonexistent/orphan ID, wrong `employmentKey` or `key`) vs **component** `invalid` (mismatched `from/to` period), nor specify the exact outcome when `vacationAcquired` has an indeterminate period (`accrualHistory.state === "unknown"`) with an attached credit.
  - **(b) Component-level precedence ties:** Contract does not specify deterministic tie-breakers for:
    1. Pre-exit receipt (`receivedOn < endDate`) combined with an **overpayment** (`gross > entitlement`) or attached to a **verified zero** entitlement;
    2. After-cutoff receipt (`receivedOn > asOf`) attached to a **`blocked(D-02)`** or `unavailable` component (should be `invalid`, since line 143 only keeps *structurally valid* claims blocked);
    3. `notice-terms-unverified` vs `insufficient-notice-unverified` when both hold (e.g., 10 days granted AND `obligationsContinued = "no"`);
    4. Component `invalid` (I04 commission contradiction) vs `date-convention-edge` and `blocked(D-02)`;
    5. `notice = { state: "unknown" }` when `exerciseDate - 1` hits `date-convention-edge` while `endDate` is cleanly in a positive bracket (e.g., `2025-11-30`, `exercise = 2026-02-28`, `end = 2026-03-20`).
  - **(c) `priorAnnualSettlements` vs `startDate` consistency:** Contract requires a tri-state when `startDate <= 2005-01-01` and `"not-applicable"` otherwise, but omits the explicit `invalid` rule when callers pass `"not-applicable"` for `startDate <= 2005-01-01` or `"yes"/"no"/"unknown"` for `startDate > 2005-01-01`.
- **Impact:** Implementation ambiguity could produce inconsistent error scopes (global vs component) or allow invalid `creditIds: []` / `priorAnnualSettlements` combinations.
- **Evidence:** **Independent** (adversarial contract review).
- **Required Fix & Acceptance Test:** Enforce `min(1)` on `creditIds`, specify an explicit deterministic precedence table covering (a)–(c) in the L03 domain contract and `CALCULATION_SPEC.md`, and add unit tests for each tie-breaker.

### Low (Non-Blocking Observations)

- **`L03-AUD-L1` (Low — Contract clarity & L02 black-box edge notes):**
  - (a) Enumerate exact TypeScript union string literals for global `unsupported` reasons (e.g., `employment-type`, `contract-type`, `termination-cause`) and `ComponentReason` before coding.
  - (b) In `{ kind: "partial", subtotalPending, includedKeys, unavailableKeys }`, clarify/rename `unavailableKeys` → `unresolvedKeys` (since it includes `blocked`, `balance-unknown`, and component `invalid` keys, not only `unavailable`).
  - (c) When `habitualMonthlyRemuneration` is `unknown`, `calculateVacation` cannot run (its schema requires positive `monthly`); explicitly return `unavailable` for both vacation lines and never inject a dummy salary. Also note the conservative L02 black-box behavior where a proportional `date-convention-edge` (e.g., `2025-07-31 → 2026-02-28` at month 7) marks `vacationAcquired` unavailable as well (safe; no false amount).
  - (d) Using `exerciseDate - 1 day` as the lower comparator in `notice = "given"` conservatively triggers `notice-threshold-crossing` when `exerciseDate` is the exact day after a threshold (e.g., `startDate = 2025-02-01`, `exerciseDate = 2026-02-01`, `endDate = 2026-03-01`: 28d at exercise, 14d at `exerciseDate - 1`). Safe and conservative; document clearly in UI helper text.
- **`L03-AUD-L2` (Low — Non-fatal Turbopack worker panic on warm `.next` cache):**
  - During `npm run build`, Turbopack logged a non-fatal panic (`connect_task: task TaskId 108174 no longer exists`) over the existing `.next` cache before compiling cleanly and exiting 0 (15/15 static routes; 68/68 E2E and 13/13 browser probes passed). Monitor on clean build in L06/G04.

---

## 6. Assessment of Proposed Exclusions

1. **Four CT art. 80 *cesantía* boundaries (exact 6m, 1y, 5y, 6m remainder — D-02):**
   - **Justified & necessary?** **Yes.** Primary statutory text literally overlaps at all four points (`ni mayor de` vs `no menor de`), and no controlling SCJ ruling resolving those exact edges was found. Even though CT Principio VIII favors the worker in doubt, choosing either side in software without official parity or controlling jurisprudence would fabricate legal certainty. Excluding component-by-component (preserving *preaviso*, *regalía*, and *vacaciones* in a named partial subtotal) minimizes disruption and prevents false numbers.
   - **Clearly communicated?** **Yes, conditionally** — requires UI copy explaining *why* the exact boundary is withheld (textual overlap in art. 80), never displaying a split "year-only" payable balance, and directing users to the Ministerio de Trabajo.
2. **Insufficient / partial *preaviso* (C-L03-05):**
   - **Justified & necessary?** **Yes.** CT art. 79 literally ties substitute indemnity to *"los plazos señalados por el artículo 76"* without specifying a shortfall subtraction (`requiredDays − verifiedDays`). Because both full-period and shortfall-day interpretations appear in practice and no controlling primary authority or live Ministry calculation was verified, refusing to guess is strictly necessary.
   - **Clearly communicated?** **Yes** — contract explicitly forbids showing RD$0.00, keeps `compensableDays: null`, and retains explanatory text confirming the statutory right under art. 79.
3. **Cross-bracket notice (`notice-threshold-crossing`) & unitemized/out-of-window receipts (`receipt-outside-scope`):**
   - **Justified & necessary?** **Yes.** Prevents unverified assumptions about threshold timing during notice and prevents net-to-gross guessing or silent offset from combined bank deposits or pre-exit advances. Note `L03-AUD-L1d` so users understand `exerciseDate - 1` conservatism.

---

## 7. Recommended Owner Decisions

1. **Approve D-06** for the proposed L03 scope (lawful 2026 employer *desahucio* in ordinary private nonsectorized indefinite employment, with all prohibited/disputed/special/complex-history variants excluded globally).
2. **Approve the cesantía portion of D-02** retaining all four CT art. 80 overlap exclusions (`initial-six-months`, `one-year`, `five-years`, `remainder-six-months`) as `blocked(D-02, boundary)`.
3. **Confirm retaining the C-L03-05 exclusion** for insufficient, interrupted, waived, and threshold-crossing notice (no shortfall formula).
4. **Adopt `L03-AUD-M1`, `L03-AUD-M2`, and `L03-AUD-M3`** as mandatory implementation and test requirements for L03 (plus `L03-AUD-L1` cleanup), then authorize L03 implementation under Codex / GPT-6.2 Sol High with independent AGY audit upon `READY_FOR_REVIEW`.

---

## 8. Outstanding L02 Checks & Quality Gates

All checks executed fresh on 2026-12-07 with Node `v26.13.0` / npm `11.20.0` against the current working tree (no source modifications):

| Check | Command | Exit | Result | Evidence Label |
|---|---|---:|---|---|
| Lint | `npm run lint` | 0 | 0 errors, 0 warnings | **Independent** |
| Typecheck | `npm run typecheck` | 0 | 0 errors | **Independent** |
| Unit tests | `npm run test` | 0 | **309/309 passed** (17 files; existing Vite ESM config loader warning) | **Existing suite** |
| Domain coverage | `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.reporter=text` | 0 | **99.57%** stmts · **98.25%** branches · **100%** funcs · **100%** lines (`domain/labor`: 99.73 / 98.73 / 100 / 100) | **Existing suite** |
| Production build | `npm run build` | 0 | Next.js 16.5.0 (Turbopack), **15/15 static routes** generated (non-fatal warm-cache Turbopack worker panic logged; see `L03-AUD-L2`) | **Independent** |
| Full Chromium E2E | `npm run test:e2e -- --project=chromium --retries=0` | 0 | **68/68 passed** (25.5s, 0 retries) on live production server | **Existing suite** |
| Independent «Rellenar meses» Chromium probe | `node "${DEVENGO_AUDIT_EVIDENCE:?}/l02_fill_probe.mjs"` against `next start` (`127.0.0.1:3006`) | 0 | **13/13 passed** (see breakdown below) | **Independent** |
| Whitespace check | `git diff --check` + Python check on 6 untracked docs | 0 | 0 diff/whitespace issues on checked files | **Independent** |

### Independent «Rellenar meses» Browser Verification (`l02_fill_probe.mjs`)
- **Keyboard & Pointer:** Empty and invalid (`"abc"`) fill values disable «Rellenar meses». `Tab` from `#regalia-rellenar` moves focus directly to «Rellenar meses»; `Enter`, `Space`, and pointer `click` all invoke the fill handler identically.
- **Partial-month draft preservation:**
  - Mid-month exit (`2026-01-01 → 2026-08-14`, Aug 1–14 draft `14,000.00`): keyboard `Tab+Enter` fills Jan–Jul with `30,000.00`, preserves Aug `14,000.00`, reconciles accrued to **`RD$18,666.67`**; pointer `click` with `36,000` updates Jan–Jul, preserves Aug `14,000.00`, reconciles to **`RD$22,166.67`**.
  - Mid-month start + forecast (`2026-03-16`, cutoff `2026-08-31`, forecast on, Mar 16–31 draft `15,000.00`): fills full actual (Apr–Aug) and full forecast (Sep–Dec) with `30,000.00`, preserves Mar 16–31 `15,000.00`, reconciles accrued **`RD$13,750.00`** / annual **`RD$23,750.00`**.
- **Layout geometry & visual captures (light & dark, 0px horizontal overflow, 0 console/page errors, 0 external requests, no salary in URL/localStorage):**
  - `320px`: input `246×48`, button `246×48` (stacked full-width) — inspected `fill-light-320.png`.
  - `375px`: input `301×48`, button `301×48` (stacked full-width).
  - `768px`: input `514×48`, button `144×48` (side-by-side aligned) — inspected `fill-dark-768.png`.
  - `1440px`: input `273×48`, button `144×48` (side-by-side aligned).
- **Material regressions found:** **None.**

---

## 9. Repository Integrity & Limitations

- **Working tree preserved (read-only audit):** Initial and final `git status --short` are identical (15 tracked modified files, 19 untracked entries; zero audit edits, zero Git writes, zero dependency/approval changes).
- **Protected-file & historical-review SHA-256 hashes (unchanged start → end):**
  - `docs/reviews/L01_CODEX_REVIEW.md`: `500a2563dec0cd5111c7cfaa72393bc5d67a2bafad181509255270f59402a60b`
  - `docs/reviews/L01_CODEX_R1_REVIEW.md`: `d100d547a3116a42c307c8eebe7910ee99fcec529f17a18c3435958082becb3b`
  - `docs/reviews/L01_CODEX_R2_REVIEW.md`: `e73c0f25b3a37ae83d771cb4ca3ddfa4c1852d94d941c45d1570e9bb98621e41`
  - `docs/reviews/L02_CODEX_REVIEW.md`: `9477b96e8e3bd5c60fe7404606bc302109ad1c008b7842ea35c4611f33e4b1b3`
  - `package.json`: `a42c79e7d44b502a7566ed9e78d852a157ec9bc3d1a1824e62bde109ec0e0a2b`
  - `package-lock.json`: `12d002d49e41a4bec9c566bfbb0d3c47e26ebaf106d47ba660a5f0e3c891c135`
  - `src/lib/storage/scenario-schema.ts`: `2dc426363d8c428d7e456a30314aaf953d6059c6a05768c3e72e019a148312fd`
  - All 10 payroll/ISR domain and regulation files (`src/domain/payroll/*.ts`, `src/domain/regulations/payroll-*.ts`, `src/domain/taxes/salary-isr.ts`): hashes identical before and after.
- **Preserved invariants:** Prior approvals (G01–G03, L01, L02 R2), fiscal engine, schema v1, local-only privacy, 2027 payroll block, and all L04–L05 blocking conditions (`C-L04-01..04`, `C-L05-01..04`, `D-05`) remain intact.
- **Limitations (Not Verified / Deferred):**
  - No L03 implementation code or executable L03 tests exist yet (pre-implementation audit).
  - Live parity with Ministerio de Trabajo calculator and SUIR remains unverified (D-08, L06/G04).
  - Manual screen-reader speech, native 200% browser zoom, Firefox, and WebKit remain pending for L06/G04.
  - Note: Running `npm run build`, `npm run test:coverage`, and `npm run test:e2e` refreshed gitignored build/test caches (`.next/`, `coverage/`, `playwright-report/`, `test-results/`).

---

## 10. Evidence Index (Temporary Audit Artifacts Outside Repo)

All independent scripts and browser captures were written outside the published repository:

- **Independent Python Decimal & civil-date oracle:** `l03_oracle.py` · Reproduce: `python3 "${DEVENGO_AUDIT_EVIDENCE:?}/l03_oracle.py"` (exit 0, 0 failures).
- **Independent Chromium «Rellenar meses» probe:** `l02_fill_probe.mjs` · Reproduce against `node scripts/run-next.mjs start --hostname 127.0.0.1 --port 3006` (exit 0, 13/13 passed).
- **Captured «Rellenar meses» screenshots:** `fill-light-320.png`, `fill-dark-320.png`, `fill-light-375.png`, `fill-light-768.png`, `fill-dark-768.png`, `fill-light-1440.png`.

Stopping here for owner decisions on D-06, cesantía D-02, C-L03-05, and L03 implementation authorization.
