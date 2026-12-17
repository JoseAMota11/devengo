# Devengo — L04 Independent Implementation Audit

> **Public publication copy.** Machine-local paths and private operational metadata were removed. The original report is retained byte-for-byte in the owner’s private archive and was independently verified against its SHA-256 checksum. The findings, results and historical verdict are preserved. [Evidence availability](../LABOR_G04_ARCHIVE.md). Commands using a `DEVENGO_…_EVIDENCE` variable require access to the corresponding evidence package and its original runtime setup.

## 1. Executive Verdict

- **Checkpoint / Scope:** Stage 04 — **L04 Implementation Audit** (`L04-A` Working Time & Night Shift, `L04-B` Profit Sharing / *Bonificación*, `L04-C` Paid Overtime Transfer & N04 Direct Integration; `P-L04-01` through `P-L04-04`, `C-L04-01` through `C-L04-04`, `L04-AUD-M1` through `L04-AUD-M4`, `L04-AUD-L1(a–d)`).
- **Repository / Branch / Baseline:** `repository root` · `feat/04-labor` · HEAD `553a06e` (`main` and `origin/main` at `553a06e`) · Review date: `2026-12-17` (`America/Santo_Domingo`).
- **Auditor / Role:** Antigravity (AGY, Gemini 4 Neon, Medium reasoning, read-only on source/Git). Prior involvement: independent L02 R2, L03 preparation, L03 implementation, L03 R1, and L04 preparation audits; zero authorship in L04 implementation or recovery.
- **Verdict:** **`PASS WITH OBSERVATIONS`**
- **Owner Approval Recommendation:** **Recommend owner approval of L04 (`L04-A`, `L04-B`, `L04-C`)** upon completing the concise owner manual checklist in §12.
- **Decisive Reasons:**
  1. **Normative & contract conformance:** All four adopted decisions (`P-L04-01..04`), all four preparation conditions (`C-L04-01..04`), all four mandatory audit conditions (`L04-AUD-M1..M4`), and all four low-severity additions (`L04-AUD-L1(a–d)`) are implemented accurately and verified independently.
  2. **Exact mathematical reconciliation:** Independent execution of the Python `Decimal` (precision 60, `ROUND_HALF_UP`), `Fraction`, and civil-date/time oracles matched **70/70** monetary assertions, **16/16** civil-date/time assertions, **3/3** `Fraction` cross-checks, **7/7** audit-boundary checks, and independent N04 reconciliation (`RD$46,274.45` direct monthly net; `RD$542,292.00` ordinary 2026 annual net; `RD$601,274.65` single actual-month gross) to `RD$0.00` / `0s`.
  3. **All automated quality gates passed independently:** Lint (`0`), typecheck (`0`), full Vitest suite (**482/482 across 25 suites**), domain coverage (**99.20% stmts / 98.07% branch / 100% funcs / 99.75% lines**), dedicated form adapters (**21/21 across 3 suites**, combined **96.41% / 92.27% / 100% / 99.35%**), **default Turbopack production build (18/18 static outputs)**, **webpack production build (18/18 static outputs)**, full Chromium E2E against the fresh Turbopack build (**88/88, 0 retries**), **16/16 independent adversarial Playwright browser probes**, `npm audit` (**0 advisories**), and whitespace checks (`0` issues).
  4. **Zero regressions & intact boundaries:** Hash comparison against `l04-implementation/baseline.sha256` confirms zero unauthorized edits to L01–L03 domain/UI, fiscal engine, schema v1 (`2dc42636…`), dependencies, or historical reviews. Both recovery fixes were independently reproduced and verified in Chromium.
  5. **Non-blocking observations only:** Three low-severity observations (`L04-IMPL-L1..L3`) and explicitly deferred L05/L06/G04 checkpoints do not block L04 approval.

---

## 2. Scope and Methodology

Audited strictly as an independent reviewer per [AGENTS.md](../../AGENTS.md), [AGENT_STRATEGY.md](../../AGENT_STRATEGY.md), and [AUDIT_STANDARD.md](../AUDIT_STANDARD.md):

