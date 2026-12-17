> **Public publication copy.** Machine-local paths and private operational metadata were removed. The original report is retained byte-for-byte in the owner’s private archive and was independently verified against its SHA-256 checksum. The findings, results and historical verdict are preserved. [Evidence availability](../LABOR_G04_ARCHIVE.md).

Analyzed PROGRESS.md:L970-997
Analyzed README.md:L1-54
Analyzed SHA256SUMS:L1-60
Ran check git status and protected-file hashes
Analyzed termination-input.ts:L1-80
Analyzed termination.ts:L1-228
Analyzed termination-form.ts:L1-275
Analyzed TerminationCalculator.tsx:L1-143
Analyzed TerminationFields.tsx:L1-328
Analyzed TerminationPayments.tsx:L1-96
Analyzed TerminationResults.tsx:L1-206
Analyzed labor-termination-form.test.ts:L1-187
Ran verify SHA256SUMS manifest in l03-r1-evidence
Ran inspect RED and GREEN log headers and summaries
Ran verify RED log failure causes are genuine assertion failures
Created l03_r1_probe.ts
Ran execute independent R1 domain and adapter probe
Ran run lint, typecheck, and full unit tests
Ran run domain test coverage
Ran run termination-form adapter coverage
Ran run git diff whitespace checks
Ran run production build
Ran run full Chromium E2E suite with zero retries
Created l03_r1_browser_probe.mjs

Running the full Chromium E2E suite (`--project=chromium --retries=0`); waiting for completion before launching the independent M1–M4 live Chromium probe.

Ran run independent R1 live Chromium probe for M1-M4
Analyzed m3-invalid-payment-1440.png
Analyzed m4-collapsed-vacation-error-1440.png
Ran verify final git status and protected-file hashes
Ran generate SHA-256 manifest of R1 independent audit artifacts

## 1. Verdict and Owner Approval Recommendation

- **Checkpoint / Scope:** Stage 04 — **L03 R1 focused closure review** (`L03-IMPL-M1` through `L03-IMPL-M4` and `L03-IMPL-L1`).
- **Branch / Baseline:** `feat/04-labor` · HEAD and baseline `553a06e` · Review date: `2026-12-07` (`America/Santo_Domingo`).
- **Auditor / Mode:** Antigravity (Gemini 4 Neon, Medium, read-only). Prior involvement: independent L02 R2, L03 preparation, and L03 initial implementation audits; zero authorship in L03 implementation or R1 remediation.
- **Verdict:** **`PASS WITH OBSERVATIONS`**
- **Explicit Owner Approval Recommendation:** **Recommend marking L03 `APPROVED`.** All four blocking Medium defects (`L03-IMPL-M1..M4`) and all three subcases of `L03-IMPL-L1` are independently verified **closed**, all 7 quality gates pass cleanly (391/391 unit tests, 82/82 Chromium E2E with 0 retries, domain coverage ≥ 97.82% across all four metrics, 16/16 static outputs), and zero new material regressions were found. Remaining observations are non-blocking: the already-deferred L06/G04 verification items (`D-08` official Ministerio/SUIR parity, manual screen-reader speech, native 200% zoom, Firefox/WebKit) plus minor low-risk uncovered fallback branches in `termination-form.ts`.

---

## 2. Closure Matrix (`L03-IMPL-M1` through `L03-IMPL-M4` and `L03-IMPL-L1`)

