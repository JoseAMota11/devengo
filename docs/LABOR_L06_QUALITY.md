# Stage 04 — L06 quality and G04 evidence index

**Scope · 2026-12-17 · `feat/04-labor` · base `553a06e`.** L01, L02 R2, L03 R1, L04 and L05 are owner-approved. L06 consolidates Stage 04 evidence and the two deferred defensive-coverage observations. AGY completed the separate G04 review with `PASS WITH OBSERVATIONS`. The owner approved L06, G04 and Stage 04 on 2026-12-17. [Stage plan](../PLAN.md) · [Stage prompt](../prompts/04-labor.md) · [Test plan](TEST_PLAN.md) · [Audit standard](AUDIT_STANDARD.md) · [L05 closure](../PROGRESS.md#stage-04--l05-formal-owner-closure)

## Consolidated quality checklist

| Responsibility | Approved scope and evidence |
|---|---|
| Automated L06 | Full lint, typecheck, Vitest, domain coverage, default production build, Chromium regressions, responsive and axe checks, dependency audit and integrity. Reconcile approved independent oracles for L03–L05 and existing L01/L02 independent-reference tests. Exercise eligibility, dates, thresholds, covered and uncovered states, exact cent rounding, cross-tool handoffs and local scenario persistence. |
| Focused technical remediation | Exercise reachable defenses identified by L04-IMPL-L2 and L05-IMPL-L2. Record still-unreachable cases without mocks or production changes. Prior approved calculations and reviews remain evidence. |
| Owner manual verification | Confirm native speech, keyboard and 200% zoom, plus required native Firefox/WebKit checks. Reuse completed L04/L05 visual and responsive verification. See the dated verification record and reference checklist below. |
| Independent G04 audit | AGY reviewed the consolidated tree, coverage dispositions, evidence integrity, cross-module boundaries, exclusions, methodology, the owner’s bounded D-08 decision and the remaining Safari/WebKit evidence gap. A prior module verdict is historical evidence. |
| Regulatory limitations | Official Ministerio/SUIR parity and the operational SRL billing effective month remain unverified. Keep the May–December legal/operational disclosure, verified-rate requirement and 2026 coverage. No new statutory conclusion is drawn during consolidation. |

| Stage requirement | Regression evidence to inspect |
|---|---|
| L01 rules, dates and exclusions | Labor registry, civil-date and reference suites. Verify the source matrix remains traceable to the approved L02–L05 contracts and the methodology remains reachable. |
| L02 regalía, vacations and annual line | Labor Christmas, vacation and annual suites and L02 Chromium cases. Check net and regalía separately, inherited D-01 warning, changing pay period and v1 omission on restore. |
| L03 prestations | Termination domain, adapter, independent oracle and L03 Chromium. Check eligibility, acquired and unpaid balances, chronology, and partial/unsupported totals. |
| L04 hours, night work, bonificación and receipt transfer | Working time and bonificación domain and adapters, independent arithmetic/date oracle, N04 direct lifecycle tests, and L04 Chromium. Check threshold and holiday exclusions, positive amounts rounded to zero, receipt-month scope and 2027 unavailable results. |
| L05 employer cost, provision and actual months | Monthly and annual suites, independent Decimal/Fraction oracle and L05 Chromium. Check January/February caps, SRL missing-rate and transition behavior, provision residuals, actual month-close and A/B isolation. |
| Stages 01–03, privacy and accessibility | Entire production Chromium and unit suites. Check named live regions and keyboard focus, axe and overflow at documented widths, stored v1 reopen/save behavior, local inputs, and unchanged engine/configuration and regulatory registry. |

## Targeted technical remediation

Eight tests were added to the existing suites. Every new assertion passed against the approved production code on its first run. AGY independently verified the reachable cases below and closed both observations at G04. The production implementation and normative contracts were left intact.

| Observation | Verified boundary | Disposition |
|---|---|---|
| L04-IMPL-L2 · [work form](../tests/unit/labor-l04-work-form.test.ts) | Either missing night interval maps to an unknown fact independently. Scheduled and worked intervals, night entries and the plain regime field resolve to the corresponding controls. | Meaningful listed paths covered; branch coverage 92.77% → 97.59% in the comparable run. |
| L04-IMPL-L2 · [profit form](../tests/unit/labor-l04-profit-form.test.ts) | An ordinary private employer retains independent coverage flags and discards stale agricultural/industry fields. | Previously uncovered ordinary-private adapter line covered; branch coverage 90.90% → 91.91%. |
| L04-IMPL-L2 · [paid-transfer form](../tests/unit/labor-l04-paid-transfer.test.ts) | An already invalid destination gross blocks replacement and retains the draft. Acceptance revalidates the payment date after a local assessment clock correction even when the draft and receipt are unchanged. | Both reachable defensive paths covered; branch coverage 92.45% → 96.22%. The comparable measurements use the post-L05 adapter, which delegates receipt checks to the shared domain module. |
| L05-IMPL-L2 · [actual payroll](../tests/unit/labor-l05-annual.test.ts) | A valid civil month from another year rejects the ledger. A fully verified receipt exceeding the N04 gross ceiling leaves totals unavailable. A wage one cent below the declared minimum rejects the row; equality computes the expected net. | All four identified lines covered with real input. Statements 89.23% → 95.38%, branches 85.18% → 92.59%, lines 92% → 100%. |
| L05-IMPL-L2 · [employer eligibility](../tests/unit/labor-l05-employer.test.ts) | An explicitly uncovered employment profile returns a scoped exclusion and no employer total. | Covered the audit’s secondary employer-cost fallback. |

The three L04 adapters together moved from **216/235 to 223/235 branches** (91.91% → 94.89%) in this session’s comparable focused runs. The L04 audit’s **92.27%** was measured before the receipt predicate moved to the shared module during L05. No new RED/GREEN correction was needed; the L04 and L05 behavioral replay evidence already archived stays intact.

**Defensive branches retained by design.** The canonical adapter money parser and domain money validator currently share the RD$100,000,000.00 ceiling and nonnegative cent format. Once that parser returns a canonical valid amount, its secondary range-error message cannot be reached through normal form input. This accounts for the residual message branches in the L04 paid-transfer and L05 actual-month forms. After successful active payroll validation, a prospective L04 receipt changes only the additional paid-overtime line. N04 decides unsupported status from date, context and ordinary wage, all unchanged in that transition. A prospective replacement can still be invalid under the gross ceiling or union-dues rules, and existing tests cover both. No synthetic mocks are needed. Other ordinary input and fallback alternatives outside the cited observations remain incidental coverage gaps.

## Owner manual verification record — 2026-12-17

The owner reported the following native results. Browser and OS versions were not recorded. The screenshot details come from the owner’s evidence description. Automated L06 results are recorded separately below.

| Check | Owner-reported result | Evidence and limits |
|---|---|---|
| Native keyboard navigation | **PASS** · Edge on Windows | Owner confirmed native keyboard navigation. |
| Native screen-reader speech | **PASS** · Edge on Windows with Windows Narrator | Owner confirmed labels, confirmation states, N/D announcements and distinct monetary results. The screenshot shows December 2026, while the prescribed reference month is February 2026. The February reference outcome is unconfirmed by this screenshot. |
| Native 200% zoom | **PASS** · Edge on Windows | Owner confirmed readability, visible focus, disclosure interaction and absence of page-wide horizontal overflow. The screenshot shows Offer B at RD$600,000, while the prescribed value is RD$60,000. The prescribed salary pair is unconfirmed by this screenshot. |
| Native Firefox interaction | **PASS** · Firefox | Owner confirmed satisfactory interaction. The 8/8 headless Firefox run is separate automated evidence. |
| Native Safari/WebKit | **NOT TESTED** | Unavailable in the owner’s environment. Automated WebKit was also unavailable during L06. Native Safari/WebKit compatibility remains unverified and is assigned to Stage 05 / G05 release readiness. |

## Manual reference checklist

The following are reference cases for an outstanding check or a required rerun. Reuse the owner’s recorded results when they cover the case and no material change or mandatory gate requirement calls for a repeat. Use the production build at `http://127.0.0.1:3005`. All amounts below are synthetic. Record browser/OS/version, **PASS** or **FAIL** and a short note for each row. Skip the completed L04/L05 visual spot-checks.

| Check | Local route and environment | Minimal interaction and PASS/FAIL |
|---|---|---|
| Keyboard focus and disclosure | `/calculadoras/salario`, Edge or Chrome, desktop about 1280 px, 100% native zoom | Tab from the form to **Ingresos y descuentos adicionales**, open it with Enter, then Tab to the verified overtime disclosure and open it with Space. Tab through the exposed controls and back with Shift+Tab. **PASS** if focus remains visible, follows the labels, reaches the revealed controls and exits without trapping. **FAIL** if a required control is skipped, focus disappears or keyboard activation fails. |
| Native speech | `/calculadoras/costo-empresarial`, Edge with Windows Narrator, desktop at 100% | Turn on Narrator before entering. Use February 2026, RD$50,000.00, private for-profit, ordinary full month and fixed wage both confirmed. Leave SRL unconfirmed, estimate, then declare 1.10%, confirm and estimate again. **PASS** if controls announce label and state, the result conveys N/D and the missing SRL first, then announces cost RD$58,145.00 distinctly from net RD$45,191.00. **FAIL** if speech omits the state change, confuses figures or prevents completing the form. Record what was heard. |
| Native 200% zoom | `/simuladores/ofertas`, Edge or Chrome, desktop about 1280 px at native 200% via the browser menu | Set shared date 2026-02-01 and salaries RD$50,000.00 and RD$60,000.00. Tab through inputs and open **Meses reales · Oferta A**. **PASS** if fields, expected results and status remain readable with visible focus and no page-wide horizontal scroll. A labeled table region may scroll internally. **FAIL** if zoom clips a required label, amount or control, or makes focus unreachable. Restore 100%. |
| Native Firefox interaction | `/calculadoras/costo-empresarial`, desktop Firefox, 100% | On the native month control enter May 2026 using keyboard or picker. Set the sample used above and confirm 1.10%; estimate. Change to June and estimate without reconfirming. **PASS** if May reports the transition and RD$58,145.00, June reports Decreto 287-26 and N/D until confirmation, and the date and disclosure controls remain usable. **FAIL** if the month cannot be entered, old confirmation survives or the result is stale. Headless Firefox evidence below supplements this native date-picker check. |
| Native Safari/WebKit | `/simuladores/proyeccion-anual`, Safari on macOS or a native WebKit browser, desktop 100% | Enter RD$50,000.00, open **Meses reales de la proyección**, register February 2026 and confirm the covered full-month profile with no paid overtime. Then switch to the rolling horizon. **PASS** if the calendar view shows an ordinary net of RD$542,292.00 and a one-month actual net of RD$45,191.00, and the rolling view clears the month and explains N/D. **FAIL** if controls fail, the ordinary net absorbs the actual line, or the stale supplemental result remains. |

## Fresh verification

Executed on 2026-12-17 with Node 26.13.0, npm 11.20.0 and Next.js 16.5.0. These are current L06 runs. The owner’s L04/L05 visual approvals and AGY’s earlier module verdicts remain separate evidence.

| Gate | Observed result |
|---|---|
| Lint and typecheck | Both exited 0, zero diagnostics. |
| Unit and integration | **540/540 in 27 suites**, eight more than the independently verified L05 baseline of 532. |
| Focused defenses | **79/79 in five suites** (71 before additions). Focused coverage **97.28% statements, 94.95% branches, 100% functions and 100% lines**. |
| Domain coverage | **99.09% statements (1,638/1,653), 97.89% branches (1,489/1,521), 100% functions (288/288), 99.77% lines (1,307/1,310)**. Historical L05 baseline 98.79% / 97.56% / 100% / 99.46%. Changes are +0.30 / +0.33 / 0.00 / +0.31 percentage points. |
| Default production build | Turbopack exited 0, **19/19 static outputs**. No configuration or environment bypass. |
| Production Chromium | **92/92**, zero retries. Includes regular navigation, Stage 01–03 regressions, all Stage 04 browser suites and local privacy/persistence assertions. L04 and L05 each ran 24 overflow checks and 12 axe scans without serious/critical findings, with 24 distinct L04/L05 captures in total. Coverage includes the documented mobile and desktop widths and both themes. |
| Production Firefox | **8/8 focused critical-flow tests**, zero retries, against the same production build. The repository only defines a Chromium project. this run used an evidence-only Firefox config on port 3010. It covered L02 annual regalía, L03 settlement, L04 template/night/receipt, and L05 cost/provision/projection/offer isolation. Native Firefox date-picker interaction, native speech and native zoom remain manual. The WebKit executable was absent; WebKit did not run. |
| Independent exact checks | **179 checks** total with zero-cent/zero-time tolerance where applicable: 6 L01/L02 reference arithmetic checks, 13 L03 Decimal assert statements, 70 L04 monetary + 16 civil time/date + 3 rational checks, 7 L04 audit-boundary checks, and 64 L05 Decimal/Fraction checks. The L01/L02 domain suites separately consume their reference fixtures. |
| Dependency and integrity | npm audit reported **0 advisories**. Tracked and untracked whitespace checks passed. Local L05, L04 recovery, L04 original and L03 R1 manifests verified **93/93, 75/75, 37/37 and 60/60**, respectively. Production code, config, dependencies, scenario schema v1 and independent audit reports match the session baseline by SHA-256. |

## Final disposition

| Item | Classification at handoff |
|---|---|
| D-08 | **Accepted at G04 for the bounded Stage 04 scope.** The owner approves the documented alternative evidence for covered clean cases. The independent arithmetic, browser evidence and existing exclusions bound the decision. Official Ministerio/SUIR parity and operational SRL billing timing remain unverified. |
| Official Ministerio/SUIR parity | **Unresolved regulatory limitation.** The official calculator comparison and actual SUIR parity remain unverified. The independent Decimal/Fraction oracles, archived legal sources and bounded alternative support review within their stated limits. |
| SRL operational billing effective month | **Unresolved documented limitation.** Preserve the May–December 2026 operational disclosure and the explicit employer-and-month premium confirmation. No default rate or operational billing month has been established. |
| Native keyboard, speech and native 200% zoom | **Owner-reported PASS.** The owner accepted `G04-OBS-L2` with the limitations in the dated verification record. Automated keyboard and axe results remain supporting evidence. |
| Firefox | **Owner-reported native PASS.** Separately, eight focused headless Firefox cases passed. |
| Safari/WebKit | **NOT TESTED.** Both native and automated checks were unavailable. The owner accepted `G04-OBS-L1` and assigned Safari/WebKit to Stage 05 / G05 release readiness. |
| L04-IMPL-L2 and L05-IMPL-L2 | **CLOSED.** AGY independently verified both coverage remediations at G04. |

## Evidence index

The archival confirmation in `G04-OBS-L3` was resolved during publication preparation. The private archive contains the verified L06 run commands and logs, Chromium and Firefox HTML reports, manifest, working-tree inventory and Git status. This report and the fixtures below are repository records. [G04 evidence inventory and archive procedure](LABOR_G04_ARCHIVE.md)

- **Normative and reference records:** [L01 evidence](LABOR_L01_EVIDENCE.md), [L01/L02 fixtures](LABOR_L01_FIXTURES.md), [L03 fixtures](LABOR_L03_FIXTURES.md), [L04 fixtures](LABOR_L04_FIXTURES.md), and [L05 fixtures](LABOR_L05_FIXTURES.md).
- **Prior evidence:** [L03 R1 review](reviews/L03_AGY_R1_REVIEW.md), [L04 archive](LABOR_L04_ARCHIVE.md), [L05 archive and scratch inventory](LABOR_L05_ARCHIVE.md), and the [L05 independent implementation review](reviews/L05_AGY_IMPLEMENTATION_REVIEW.md).

**L06, G04 and Stage 04 `APPROVED` by the owner on 2026-12-17.** AGY’s historical verdict remains `PASS WITH OBSERVATIONS`. Full cross-browser compatibility and official Ministerio/SUIR parity remain unverified. Git integration and deployment are pending. Stage 05 remains unstarted. [Independent G04 review](reviews/G04_AGY_FINAL_REVIEW.md) · [Owner closure](../PROGRESS.md#stage-04--formal-owner-closure)

**Historical L06 run Git state.** HEAD, `main` and `origin/main` remain at `553a06e` on `feat/04-labor`. There are 18 modified tracked and 93 untracked files, with nothing staged. During L06, eight existing files were modified (four documents and four test files) and two evidence documents were created.