- **Baseline documentation reviewed:** [PLAN.md](../../PLAN.md), [PROGRESS.md](../../PROGRESS.md), [CHANGELOG.md](../../CHANGELOG.md), [ARCHITECTURE.md](../ARCHITECTURE.md), [CALCULATION_SPEC.md](../CALCULATION_SPEC.md), [TEST_PLAN.md](../TEST_PLAN.md), [LABOR_L01_CONTRACTS.md](../LABOR_L01_CONTRACTS.md), [LABOR_L01_EVIDENCE.md](../LABOR_L01_EVIDENCE.md), [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md), [LABOR_L04_FIXTURES.md](../LABOR_L04_FIXTURES.md), and [L04_AGY_PREPARATION_REVIEW.md](L04_AGY_PREPARATION_REVIEW.md).
- **Source inspection:** Full read of [l04-rules.ts](../../src/domain/regulations/l04-rules.ts), [l04-contracts.ts](../../src/domain/labor/l04-contracts.ts), [working-time.ts](../../src/domain/labor/working-time.ts), [profit-sharing.ts](../../src/domain/labor/profit-sharing.ts), [working-time-form.ts](../../src/components/labor/working-time-form.ts), [profit-sharing-form.ts](../../src/components/labor/profit-sharing-form.ts), [paid-overtime-form.ts](../../src/components/calculators/paid-overtime-form.ts), [WorkingTimeCalculator.tsx](../../src/components/labor/WorkingTimeCalculator.tsx), [ProfitSharingCalculator.tsx](../../src/components/labor/ProfitSharingCalculator.tsx), [PaidOvertimeTransfer.tsx](../../src/components/calculators/PaidOvertimeTransfer.tsx), [L04Fields.tsx](../../src/components/labor/L04Fields.tsx), [SalaryCalculator.tsx](../../src/components/calculators/SalaryCalculator.tsx), [horas-extra/page.tsx](../../src/app/calculadoras/horas-extra/page.tsx), [bonificacion/page.tsx](../../src/app/calculadoras/bonificacion/page.tsx), [metodologia/page.tsx](../../src/app/metodologia/page.tsx), [navigation.ts](../../src/lib/navigation.ts), [labor-l02.spec.ts](../../tests/e2e/labor-l02.spec.ts), and [labor-l04.spec.ts](../../tests/e2e/labor-l04.spec.ts).
- **Evidence inspection & independent execution:** Audited `l04-recovery/` and `l04-implementation/` manifests, tar overlays, logs, and reports; executed all quality gates, mathematical oracles, and a separate 16-case adversarial Playwright browser probe outside the repository.
- **No prior audits reopened:** L01, L02 R2, and L03 R1 remain `APPROVED`; L05 remains `BLOCKED`.

---

## 3. Independent Automated Gate Results

Executed fresh on `2026-12-17` (`Node v26.13.0`, `npm 11.20.0`, `Next.js 16.5.0`, `Vitest 5.1.2`, zero source or config modifications):