| Finding / Subcase | Verification Scope | Result | Evidence Label | Reference |
|---|---|---|---|---|
| **L03-IMPL-M1** — Higher & lower contradictory fixed salaries | `50000.00` and `20000.00` habitual vs `30000.00` fixed invariable lookback → `notice` & `severance` `invalid(termination-base-contradiction)`; `vacationProportional` valued (`16785.56` / `6714.23`); aggregate `partial` (never `complete`) | **Closed** | **Independent** (`l03_r1_probe.ts` + live Chromium) · **Existing suite** | [termination.ts](../../src/domain/labor/termination.ts#L109-L112) |
| **L03-IMPL-M1** — Equivalent normalized values | `"RD$ 30,000.0"` vs `"030000"` normalize to `"30000.00"` → no contradiction, `complete` total `64062.11` | **Closed** | **Independent** (adapter + domain + live Chromium) | [termination-form.ts](../../src/components/labor/termination-form.ts#L140-L141) |
| **L03-IMPL-M1** — Non-fixed / unknown base & statutory zeros | `invariableOrdinaryLookback="no"` and `terminationBase="unknown"` coexist with `50000.00` habitual; `< 3m` and `notice-satisfied` statutory zeros survive contradiction | **Closed** | **Independent** (`l03_r1_probe.ts`) · **Existing suite** | [termination.ts](../../src/domain/labor/termination.ts#L105-L112) · [termination-indemnities.ts](../../src/domain/labor/termination-indemnities.ts#L46-L54) |
| **L03-IMPL-M2** — Unknown earnings + unclassified variable pay | `christmas: { state: "unknown", hasUnclassifiedVariablePay: "yes" }` (no `rows` property) → regalía `unavailable("unclassified-variable-pay")`, indemnities `invalid(termination-base-contradiction)`, 0 hidden earnings inputs demanded | **Closed** | **Independent** (`l03_r1_probe.ts` + live Chromium) · **Existing suite** | [termination-input.ts](../../src/domain/labor/termination-input.ts#L55) · [termination.ts](../../src/domain/labor/termination.ts#L70-L73) · [termination-form.ts](../../src/components/labor/termination-form.ts#L112-L113) |
| **L03-IMPL-M3** — Invalid payments & habitual salary | Negative (`-500`), zero (`0`), blank, malformed (`10.123`, `abc`), unverified payments and invalid habitual (`-100`, `0`, `abc`) return `null` from adapter, clear stale totals, announce `"Hay datos por corregir."`; valid single verified full attestation without amount (`gross: null`) accepted; clean recovery on correction | **Closed** | **Independent** (`l03_r1_probe.ts` + live Chromium) · **Existing suite** | [termination-form.ts](../../src/components/labor/termination-form.ts#L141) · [L185-L214](../../src/components/labor/termination-form.ts#L185-L214) · [TerminationCalculator.tsx](../../src/components/labor/TerminationCalculator.tsx#L103-L118) · [TerminationResults.tsx](../../src/components/labor/TerminationResults.tsx#L159-L164) |
| **L03-IMPL-M4** — Domain error-path mapping & accessibility | Overpayment (single & multi-row sum), post-cutoff receipt date, invalid remaining vacation days (`14`), reordered/removed credit rows, and omitted earnings rows map via credit ID / template index to visible `<InlineError>`, `aria-invalid="true"`, and `aria-describedby`; collapsed `<details>` auto-opens via `useLayoutEffect`; errors clear cleanly after correction | **Closed** | **Independent** (`l03_r1_probe.ts` + live Chromium) · **Existing suite** | [termination-form.ts](../../src/components/labor/termination-form.ts#L216-L275) · [TerminationCalculator.tsx](../../src/components/labor/TerminationCalculator.tsx#L40-L45) · [TerminationPayments.tsx](../../src/components/labor/TerminationPayments.tsx#L56-L79) |
| **L03-IMPL-L1(a–c)** — Edge asymmetries & adapter unit suite | Zero-confirmation mismatch excluded for both `ordinary` and `ordinaryCommissions`; `incompleteCommissionEvidence` gated by `actualEarningsInterval` (applicable vs out-of-window/reversed); dedicated 19-test `labor-termination-form.test.ts` added | **Closed** | **Independent** (`l03_r1_probe.ts`) · **Existing suite** | [termination.ts](../../src/domain/labor/termination.ts#L60-L79) · [L116-L121](../../src/domain/labor/termination.ts#L116-L121) · [labor-termination-form.test.ts](../../tests/unit/labor-termination-form.test.ts) |

---

## 3. New Adversarial Findings

**None.** Additional focused counterexamples tested in `l03_r1_probe.ts` (16/16 passed) and `l03_r1_browser_probe.mjs` (24/24 passed) all behaved safely:
- Equal fixed salary (`30000.00`) + `hasVariablePay: "unknown"` on vacation: indemnities stay `due` while vacation cleanly returns `unavailable("variable-pay")`.
- Simultaneous invalid core field (`habitual: "-100"`) + missing regalía row: adapter returns `null` AND surfaces both field errors simultaneously.
- Omitted Jan–Jun earnings rows with unconfirmed zero in Jul (`rows.0` in submitted array): maps accurately to `christmas.rows.6.zeroConfirmed`.
- Standalone L02 `calculateChristmasSalary` (`already-paid` on zero) and `calculateVacation` (`10071.34`) verified unchanged.

---

## 4. Test-First (RED/GREEN) Evidence Assessment

- **Archive integrity (`Independent`):** `sha256sum --quiet -c SHA256SUMS` inside the L03 R1 evidence package exited `0` — **60/60 manifest hashes verified**.
- **Log inspection (`Inspection` of recorded logs, not replayed in a separate overlay):**
  - `red-unit.log` (20 failed / 58 passed, exit 1) and `green-unit.log` (78 passed, exit 0) ran the exact same command (`npm run test -- tests/unit/labor-termination.test.ts tests/unit/labor-termination-form.test.ts`). All RED failures are genuine `AssertionError`s targeting M1–M4 and L1 (no compilation or environment failures).
  - `red-chromium.log` (6 failed, exit 1) and `green-chromium.log` (6 passed, exit 0) ran the exact same command (`--grep L03-IMPL`). All 6 RED failures are genuine Playwright `expect(...)` assertion failures on M1–M4.
  - Supplemental follow-up logs (`red/green-commission-unit.log`, `red/green-earnings-path.log`) show genuine single-test RED→GREEN transitions.
- **Retention note:** The L03 R1 evidence package contains reproduction instructions and tar overlays outside the published repository.

---

## 5. Adapter Coverage Risk Assessment (`src/components/labor/termination-form.ts`)

Isolated run (`npm run test:coverage -- tests/unit/labor-termination-form.test.ts --coverage.include=src/components/labor/termination-form.ts --coverage.reporter=text`): **87.41% Stmts · 75.49% Branch · 92.30% Funcs · 96.55% Lines** (uncovered lines: `249, 272-274`).

- **Uncovered lines/branches reviewed:**
  - Line `249` (`accrual-period-mismatch` fallback returning `[accrualStart, accrualEnd]`): low-risk defensive path; `accrual-dates-reversed` and `remaining-days-out-of-range` are unit-tested.
  - Lines `272–274` (`notice` → `notice.verifiedDays`, `assessment.endDate` → `endDate`, default `[path]`): low-risk path pass-throughs; exercised indirectly by UI/E2E tests.
  - Branches inside `deriveTerminationInput` for `accrualHistory === "complete"` (`partially-used`), `rangesState === "known"`, and `startDate <= 2005-01-01` are exercised in Chromium E2E and domain tests rather than the isolated adapter unit suite.
- **Risk judgment:** **Low, non-blocking.** No critical M1–M4 or financial-safety branch is left unverified.

---

## 6. Executed Quality Gates and Exact Coverage

All gates executed fresh on `2026-12-07` (Node `v26.13.0`, npm `11.20.0`, zero source edits):

| Gate | Command | Exit | Exact Result | Evidence Label |
|---|---|---:|---|---|
| Lint | `npm run lint` | 0 | 0 errors, 0 warnings | **Independent** |
| Typecheck | `npm run typecheck` | 0 | 0 errors | **Independent** |
| Full unit suite | `npm run test` | 0 | **19 files, 391/391 passed** (63 L03 domain + 19 adapter; existing Vite ESM warning) | **Existing suite** |
| Domain coverage | `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.reporter=text` | 0 | **99.43% Stmts · 97.82% Branch · 100% Funcs · 99.88% Lines** (`domain/labor`: 99.45 / 97.91 / 100 / 99.82; `termination.ts`: 98.73 / 95.29 / 100 / 99.14) | **Existing suite** |
| Adapter coverage | `npm run test:coverage -- tests/unit/labor-termination-form.test.ts --coverage.include=src/components/labor/termination-form.ts --coverage.reporter=text` | 0 | **87.41% Stmts · 75.49% Branch · 92.30% Funcs · 96.55% Lines** (19/19 passed) | **Existing suite** |
| Production build | `npm run build` | 0 | Next.js 16.5.0 (Turbopack), 770ms, **16/16 static routes**, 0 panics | **Independent** |
| Full Chromium E2E | `npm run test:e2e -- --project=chromium --retries=0` | 0 | **82/82 passed** (30.7s, 0 retries) on live production server | **Existing suite** |
| Whitespace | `git diff --check && git diff --check 553a06e` | 0 | 0 whitespace issues | **Independent** |

---

## 7. Independent Live Browser & Accessibility Evidence

Executed `l03_r1_browser_probe.mjs` in headless Chromium against the production build (`127.0.0.1:3008`): **24/24 checks passed**.
- **M1:** Verified `50000` and `20000` habitual vs `30000` fixed suppress `"Total pendiente de los componentes evaluados"`, set `aria-invalid="true"` on `#l03-fixed`, announce `"Hay datos por corregir."`, and recover cleanly to `RD$ 64,062.11` with `aria-invalid=null` on `"030000"`.
- **M2:** Verified `earnings="unknown"` + `variable="yes"` renders `0` earnings inputs, shows `"Falta identificar cuáles pagos o comisiones cuentan como salario ordinario"`, never asks to complete hidden periods, and invalidates `Auxilio de cesantía`.
- **M3:** Verified `-500` payment clears stale `RD$ 16,365.93`, sets `aria-invalid="true"`, announces `"Hay datos por corregir."`, and recovers cleanly to a verified full-coverage attestation without amount (`"Completo, monto sin confirmar"`, `"Resultado actualizado..."`). Inspected `m3-invalid-payment-1440.png`.
- **M4:** Verified multi-credit summed overpayment (`10000 + 10000`) marks both amount inputs `aria-invalid="true"` with `aria-describedby`; removing credit 1 preserves late-date mapping (`2026-11-15`) on the remaining credit; submitting with a collapsed «Vacaciones por compensar» section (`remaining = 14`) auto-expands `<details>`, displays visible `<InlineError>` linked by `aria-describedby`, and clears `aria-invalid` upon fixing to `8` (`RD$ 10,071.34`). Inspected `m4-collapsed-vacation-error-1440.png`.
- **Accessibility & Privacy:** 0 serious/critical `axe-core` WCAG 2.2 AA violations; 0 external requests, 0 `POST` requests, 0 console errors, `localStorage` contains only `devengo:theme`.

---

## 8. Repository Integrity, Remaining Limitations & Evidence Index

- **Read-only integrity verified:** Initial and final `git status --short` are identical; all protected-file and historical-review SHA-256 hashes match the trusted baselines (`L01_CODEX_REVIEW.md` `500a2563…`, `L01_CODEX_R1_REVIEW.md` `d100d547…`, `L01_CODEX_R2_REVIEW.md` `e73c0f25…`, `L02_CODEX_REVIEW.md` `9477b96e…`, `L03_AGY_PREPARATION_REVIEW.md` `907f86b2…`, `L03_AGY_IMPLEMENTATION_REVIEW.md` `ca26bdc8…`, `package.json` `a42c79e7…`, `package-lock.json` `12d002d4…`, `scenario-schema.ts` `2dc42636…`, G01-R18 files, all 10 payroll/ISR files, and all 5 L02 domain files). Prior approvals (G01–G03, L01, L02 R2), 2027 payroll block, local-only privacy, and all 8 L04/L05 blockers remain intact.
- **Deferred L06/G04 limitations (unchanged):** Live Ministerio/SUIR parity (`D-08`), manual screen-reader speech, native 200% browser zoom, Firefox, and WebKit.
- **R1 Audit Evidence Index (private audit evidence):**
  - `l03_r1_probe.ts` · SHA-256 `7d49512cac3a1d5b53b720a20a6d33e6a1777eb0420a425de0f1e205de8ad0bd`
  - `l03_r1_probe_log.txt` · SHA-256 `2b67b286216a2232d91299f1153fbbceb68a44df3d9a6a20d1f1620a25bad45a`
  - `l03_r1_browser_probe.mjs` · SHA-256 `956c01dd93896b9853d190ecb094982941c7c677f1faeb1d340ae0ebd105c7fe`
  - `l03_r1_browser_probe_report.json` · SHA-256 `40d663febe1dc16366d81249302ba45592a39fbd7332ef4101b1b8ec268db7e2`
  - `m3-invalid-payment-1440.png` · SHA-256 `11e823b2be69ba4d56c33fbe45eea50e0512b80b44f7011be400d2559993083e`
  - `m4-collapsed-vacation-error-1440.png` · SHA-256 `45e42a23108b837ab5c4feba159948936d019f12f447a5ad3727d7cebfbad7ac`

Stopping here for the owner's formal L03 approval decision.