| Gate | Exact Command | Exit | Independent Result | Evidence Label |
|---|---|---:|---|---|
| Lint | `npm run lint` | 0 | 0 errors, 0 warnings | **Independent** |
| Typecheck | `npm run typecheck` | 0 | 0 errors (`tsc --noEmit`) | **Independent** |
| Full unit/integration | `npm run test` | 0 | **25 files, 482/482 passed** (pre-existing Vite CJS/ESM notice) | **Existing suite** |
| Domain coverage | `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.reporter=text` | 0 | **99.20% Stmts · 98.07% Branch · 100% Funcs · 99.75% Lines** (gate ≥ 95% met on all four) | **Existing suite** |
| Dedicated L04 adapters | `npm run test:coverage -- tests/unit/labor-l04-work-form.test.ts tests/unit/labor-l04-profit-form.test.ts tests/unit/labor-l04-paid-transfer.test.ts --coverage.include='src/components/labor/working-time-form.ts' --coverage.include='src/components/labor/profit-sharing-form.ts' --coverage.include='src/components/calculators/paid-overtime-form.ts' --coverage.reporter=text` | 0 | **3 suites, 21/21 passed** · Combined **96.41% Stmts · 92.27% Branch · 100% Funcs · 99.35% Lines** (`paid-overtime-form`: 98.43/93.50/100/100; `profit-sharing-form`: 93.93/90.90/100/98.21; `working-time-form`: 96.92/92.77/100/100) | **Existing suite** |
| Production build (Turbopack) | `npm run build` | 0 | **18/18 static outputs** compiled cleanly in `1805ms`, 0 errors, 0 panics | **Independent** |
| Production build (Webpack) | `npm run build -- --webpack` | 0 | **18/18 static outputs** compiled cleanly in `2.1s`, 0 errors | **Independent** |
| Full Chromium E2E | `PLAYWRIGHT_HTML_OUTPUT_DIR=... npm run test:e2e -- --project=chromium --retries=0 --workers=4 --output=...` | 0 | **88/88 passed** (`39.5s`, 0 retries) against fresh **Turbopack** production build, including 6 L04 tests (24 overflow checks at 320/375/768/1440 px, 12 WCAG 2.2 AA axe scans with 0 serious/critical findings, privacy & console-error checks) | **Existing suite** |
| Independent browser probe | `node "${DEVENGO_AUDIT_EVIDENCE:?}/independent-l04-probe.mjs"` | 0 | **16/16 adversarial browser assertions passed** against live Turbopack server (H05/H06/H10/M2, both recovery fixes, B14/B15/M4, I05 cancel/replace, I13 employer switch, I11 route isolation) | **Independent** |
| Decimal & date oracles | Embedded `LABOR_L04_FIXTURES.md` oracle + `audit-boundaries.py` + independent N04/annual Python check | 0 | **70/70** Decimal, **16/16** date/time, **3/3** Fraction, **7/7** audit-boundary, and **2/2** N04/annual reference checks (`RD$46,274.45`, `RD$542,292.00`) matched to `RD$0.00` / `0s` | **Independent** |
| Dependency audit | `npm audit --json --fetch-retries=0` | 0 | **0 advisories** across 570 dependencies (54 prod, 468 dev, 117 optional, 30 peer) | **Independent** |
| Whitespace check | `git diff --check 553a06e` + untracked L04/Stage-04 `.ts/.tsx/.md` scan | 0 | **0 issues** across tracked diff and all untracked source/test/doc files | **Independent** |

---

## 4. Requirement-by-Requirement Traceability Matrix

| Requirement | Implementation Reference | Verification Evidence | Evidence Label | Audit Disposition |
|---|---|---|---|---|
| **P-L04-01 / C-L04-01** — Default 8/44 regime, Sat-noon week, 12 holidays, detailed & preclassified modes, pure night shift | [l04-rules.ts](../../src/domain/regulations/l04-rules.ts#L1-L21), [working-time.ts](../../src/domain/labor/working-time.ts#L70-L365), [working-time-form.ts](../../src/components/labor/working-time-form.ts#L23-L108), [WorkingTimeCalculator.tsx](../../src/components/labor/WorkingTimeCalculator.tsx#L14-L211) | `labor-l04-time.test.ts` (36 tests), `labor-l04-work-form.test.ts` (6 tests), `labor-l04.spec.ts` (A01/M1, H11/H13), independent Playwright probe (recovery fix #1 + preclassified transitions) | **Independent** + **Existing suite** | **Closed** |
| **P-L04-02 / C-L04-02** — Exact-second 68h split (`+35%`/`+100%`) & narrow `ordinary-after-68` exclusion | [working-time.ts](../../src/domain/labor/working-time.ts#L154-L178), [L237-L245](../../src/domain/labor/working-time.ts#L237-L245), [L288-L289](../../src/domain/labor/working-time.ts#L288-L289) | Decimal/Fraction oracle (`H01`–`H10`), `labor-l04-time.test.ts`, independent Playwright probe (`H05` `RD$5,098.62`, `H06` `68:00:01` `RD$5,098.71`, `H10` `ordinary-after-68` clearing stale amount) | **Independent** + **Existing suite** | **Closed** |
| **P-L04-03 / C-L04-03** — Explicit same-employer, same-month N04 direct `paid-overtime` replacement; no annual/other-route leakage | [paid-overtime-form.ts](../../src/components/calculators/paid-overtime-form.ts#L37-L105), [PaidOvertimeTransfer.tsx](../../src/components/calculators/PaidOvertimeTransfer.tsx#L33-L133), [SalaryCalculator.tsx](../../src/components/calculators/SalaryCalculator.tsx#L86-L96), [L231-L285](../../src/components/calculators/SalaryCalculator.tsx#L231-L285), [salario/page.tsx](../../src/app/calculadoras/salario/page.tsx#L7) | `labor-l04-paid-transfer.test.ts` (9 tests), `labor-l04-ui.test.tsx`, `labor-l04.spec.ts` (3 tests), independent Python oracle (`RD$46,274.45` net, `RD$542,292.00` annual), independent Playwright probe (`I05`, `I11`, `I13`) | **Independent** + **Existing suite** | **Closed** |
| **P-L04-04 / C-L04-04** — 2026 bonificación eligibility, `38(a–d)` caps, `38(e)` aggregate, 0.5% worker INFOTEP, 2027 ISR/net `N/D` | [l04-rules.ts](../../src/domain/regulations/l04-rules.ts#L22-L29), [profit-sharing.ts](../../src/domain/labor/profit-sharing.ts#L60-L222), [profit-sharing-form.ts](../../src/components/labor/profit-sharing-form.ts#L28-L109), [ProfitSharingCalculator.tsx](../../src/components/labor/ProfitSharingCalculator.tsx#L70-L210) | `labor-l04-profit.test.ts` (30 tests), `labor-l04-profit-form.test.ts` (6 tests), `labor-l04-ui.test.tsx`, `labor-l04.spec.ts`, Decimal oracle (`B01`–`B17`), independent Playwright probe (`B14`, `B15`, recovery fix #2) | **Independent** + **Existing suite** | **Closed** |
| **L04-AUD-M1** — Full ordinary day required before same-day excess (`schedule-deviation`); partial ordinary day allowed with zero excess | [working-time.ts](../../src/domain/labor/working-time.ts#L234-L236) (`excess > 0 && ordinaryWorked !== plannedSeconds`) | `labor-l04-time.test.ts` (`W01/W03/W04`, `M1` 5h+3h and 1m+5h), `labor-l04.spec.ts` (line 131–134) | **Independent** (inspection + execution) + **Existing suite** | **Closed** |
| **L04-AUD-M2** — Preclassified impossible-profile bounds (`ordinaryAfter68 <= satCap`; `total > 68h => extra35 <= weekdayExtra`) | [working-time.ts](../../src/domain/labor/working-time.ts#L268-L272) | `labor-l04-time.test.ts` (all 3 profiles: `74/30/0/6`, `69/29/0/1` non-working Sat, `70/31/0/2`), independent Playwright probe (`74/30/0/6` → `aria-invalid="true"`) | **Independent** + **Existing suite** | **Closed** |
| **L04-AUD-M3** — Inline volatile N04 transfer lifecycle; full `calculatePayroll` validation (union overflow, malformed commission, unconfirmed incentive); single-use confirmation | [paid-overtime-form.ts](../../src/components/calculators/paid-overtime-form.ts#L70-L104), [PaidOvertimeTransfer.tsx](../../src/components/calculators/PaidOvertimeTransfer.tsx#L40-L89), [SalaryCalculator.tsx](../../src/components/calculators/SalaryCalculator.tsx#L86-L96), [L171-L284](../../src/components/calculators/SalaryCalculator.tsx#L171-L284) | `labor-l04-paid-transfer.test.ts`, `labor-l04-ui.test.tsx`, `labor-l04.spec.ts` (edit-revert staleness, back-nav clear, union overflow `50,000`, malformed commission, unconfirmed incentive), independent Playwright probe (`I05`, `I13`, `I11`) | **Independent** + **Existing suite** | **Closed** |
| **L04-AUD-M4** — Sub-cent positive raw cap (`roundedToZero`), `ongoing-at-close` before `2026-12-31` (`fiscal-close-unconfirmed`) vs eligible early exit `cap-only`, nonpositive profit + known payment date (`payment-date-with-no-profit`) | [profit-sharing.ts](../../src/domain/labor/profit-sharing.ts#L119), [L125-L131](../../src/domain/labor/profit-sharing.ts#L125-L131), [L153](../../src/domain/labor/profit-sharing.ts#L153), [L178](../../src/domain/labor/profit-sharing.ts#L178), [L215-L221](../../src/domain/labor/profit-sharing.ts#L215-L221) | `labor-l04-profit.test.ts` (`B05–B09/M4`, `M4/L1`), `audit-boundaries.py`, independent Playwright probe (loss `-40.00` + `2027-04-01` rejected) | **Independent** + **Existing suite** | **Closed** |
| **L04-AUD-L1(a)** — `roundedToZero` fixtures for overtime (`M=1000, 1s@35% → 0.00`) and INFOTEP (`0.99 → 0.00`, `1.00 → 0.01`) | [working-time.ts](../../src/domain/labor/working-time.ts#L160), [L175](../../src/domain/labor/working-time.ts#L175), [profit-sharing.ts](../../src/domain/labor/profit-sharing.ts#L221) | `labor-l04-time.test.ts`, `labor-l04-profit.test.ts`, `audit-boundaries.py` | **Independent** + **Existing suite** | **Closed** |
| **L04-AUD-L1(b)** — `H13` midnight-ending shift non-overlap precedence (`workOverlap` before `mixed-shift`/`schedule`) | [working-time.ts](../../src/domain/labor/working-time.ts#L336-L356), [LABOR_L04_FIXTURES.md](../LABOR_L04_FIXTURES.md) | `labor-l04-time.test.ts` (`H11–H14/L1`), `labor-l04.spec.ts` (`H11 / H13`) | **Independent** (inspection) + **Existing suite** | **Closed** |
| **L04-AUD-L1(c)** — Full December fixed wage after mid-year raise under `38.b`/`38.c` | [profit-sharing.ts](../../src/domain/labor/profit-sharing.ts#L106-L109), [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md) | `labor-l04-profit.test.ts` (`B21–B26/L1`), `audit-boundaries.py` (`RD$66,093.16`) | **Independent** + **Existing suite** | **Closed** |
| **L04-AUD-L1(d)** — UI disclosures for 51 full covered 2026 weeks and individual bonificación rounding residuals | [WorkingTimeCalculator.tsx](../../src/components/labor/WorkingTimeCalculator.tsx#L207), [ProfitSharingCalculator.tsx](../../src/components/labor/ProfitSharingCalculator.tsx#L203), [metodologia/page.tsx](../../src/app/metodologia/page.tsx#L172-L185) | Verified live in rendered DOM during independent Playwright probe | **Independent** | **Closed** |

---

## 5. Normative Correctness Assessment

- **L04-A (Working time & night shift):**
  - 8/44 template requires explicit user confirmation (`scheduleConfirmed`) and resets confirmation on any edit or week change ([WorkingTimeCalculator.tsx](../../src/components/labor/WorkingTimeCalculator.tsx#L114-L116), [L158-L175](../../src/components/labor/WorkingTimeCalculator.tsx#L158-L175)).
  - Exact-second arithmetic (`LaborDecimal` precision 60, `ROUND_HALF_UP`) separates `ordinaryRateEquivalent`, `premium` (reconciled residual), and `grossAdditional` across `35%` and `100%` bands, keeping ordinary salary separate and disclosing `quarterlyLimit: "not-assessed"`.
  - Midnight-crossing night shifts evaluate `workOverlap` (`weekly-rest-work` → `holiday-work` → `local-nonworking-day`) before `mixed-shift`/`night-overtime`; a shift ending at `00:00` of a holiday does not overlap that holiday.
  - **Recovery fix #1 assessment:** [working-time-form.ts](../../src/components/labor/working-time-form.ts#L37) (`canonicalSalaryAmount(draft.mode === "no-night" ? "" : draft.salary)`) cleanly strips the hidden salary input in `no-night` mode, matching `working-time.ts` (which does not require `salary` for `confirmed-zero(no-night-work)`). Independently verified in Chromium: entering `"not-a-wage"` in another mode and switching to `no-night` succeeds with `"Sin trabajo nocturno confirmado."`.
- **L04-B (Profit sharing / *Bonificación*):**
  - Enforces 2026 calendar-year fiscal overlap, indefinite continuous employment, CT art. 226 exemptions (`free-zone`, agricultural capital `≤ RD$1,000,000.00`, 3-year startup sectors), `38(a–d)` cap selection with `partial-exercise-38b` exclusion, and `38(e)` company aggregate consistency using 60-digit `LaborDecimal` (never JS `Number`) for up to 18-digit corporate amounts.
  - Sub-cent positive raw cap (`roundedToZero: true`) and zero-cap aggregate census (`count = 0`, `sumOfCaps = "0.00"`) avoid division by zero and return calculated rounded zeros cleanly.
  - Statutory payment window (`2027-03-31..2027-04-30`), separate 0.5% worker INFOTEP (and `N/D` for 2028+ actual payment), and **`N/D` (`payment-year-coverage`) for 2027 ISR and net** are strictly preserved across all paths, including confirmed loss/zero profit.
  - **Recovery fix #2 assessment:** [ProfitSharingCalculator.tsx](../../src/components/labor/ProfitSharingCalculator.tsx#L102-L110) checks whether form-level syntax errors are confined strictly to `aggregateFields` (`sumOfCaps`, `subjectCap`, `count`, `aggregateRecord`); if so, it evaluates the cap with `aggregateMode: "unknown"` and stores `{ status: "invalid-aggregate", cap: capOnly.cap }`, which suppresses gross/INFOTEP/ISR/net while displaying the independently verified cap and focusing the invalid aggregate field. Independently verified in Chromium (`RD$56,651.28` cap preserved, `RD$22,660.51` gross and `RD$113.30` INFOTEP suppressed).
- **L04-C (Paid overtime transfer):**
  - Strictly scoped to `/calculadoras/salario` (`allowPaidOvertimeTransfer` passed only in [salario/page.tsx](../../src/app/calculadoras/salario/page.tsx#L7)). Confirmed absent on `/`, `/calculadoras/neto-a-bruto`, `/simuladores/ofertas`, and `/simuladores/proyeccion-anual`.
  - Pre-mutation validation runs full `calculatePayroll` on both active and prospective drafts, preserving `sectorMinimum`, `commission`, `performance-incentive`, `union-dues`, and checkboxes, and mutates only `paid-overtime` on explicit acceptance.
  - Independently reproduced reference outcomes:
    - Direct monthly net (`M = RD$50,000.00`, `paid-overtime = RD$1,274.65`, Feb 2026): **`RD$46,274.45`** (gross `51,274.65`, AFP `1,435.00`, SFS `1,520.00`, ISR base `48,319.65`, ISR `2,045.20`).
    - Ordinary 2026 annual projection (`M = RD$50,000.00`, 12 months): **`RD$542,292.00`** (`12 × RD$45,191.00`), completely uncontaminated by confirmed monthly paid overtime.
    - 2027 payroll remains unavailable (`"El horizonte no incluye meses con nómina verificada."`).

---

## 6. Integration and Regression Assessment

Hash verification against `l04-implementation/baseline.sha256` proves that **only 11 pre-existing files** changed during L04 implementation and recovery:

- **Unchanged since L04 start (zero regressions introduced by L04):** [DateInput.tsx](../../src/components/calculators/DateInput.tsx), [SalaryProjection.tsx](../../src/components/calculators/SalaryProjection.tsx), [SaveScenario.tsx](../../src/components/scenarios/SaveScenario.tsx), [OfferResults.tsx](../../src/components/simulators/OfferResults.tsx), [OfferSimulator.tsx](../../src/components/simulators/OfferSimulator.tsx), [compare-offers.ts](../../src/domain/simulations/compare-offers.ts), [scenario-schema.ts](../../src/lib/storage/scenario-schema.ts) (`2dc42636…`), `src/domain/payroll/*`, `src/domain/taxes/*`, `src/domain/labor/{christmas,vacation,termination*,annual-christmas}.ts`, `package.json`, `package-lock.json`, and all 8 historical reviews under `docs/reviews/`. (Their tracked diffs vs `553a06e` belong exclusively to approved L02/L03 work.)
- **Changed during L04 and audited:**
  - [SalaryCalculator.tsx](../../src/components/calculators/SalaryCalculator.tsx): Adds opt-in `allowPaidOvertimeTransfer` (default `false`), `transferRevision`, `transferReset`, `importedMonth`, and `transferNotice`. Preserves manual `paid-overtime` entries, relinquishes import provenance only when canonical value changes (surviving blur formatting), clears imported slot on month/employer switch, and excludes receipt metadata from `SaveScenario`.
  - [salario/page.tsx](../../src/app/calculadoras/salario/page.tsx), [calculadoras/page.tsx](../../src/app/calculadoras/page.tsx), [navigation.ts](../../src/lib/navigation.ts), [metodologia/page.tsx](../../src/app/metodologia/page.tsx): Enable L04 routes, catalog cards, and methodology disclosures without breaking existing routes or anchors.
  - [labor-l02.spec.ts](../../tests/e2e/labor-l02.spec.ts#L51-L52): Pure Playwright strict-mode selector disambiguation (`p:not([role='status'])`) to distinguish visible feedback from its `sr-only` live-region copy; zero L02 application change.
  - **Regression suite:** All existing unit tests (482/482) and Chromium E2E tests (88/88, covering G01, G02/N04/N05, G03/S01–S05, L02, L03, and L04) passed with zero retries.

---

## 7. RED/GREEN Evidence Integrity Assessment

- **Distinction between historical and reconstructed evidence:**
  - The historical archive (`l04-implementation/`) retained its original assertion logs (`2026-12-08`) and replay overlays (`{a,b,c}-red-replay.tar`), but lacked its referenced `SHA256SUMS` and `session-inventory.txt` at recovery start after the implementation run was interrupted.
  - During recovery (`l04-recovery/`), Codex transparently documented this gap in `l04-recovery/README.md` (audit evidence), explicitly stating that the recovery manifests *"attest to the files as observed in this session. They do not establish the date or sequence of historical runs."*
- **Independent verification of overlays & checksums:**
  - Inspected `l04-implementation/{a,b,c}-red-replay.tar`: confirmed provisional entry points return `{ status: "unimplemented" }` (reaching test assertions cleanly without syntax/import failures), matching the reported reconstructed counts (**A: 41 RED / 41 GREEN**, **B: 36 RED / 36 GREEN**, **C: 9 RED / 9 GREEN**).
  - Inspected `l04-recovery/fixes-red-replay.tar`: extracted both pre-fix source files (`working-time-form.ts`: `349cb23c…`; `ProfitSharingCalculator.tsx`: `6e6acacc…`) and confirmed byte-for-byte SHA-256 identity with `l04-recovery/initial-files.sha256`. Both new regression assertions fail on the pre-fix code and pass on the current tree.
  - Verified archive integrity independently: `l04-recovery/SHA256SUMS` (**75/75 OK**), `l04-implementation/SHA256SUMS` (**OK**), and `l03-r1-evidence/SHA256SUMS` (**60/60 OK**).
  - Confirmed `l04-recovery/report/index.html` (833 KB) and all 12 light/dark Chromium captures (`375px` & `1440px` across `bonificacion`, `horas-extra`, `salario`) are present and hashed.
- **Compliance determination:** Reconstructed evidence meets [AUDIT_STANDARD.md](../AUDIT_STANDARD.md) because provenance is stated honestly without misrepresenting current checksums as historical timestamps, and all current behavior has been independently re-verified. Recorded as low-severity observation **`L04-IMPL-L1`**.

---

## 8. Turbopack Limitation Classification

- **Classification:** **1. Environmental restriction** (Codex sandbox loopback-socket block on the Geist CSS worker port bind: `Operation not permitted`).
- **Not a reproducible application defect. Not an unresolved release blocker.**
- **Independent proof:** In this environment, default `npm run build` (Next.js 16.5.0 Turbopack, zero config changes) compiled cleanly in `1805ms`, produced **18/18 static outputs** with zero errors or panics, and served all **88/88 Chromium E2E tests** (0 retries) plus **16/16 independent adversarial Playwright probes**. Webpack (`npm run build -- --webpack`) also succeeded with **18/18 static outputs** in `2.1s`.

---

## 9. Findings Categorized by Severity

**Critical:** None.  
**High:** None.  
**Medium:** None.

### Low Findings / Observations (Non-Blocking)

| ID | Severity | Requirement / Location | Evidence, Impact & Disposition |
|---|---|---|---|
| **L04-IMPL-L1** | **Low** | Evidence provenance · `l04-recovery/README.md` (audit evidence) & `l04-implementation/` | Original `l04-implementation/` archive was missing its `SHA256SUMS` and `session-inventory.txt` after the interruption. Recovery transparently reconstructed replays and sealed observed files with new checksums. No impact on code correctness; non-blocking. |
| **L04-IMPL-L2** | **Low** | Test coverage · [working-time-form.ts](../../src/components/labor/working-time-form.ts#L101-L113), [profit-sharing-form.ts](../../src/components/labor/profit-sharing-form.ts#L71), [paid-overtime-form.ts](../../src/components/calculators/paid-overtime-form.ts#L42-L103) | Domain coverage meets the ≥95% gate on all metrics (`99.20%` / `98.07%` / `100%` / `99.75%`), while adapter-only branch coverage is `92.27%` combined due to minor defensive/fallback branches. Non-blocking; optional cleanup in L06. |
| **L04-IMPL-L3** | **Low** | Handoff summary sync · [PROGRESS.md](../../PROGRESS.md), [L14](../../PROGRESS.md) | Top status table and summary paragraph still state `final gate BLOCKED on build/Chromium`, whereas the recovery handoff section ([PROGRESS.md](../../PROGRESS.md)) accurately states `READY_FOR_REVIEW` with 88/88 Chromium passes. Update when recording owner approval. |

---

## 10. Deferred Checkpoints and Release Implications

Automated WCAG 2.2 AA axe scans (12 scans across L04 routes, 0 serious/critical findings) and 24 responsive overflow checks (320/375/768/1440 px) verify DOM/layout hygiene but **do not substitute for native assistive technology verification**. The following items remain open at their documented checkpoints:

- **L05 (BLOCKED):** `C-L05-01` through `C-L05-04`, `D-05`.
- **L06 / G04 / Release:** `D-08`, live official Ministerio de Trabajo (`calculo.mt.gob.do`) / SUIR parity, native screen-reader speech verification (Narrator/NVDA/VoiceOver), native 200% browser zoom, Firefox and WebKit cross-browser checks, and stage-wide regression/accessibility closure.
- **2027 fiscal block:** Remains strictly enforced across payroll, annual projection, and bonificación ISR/net.

---

## 11. Required Remediation

**None required to clear L04.** No Critical, High, or Medium defects were found. Optional low-priority housekeeping (`L04-IMPL-L3` top-of-file `PROGRESS.md` summary line) can be updated by the owner alongside L04 approval, and `L04-IMPL-L2` may be optionally tightened during L06.

---

## 12. Owner Approval Prerequisites

Before marking L04 `APPROVED` in `PROGRESS.md` and managing Git:

1. **Visual & responsive spot-check (optional if satisfied with saved captures):** Review the light/dark desktop (`1440px`) and mobile (`375px`) captures in the L04 recovery browser evidence (or run locally on `/calculadoras/horas-extra`, `/calculadoras/bonificacion`, `/calculadoras/salario`).
2. **Confirm acceptance of low-severity observations:** Acknowledge `L04-IMPL-L1` (reconstructed RED/GREEN provenance), `L04-IMPL-L2` (adapter branch coverage), and `L04-IMPL-L3` (`PROGRESS.md` top summary sync).
3. **Confirm preserved deferrals:** Keep `C-L05-01..04`, `D-05`, `D-08`, official Ministerio/SUIR parity, native screen-reader speech, native 200% zoom, and Firefox/WebKit assigned to L05/L06/G04.
4. **Archive decision:** Decide whether to retain `l04-recovery/` and the temporary AGY audit artifacts (`l04-audit/`) in an owner-controlled archive outside tracked source.

---

## 13. Final Git Status and Evidence Index

- **Read-only audit verified:** Zero source files, contracts, tests, dependencies, or historical reviews were modified; zero Git writes (`add`, `commit`, `push`, `reset`, `stash`) were performed. The only file written inside the repository is this authorized audit deliverable: `docs/reviews/L04_AGY_IMPLEMENTATION_REVIEW.md`.
- **Protected-file SHA-256 hashes (unchanged throughout audit, matching trusted baselines):**
  - `package.json`: `a42c79e7d44b512a7566ed9e78d852a157ec9bc3d1a1824e62bde109ec0e0a2b`
  - `package-lock.json`: `12d002d49e41a4bec9c566bfbb0d3c47e26ebaf106d47ba660a5f0e3c891c135`
  - `src/lib/storage/scenario-schema.ts`: `2dc426363d8c428d7e456a30314aaf953d6059c6a05768c3e72e019a148312fd`
  - `docs/reviews/L04_AGY_PREPARATION_REVIEW.md`: `06edb6df6238dbfa224bf3837c3890eba132fe434017b4ddbd2aaa70b2ea1ab6`
  - All L01–L03 historical reviews (`L01_CODEX_REVIEW.md` through `L03_AGY_R1_REVIEW.md`) matched their previously recorded trusted SHA-256 hashes identically.
- **Final Git state:** Branch `feat/04-labor` · HEAD `553a06e` · **18 modified tracked files**, **72 untracked files** (71 pre-existing + this review `docs/reviews/L04_AGY_IMPLEMENTATION_REVIEW.md`), nothing staged.
- **Temporary Independent Audit Evidence Index** (private audit evidence):
  - `initial-git-status.txt` & `initial-protected.sha256`
  - `independent-l04-probe.mjs` & `independent-l04-probe.json` (16/16 PASS)
  - `playwright-report/` & `playwright-output/` (88/88 PASS on Turbopack build)
  - `tar-inspect/` & `tar-abc/` (replay overlay hash/stub verification)
