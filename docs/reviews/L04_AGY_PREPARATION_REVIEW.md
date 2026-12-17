> **Public publication copy.** Machine-local paths and private operational metadata were removed. The original report is retained byte-for-byte in the owner’s private archive and was independently verified against its SHA-256 checksum. The findings, results and historical verdict are preserved. [Evidence availability](../LABOR_G04_ARCHIVE.md). Commands using a `DEVENGO_…_EVIDENCE` variable require access to the corresponding evidence package and its original runtime setup.

Ran check git status and baseline commit
Analyzed AGENT_STRATEGY.md:L1-161
Analyzed AUDIT_STANDARD.md:L1-134
Analyzed PROGRESS.md:L1-800
Analyzed START_HERE.md:L1-51
Analyzed PROGRESS.md:L750-1011
Analyzed PLAN.md:L1-21
Analyzed 04-labor.md:L1-22
Analyzed TEST_PLAN.md:L1-39
Analyzed CALCULATION_SPEC.md:L1-218
Analyzed PROGRESS.md:L750-1011
Analyzed LABOR_L04_PREPARATION.md:L1-118
Analyzed LABOR_L04_FIXTURES.md:L1-285
Analyzed LABOR_L04_PREPARATION.md:L1-118
Analyzed LABOR_L01_EVIDENCE.md:L1-282
Analyzed LABOR_L01_CONTRACTS.md:L1-328
Analyzed LABOR_L01_FIXTURES.md:L1-290
Ran hash historical reviews and protected files
Analyzed L03_AGY_R1_REVIEW.md:L1-131
Analyzed contracts.ts:L1-96
Analyzed dates.ts:L1-77
Analyzed SalaryCalculator.tsx:L1-270
Analyzed AdditionalPayrollFields.tsx:L1-101
Analyzed CHANGELOG.md:L1-120
Ran inspect diff stat and whitespace checks
Ran check untracked whitespace and hash L04 docs
Searched "Ministerio de Trabajo" "días feriados" "2026" República Dominicana Ley 139-97
Searched "Código de Trabajo" "República Dominicana" "artículo 147" "artículo 203" "sesenta y ocho horas" "sábado"
Searched "Reglamento 258-93" "artículo 38" "artículo 34" "participación" "beneficios" República Dominicana
Searching "Ley 116-80" "artículo 24" "medio por ciento" INFOTEP bonificación trabajadores
Searched mt.gob.do for "días feriados" 2026 "5 de enero" "4 de mayo" "9 de noviembre"
Searched dgii.gov.do for CA080 "horas extras" CA126 bonificación ISR retención
Searching infotep.gob.do for "Ley 116-80" "artículo 24" "medio por ciento" utilidades bonificaciones
Searched poderjudicial.gob.do for "SCJ-TS-22-0476" OR "129940002" "sesenta y ocho" "horas extraordinarias" "203"
Searched consultoria.gov.do for "Ley 16-92" reforma "Código de Trabajo" 2025 OR 2026 gaceta oficial
Searched "Ley 139-97" "días feriados" "traslado" "artículo 1" "artículo 2" República Dominicana
Searched "Art. 203" "horas extraordinarias de trabajo" "sesenta y ocho horas" "Art. 204" "Art. 205" "Ley 16-92"
Searched "Art. 38" "Decreto 258-93" "menos de un año" "tres años" "literal d" "literal e" bonificación
Searching "Ley 116-80" "Art. 24" "INFOTEP" "utilidades" "bonificaciones" "trabajadores"
Searched "artículo 226" "artículo 227" "Código de Trabajo" "zonas francas" "un millón" "tres primeros años"
Searched INFOTEP 0.5% bonificación trabajadores artículo 24 Ley 116-80 República Dominicana
Searched "artículo 163" "artículo 164" "artículo 165" "descanso semanal" "treinta y seis horas" Código de Trabajo República Dominicana
Searched "artículo 38" "258-93" literal b literal d "bonificación" "tres años" "menos de un año" texto exacto
Searched "artículo 149" "jornada nocturna" "jornada mixta" "tres horas" Código de Trabajo República Dominicana
Searched presidencia.gob.do for "Ministerio de Trabajo informa días feriados correspondientes al año 2026"
Searched "Art. 203.- Los salarios correspondientes a horas extraordinarias de trabajo" "sesenta y ocho"
Searched "Art. 147.- La duración normal de la jornada de trabajo" "sábado" "cuarenta y cuatro"
Searched "Art. 223" "Art. 224" "diez por ciento" "noventa" "ciento veinte" "Código de Trabajo" República Dominicana
Searched "Ministerio de Trabajo" "2026" "feriados" "1 de enero" "5 de enero" "21 de enero" "26 de enero" "27 de febrero" "3 de abril" "4 de mayo" "4 de junio" "16 de agosto" "24 de septiembre" "9 de noviembre" "25 de diciembre"
Searched "Suprema Corte de Justicia" "artículo 38" "258-93" "bonificación" proporcional "menos de tres años" "terminación"
Searched "artículo 203" "horas extraordinarias" "sesenta y ocho" "ordinarias" "Suprema Corte de Justicia" República Dominicana
Searched mt.gob.do for "Resolución" "feriados" 2026 "Ministerio de Trabajo"
Searched "Art. 157" "descanso intermedio" "cuatro horas" "una hora" Código de Trabajo República Dominicana
Searched "Art. 204" "15%" "jornada nocturna" "Art. 149" "cuarenta y cuatro horas" Código de Trabajo República Dominicana
Created l04_independent_oracle.py
Ran run independent and implementer L04 oracles
Ran verify matrix case counts and print adversarial probes
Ran run lint, typecheck, and unit test suite · Exited with code 127
Ran run domain test coverage check · Exited with code 127
Ran locate Node.js binary path
Ran run lint, typecheck, and unit test suite
Ran run domain test coverage check
Ran run production build with Turbopack
Ran investigate webpack build and tsc showConfig failure
Analyzed tsconfig.json:L1-34
Analyzed next.config.ts:L1-8
Analyzed run-next.mjs:L1-59
Ran check Codex build failure logs in /tmp
Ran run production build and full Chromium E2E suite
Analyzed runTypeScriptCli.js:L195-244
Analyzed runTypeScriptCli.js:L1-195
Analyzed labor-rules.ts:L1-84
Analyzed labor-sources.ts:L1-134
Ran verify final integrity and hash audit artifacts

## 1. Verdict and Implementation Readiness Recommendation

- **Checkpoint / Scope:** Stage 04 — **L04 pre-implementation audit** (`C-L04-01` through `C-L04-04`, proposed owner decisions `P-L04-01` through `P-L04-04`, [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md), [LABOR_L04_FIXTURES.md](../LABOR_L04_FIXTURES.md), plus outstanding baseline build/E2E verification).
- **Repository / Branch / Baseline:** `repository root` · `feat/04-labor` · HEAD/baseline `553a06e` · Review date: `2026-12-07` (`America/Santo_Domingo`).
- **Auditor / Mode:** Antigravity (Gemini 4 Neon, High reasoning, read-only). Prior involvement: independent L02 R2, L03 preparation, L03 implementation, and L03 R1 audits; zero authorship in L04 preparation.
- **Verdict:** **`PASS WITH OBSERVATIONS`**
- **Explicit Implementation Readiness Recommendation:** **Recommend owner adoption of `P-L04-01` through `P-L04-04` and conditional authorization of L04 implementation ONLY upon adopting mandatory implementation conditions `L04-AUD-M1` through `L04-AUD-M4`** (with low-severity additions `L04-AUD-L1(a–d)`).
  - **Decisive reasons:** (1) All four statutory exclusions and core calculation contracts are legally sound and properly bounded under Dominican law; (2) all **70/70** L04 monetary assertions (plus 3 L01 `HEXD-08` arithmetic checks), **73/73** independent rational `Fraction` cross-checks, **16/16** civil-date/time assertions, and **12/12** 2026 Dominican holidays reconciled to `RD$0.00` / 0 seconds; (3) **all 7 baseline quality gates passed cleanly** (`391/391` unit tests, `99.43%` domain coverage, **16/16 static outputs** under both Turbopack and webpack, and **82/82 zero-retry Chromium E2E tests**), proving Codex's build failures were sandbox environment limitations rather than regressions; (4) the four newly discovered medium defects (`L04-AUD-M1..M4`) are bounded, deterministic contract/boundary fixes with established underlying rules and no unresolved legal interpretation, making them eligible for pre-implementation carry-forward under [AUDIT_STANDARD.md](../AUDIT_STANDARD.md).

---

## 2. Closure Matrix (`C-L04-01` through `C-L04-04`)

| Condition | Proposed Disposition Audited | Audit Result | Evidence Label | Reference |
|---|---|---|---|---|
| **C-L04-01** — Working-time classification | Default 8/44 daytime schedule, `[Sat 12:00, next Sat 12:00)` week (51 full weeks in 2026), default 36h rest `[Sat 12:00, Mon 00:00)`, 12 observed 2026 national holidays + local calendar fact, detailed 8-slice or reconciled preclassified mode, standalone pure 8h night shift (`[21:00, 07:00)`). | **Conditionally Closed** (pending `L04-AUD-M1`, `L04-AUD-M2`, and owner adoption of `P-L04-01`) | **Independent** (search-indexed official sources + Easter/Ley 139-97 oracle + adversarial contract walk) | [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md) |
| **C-L04-02** — Article 203 & `HEXD-04` | Exact-second cumulative splitting (`[0, 68h)` at `+35%`, `>68h` extra at `+100%`), narrow `unsupported(ordinary-after-68)` exclusion for weeks with positive scheduled ordinary time after 68h; reconciles `RD$5,311.06` vs `RD$5,625.79` vs incremental `RD$5,468.43`. | **Closed** (pending owner adoption of `P-L04-02`; add `L04-AUD-L1(a)` `roundedToZero` test) | **Independent** (statutory wording + Decimal/Fraction oracle) | [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md) · [LABOR_L04_FIXTURES.md](../LABOR_L04_FIXTURES.md) |
| **C-L04-03** — Overtime integration (`HEXD-07` / `INT-05` / N04) | Decouples Sunday `HEXD-07` (weekly rest in next week) from `INT-05` (dated weekday `RD$1,274.65` with independent paid receipt); separates estimates from paid receipts; atomic same-employer/same-month replacement into N04 direct `paid-overtime`; no stacking or annual/L02/S01 leakage. | **Conditionally Closed** (pending `L04-AUD-M3` and owner adoption of `P-L04-03`) | **Independent** (N04 source inspection + Decimal oracle + adversarial state walk) | [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md) · [SalaryCalculator.tsx](../../src/components/calculators/SalaryCalculator.tsx) · [AdditionalPayrollFields.tsx](../../src/components/calculators/AdditionalPayrollFields.tsx) |
| **C-L04-04** — Profit sharing (`Bonificación`) | 2026 calendar-year fiscal overlap, indefinite contract & CT art. 226 exemptions, `38(a–d)` caps (with `partial-exercise-38b` excluded), reconciled `38(e)` company aggregate for positive allocations, separate 0.5% worker INFOTEP, `2027-03-31..2027-04-30` statutory window, 2027 ISR & net `N/D` without suppressing 2026 gross. | **Conditionally Closed** (pending `L04-AUD-M4` and owner adoption of `P-L04-04`) | **Independent** (statutory search + Decimal/Fraction/date oracle + adversarial walk) | [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md) |

---

## 3. Primary-Source Evidence & Verification Limitations

**Verification boundary (AUDIT_STANDARD.md v1.1 §2.B):** Direct binary PDF retrieval was unavailable inside the read-only sandbox (no outbound shell network); independent legal cross-checks were conducted on `2026-12-07` via grounded web search over official Dominican domains (`mt.gob.do`, `presidencia.gob.do`, `dgii.gov.do`, `poderjudicial.gob.do`, `consultoria.gov.do`, `ilo.org`, `camaradediputados.gob.do`, `senadord.gob.do`), corroborated against exact mathematical computus and [LABOR_L01_EVIDENCE.md](../LABOR_L01_EVIDENCE.md). All search-indexed verifications below are explicitly distinguished from direct full-PDF inspection.

| Area | Authority, Statute / Source & Pinpoint | Dates / Applicability | Independent Audit Finding & Status |
|---|---|---|---|
| **Ordinary week & Sat noon** | Congreso Nacional, Ley 16-92 (Código de Trabajo), arts. 147, 149, 157, 163–165 (G.O. 9836, 1992-05-31). Cited PDF: `bibliotecadelcongreso.gob.do/gaceta/Gaceta_oficial_1992.pdf#page=861`. | Promulgated 1992-05-29; active in 2026. | **Search-verified excerpt** (`mt.gob.do`, `ilo.org`): 8h/day, 44h/week, ends Saturday 12:00 p.m. unless Ministerio resolution; daytime `07:00–21:00`, nighttime `21:00–07:00`, mixed `<3h` night else deemed nocturnal; 36h uninterrupted weekly rest starting Sat noon by default; art. 164 double pay or compensatory rest; art. 165 paid holiday unless coinciding with weekly rest; art. 157 break (1h/1.5h) does not negate wage entitlement when worked. |
| **Overtime, night & holiday pay** | Ley 16-92 arts. 203–205; Decreto 258-93 art. 34(d) (G.O. 9867, 1993-10-15). Cited PDFs: `Gaceta_oficial_1992.pdf#page=870`, `decreto-258-93-aplicacion-ct.pdf#page=7`. | 1992 / 1993; active in 2026. | **Search-verified excerpt** (`ilo.org`, `mt.gob.do`): Art. 203 chapeau refers to *"horas extraordinarias de trabajo"*; numeral 1 `+35%` up to 68h/wk; numeral 2 `+100%` over 68h/wk; art. 204 `+15%` nocturnal; art. 205 `+100%` holiday; divisor `23.83 ÷ 8`. No located statute or SCJ holding resolves scheduled ordinary hour 69 or premium stacking. |
| **2026 Official Holiday Calendar** | Ministerio de Trabajo 2026 holiday calendar under Ley 139-97 (arts. 1–2, 1997-06-19). Grounded via `mt.gob.do` & `presidencia.gob.do` + independent Gregorian computus. | Calendar year 2026 (12 observed dates). | **Independently verified (search-indexed `mt.gob.do` + calendar math):** Exact 12/12 match to candidate registry: `01-01` (Thu, fixed), `01-05` (Mon, shifted from Tue Jan 6 Reyes), `01-21` (Wed, fixed), `01-26` (Mon, Duarte on Mon), `02-27` (Fri, fixed), `04-03` (Fri, Easter `2026-04-05 - 2d`), `05-04` (Mon, shifted from Fri May 1), `06-04` (Thu, Corpus Christi `Easter + 60d`), `08-16` (Sun, Restauración fixed), `09-24` (Thu, fixed), `11-09` (Mon, shifted from Fri Nov 6), `12-25` (Fri, fixed). Full raw MT PDF/HTML page fetch remains unexecuted in this sandbox; local/municipal non-working days remain user-attested. |
| **Profit sharing & caps** | Ley 16-92 arts. 223–227; Decreto 258-93 art. 38(a–e) & art. 32(d). Cited PDFs: `Gaceta_oficial_1992.pdf#page=874`, `decreto-258-93-aplicacion-ct.pdf#page=8-9`. | 1992 / 1993; active for 2026 exercise. | **Search-verified excerpt** (`mt.gob.do`, `ojd.org.do`): 10% net profits before ISR/executive bonuses; indefinite contracts; 45d (`<3y`) / 60d (`≥3y`); payment 90–120d after close (`2027-03-31..2027-04-30`); art. 226 exemptions (3-year startup for listed sectors unless contrary agreement, agricultural capital `≤ RD$1,000,000`, zonas francas); art. 38(a) `<1y` proportionate, 38(b) `1–<3y` art. 32 basis, 38(c) `≥3y` art. 32 basis, 38(d) `≥3y` exit proportionate, 38(e) pro-rata pool/Σcaps. Confirms regulatory text gap on mid-year exit for `1–<3y` (`partial-exercise-38b`). |
| **Worker INFOTEP & ISR** | Ley 116-80 art. 24(a–b) (`infotep.gob.do/wp-content/uploads/2026/03/Ley-116-80.pdf#page=9`); DGII CA080, CA126, CA4598, CA5106; Decreto 139-98 art. 65. | Ley 116-80 (G.O. 9522, 1980-01-20); DGII guidance active 2026. | **Search-verified excerpt** (`dgii.gov.do`, `mt.gob.do`): Worker 0.5% (`medio por ciento`) retained by for-profit employer on bonificaciones; nondeductible for ISR; paid overtime and bonificación both taxable for ISR in receipt month and non-contributory for TSS (per approved N04 CNSS Res. 72-03/390-01); 2027 ISR/net properly blocked. |
| **Jurisprudence & Reform check** | SCJ-TS-22-0476 (2022-05-31), SCJ 2019 No. 2, SCJ 2021 No. 32, SCJ 2009 No. 34, SCJ 2007 No. 6; Consultoría Jurídica / Congreso reform status. | Checked 2026-12-07. | **Indexed confirmation only** (full judgment PDFs not directly inspected by auditor): SCJ-TS-22-0476 confirmed on `poderjudicial.gob.do` (Tercera Sala, 2022-05-31). No promulgated replacement of Ley 16-92 located in consulted records through 2026-12-07; absence of search hits does not certify the entire Gaceta Oficial corpus. Live `calculo.mt.gob.do` and SUIR parity remain **Not verified** (`D-08` pending). |

---

## 4. Independent Mathematical & Date/Time Reconciliation

Executed completely independent oracle `l04_independent_oracle.py` (Python `Decimal` precision 60, `ROUND_HALF_UP`, plus exact `fractions.Fraction` integer cent-rounding across **every** monetary case) and separately re-ran the implementer's embedded oracle from [LABOR_L04_FIXTURES.md](../LABOR_L04_FIXTURES.md).

- **Executable independent assertions (matched with `RD$0.00` / 0s error):**
  - **70/70** L04 monetary assertions (`hourly.reference`, `H01`–`H11`, `B01`–`B08`, `B15`–`B17`, `I01` N04 direct) + **3/3** L01 historical `HEXD-08` arithmetic checks = **73/73** `Decimal` checks AND **73/73** exact `Fraction` cross-checks.
  - **16/16** civil-date/time assertions (`B22` 90/120d window, `B03`/`B04`/`B05`/`B09` inclusive boundaries, `W07`/`W08`/`W09` Sat-noon & 36h rest boundaries, `H05`/`H07`/`H08` exact seconds).
  - **12/12** 2026 Dominican holiday dates independently derived from Easter computus + Ley 139-97 rules.
  - **8/8** new adversarial mathematical probes recorded in `l04_independent_oracle_output.json`.
- **Contract-inspection-only specifications (no runtime L04 code exists yet):** Verified exact count of **90 future acceptance cases** in [LABOR_L04_FIXTURES.md](../LABOR_L04_FIXTURES.md) (`W01`–`W26`: 26, `H01`–`H15`: 15, `B01`–`B26`: 26, `I01`–`I14`: 14, `A01`–`A09`: 9).
- **`HEXD-04` (`H10`) Component Breakdown (M = `RD$30,000.00`, `h = 157.364666…`):**
  - Ordinary remuneration for scheduled hour 69 (already inside monthly `M`): `RD$157.36`.
  - Overtime base equivalent (25h extra outside `M`): `RD$3,934.12`; statutory 35% premium: `RD$1,376.94`; **Reading A total additional compensation: `RD$5,311.06`**.
  - **Reading B gross selected lines (`RD$5,625.79` = `5,311.06 + 314.73`)** double-counts hour 69's ordinary base (`RD$157.36`) if `M` is already paid in full. Incremental additional compensation above `M` is **`RD$5,468.43`** (reconciled residual `5,311.06 + (314.73 - 157.36)`) vs **`RD$5,468.42`** (direct rounding `5,311.06 + q(1h)`, a `RD$0.01` rounding divergence verified in `ADV-H10-CENT`). Excluding `ordinary-after-68` is therefore justified, necessary, and appropriately narrow.

---

## 5. New Adversarial Findings & Mandatory Implementation Conditions

| ID | Severity | Requirement / Location | Counterexample, Expected vs Actual & Impact | Mandatory Condition / Acceptance Cases |
|---|---|---|---|---|
| **L04-AUD-M1** | **Medium** | C-L04-01 · [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md) (§W2) | **Same-day late arrival + post-schedule work:** Monday scheduled `07:00–11:00` & `12:00–16:00` (8h). Worker arrives at `10:00`, works `10:00–11:00` + `12:00–16:00` (5h ordinary) + `16:00–19:00` (3h after scheduled end) = **8h total that day** (or arrives `15:59`, works 1m + 5h = 5h01m). Literal W2 wording (*"a late arrival or early departure may leave part of the ordinary schedule unused"*) pays `+35%` overtime on a ≤8h workday, contradicting W2's exclusion of shifted/relabelled hours (`schedule-deviation`). | **Mandatory (L04 implementation):** Whenever a day has worked time after scheduled end (`excessSeconds > 0`), require that the day's documented ordinary schedule was **fully worked** (`ordinaryWorkedSeconds === ordinaryScheduledSeconds`); otherwise return `unsupported(schedule-deviation)`. Partial ordinary work stays allowed on days with `excessSeconds === 0` (preserving `W01`, `W03`, `W24`, `H10` at 68h). Add acceptance tests for same-day late arrival + extension (8h total and 5h01m total → `schedule-deviation`). |
| **L04-AUD-M2** | **Medium** | C-L04-01 · [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md) (§W3) | **Impossible preclassified bounds pass arithmetic checks:** (a) Mon–Fri ordinary always completes by cumulative `64h` (`4×14 + 8`), so only closing Saturday ordinary can fall after `68h` (`ordinaryAfter68 <= satOrdinaryCap`: `≤4h`, or `0` if Sat is non-working). Currently `total=74h, extra35=30h, extra100=0, ordinaryAfter68=6h` (and `69h/29h/0/1h` when Sat is non-working) passes W3 and emits `unsupported(ordinary-after-68)` instead of `invalid(preclassified-inconsistent)`. (b) `total=70h, extra35=31h, extra100=0, ordinaryAfter68=2h` passes W3 even though `extra=31h` requires Sat `11:00–12:00` (hour 70 > 68), which must be `extra100 ≥ 1h`. | **Mandatory (L04 implementation):** Enforce in clean-context preclassified validation: (i) `ordinaryAfter68Seconds <= satOrdinaryCapSeconds` (`14400` if closing Sat is working, else `0`), and (ii) whenever `totalEffectiveSeconds > 244800` (68h), `extra35Seconds <= 21600 * nonHolidayWeekdays` (equivalently any closing-Saturday extra above weekday capacity must be in `extra100`). Add both counterexamples to `W21`/`W22` → `invalid(preclassified-inconsistent)`. |
| **L04-AUD-M3** | **Medium** | C-L04-03 · [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md) (§I2) vs [SalaryCalculator.tsx](../../src/components/calculators/SalaryCalculator.tsx#L75-L83) | **N04 cross-route lifecycle & full-draft validation gaps:** (a) `SalaryCalculator` holds form state in local `useState` on `/calculadoras/salario`, while I2 says *"route changes … invalidate outstanding confirmations"* yet requires previewing current vs proposed values and committing atomically *"on the same draft"*. Cross-route handoff lifecycle is underspecified. (b) Replacing `paid-overtime` from `10,000.00` down to `1,274.65` on a draft with existing `union-dues = 50,000.00` drops pre-dues net from `RD$53,440.15` to `RD$46,274.45`, making net `-RD$3,725.55` (`invalid` in N04, `ADV-N04-DUES-OVERFLOW`). Also unspecified when unrelated destination `commission` is malformed or `performance-incentive` lacks checkbox confirmation. | **Mandatory (L04 implementation):** (1) Define exact volatile handoff lifecycle (stage unconfirmed volatile candidate in memory only—never URL/`localStorage`—and run `preparePaidOvertimeTransfer` + explicit confirmation **on** `/calculadoras/salario` against live draft state, expiring on reload/reset/unmount without resurrecting on back-nav, OR inline N04 direct draft); (2) pre-mutation validation must run full `calculatePayroll` preserving ALL existing `additionalItems` (`commission`, `performance-incentive`, `union-dues`, checkboxes, `sectorMinimum`), mutating ONLY `additionalDraft["paid-overtime"]` on acceptance and rejecting without mutating ANY slot on `union-dues` overflow or malformed/unconfirmed unrelated fields. Add explicit unit + Chromium tests for both. |
| **L04-AUD-M4** | **Medium** | C-L04-04 · [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md), [L110-L114](../LABOR_L04_PREPARATION.md) (§B1, §B3, §B4) | **Three unrepresented Bonificación boundaries:** (a) `38.a` with 1-day 2026 overlap and verified earnings `RD$0.03` yields `rawCap = 0.00472… → q = "0.00"` (`roundedToZero: true`, `ADV-BON-CAP-ZERO`), breaking B3's `sumOfCaps >= cap > 0` check on valid positive input. (b) `relationship = "ongoing-at-close"` when `asOfDate < 2026-12-31` (e.g., today `2026-12-07`) has no assigned status/code (`invalid` vs `unknown`), and no test confirms an already-exited 2026 worker (`ended <= asOfDate < 2026-12-31`) still receives `cap-only`. (c) Known `actualPaymentDate` paired with confirmed `profits <= 0` is not explicitly rejected (`invalid`). | **Mandatory (L04 implementation):** (1) Handle `rawCap > 0 && q(rawCap) === "0.00"` as `cap: calculated("0.00", roundedToZero: true)` and positive-profit `gross`/`infotep` as `calculated("0.00", roundedToZero: true)` without tripping `cap > 0`; (2) specify deterministic status/code for `ongoing-at-close` before `2026-12-31` and add acceptance test for exited-in-2026 `cap-only` when `asOfDate = 2026-12-07`; (3) reject known `actualPaymentDate` when `profits <= 0` as `invalid(payment-date-with-no-profit)`. |
| **L04-AUD-L1** | **Low** | [LABOR_L04_FIXTURES.md](../LABOR_L04_FIXTURES.md), [L83](../LABOR_L04_FIXTURES.md) · [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md) | **(a)** Missing `roundedToZero: true` fixtures for overtime (`M=1,000, 1s@35% → 0.00`, `ADV-OT-ROUND-ZERO`) and INFOTEP (`gross=0.99 → 0.00` vs `1.00 → 0.01`, `ADV-INFOTEP-BOUNDARY`). **(b)** `H13` mentions a shift ending at a holiday's first midnight without noting that an 8h pure night shift cannot fit in `21:00–00:00` (applies to mixed/short shift testing non-overlap precedence). **(c)** Clarify mid-year fixed raise and full-month December requirement under `38.b`/`38.c`. **(d)** Note `ADV-BON-RESIDUAL-OVER-POOL` (`P=0.10`, 2 workers → `0.02 > 0.01`) and 51-week 2026 coverage (`2026-01-03..2026-12-26`, `ADV-2026-WEEKS`) in UI disclosures. | **Recommended for L04 implementation:** Add the two `roundedToZero` fixtures, clarify `H13` and `38.b`/`38.c` December fixed-wage wording, and include concise UI notes for individual rounding convention and 51 full 2026 legal weeks. |

**Mandatory test-first & adapter requirement confirmed:** Dedicated unit test suites for all three financial form adapters (`overtime/night`, `profit-sharing`, and `paid-overtime transfer`) testing raw strings/events separately from domain functions (`A01`–`A09`), plus durable RED/GREEN replayable evidence, are **mandatory** during L04 implementation per [TEST_PLAN.md](../TEST_PLAN.md) and [LABOR_L04_FIXTURES.md](../LABOR_L04_FIXTURES.md).

---

## 6. Assessment of Exclusions, Usability & Input Sufficiency

- **Proposed exclusions — all justified and appropriately narrow:**
  - `ordinary-after-68` (C-L04-02): Narrowest legally defensible exclusion; retains full calculation for all `>68h` weeks whose post-68h hours are extraordinary (`H06`–`H08`).
  - `weekly-rest-work`, `holiday-work`, `local-nonworking-day`, `mixed-shift`, `night-overtime`, `art-150`, non-8/44 schedules: Necessary to prevent unverified premium stacking, compensatory-rest ambiguity (art. 164), or misclassification.
  - `partial-exercise-38b` (1–<3y exit during fiscal year): Justified by the verified statutory/regulatory gap in Decreto 258-93 art. 38(b) vs art. 38(d) and CT art. 223.
  - 2027 ISR/net `N/D` on 2026 bonificación (and 2028+ INFOTEP `N/D`): Correctly preserves calculable 2026 gross entitlements and 2027 INFOTEP withholding while honoring the approved 2027 fiscal block.
- **Usability & input-sufficiency challenge:**
  - **C-L04-01 (Detailed mode ergonomics):** Requiring users to manually enter 8 dated slices × 2 interval series (~20+ clock inputs) creates avoidable friction. **Recommendation (no domain weakening):** Keep the strict 8-slice interval domain contract (bare scalar hours cannot safely detect `>21:00` mixed shifts, `>12:00` Sat noon, or break work), and provide an adapter-level **8/44 schedule template + per-day exception editor** requiring explicit confirmation before emitting canonical intervals.
  - **C-L04-04 (Minimum company data):** Mathematically, positive art. 38(e) allocation requires `art. 227 net profit` (`P`) and `sumOfCaps` (`Σ_caps`) — no smaller company subset can determine proration. Requiring `sourceSubjectCap` and `positiveCapWorkerCount` adds strong anti-contradiction integrity, though ordinary workers rarely possess full HR census totals; therefore the UI must make **`cap-only` ("Tope legal máximo individual — sin datos de empresa")** a first-class, low-friction primary path while keeping **Confirmed zero (`profits ≤ 0`)**, **Unknown (`cap-only`)**, **Verified gross entitlement** (no unverified hypothetical/conditional estimate fabricated as entitlement), **Worker INFOTEP (0.5%)**, and **Net (`N/D` 2027)** visually and programmatically distinct.

---

## 7. Outstanding Technical Checks & Quality Gates (Fresh Execution)

Executed fresh on `2026-12-07` (`Node v26.13.0`, `npm 11.20.0`, zero source or config edits):

| Gate | Command | Exit | Exact Result | Evidence Label |
|---|---|---:|---|---|
| Lint | `npm run lint` | 0 | 0 errors, 0 warnings | **Independent** |
| Typecheck | `npm run typecheck` | 0 | 0 errors | **Independent** |
| Full unit suite | `npm run test` | 0 | **19 files, 391/391 passed** (existing Vite CJS/ESM config warning) | **Existing suite** |
| Domain coverage | `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.reporter=text` | 0 | **99.43% Stmts · 97.82% Branch · 100% Funcs · 99.88% Lines** (matches approved L03 R1 baseline exactly) | **Existing suite** |
| Production build (Turbopack) | `npm run build` | 0 | Next.js 16.5.0, **16/16 static outputs**. Run 1 reproduced known non-fatal warm-cache panic (`L03-AUD-L2`, still exited 0); Run 2 auto-cleared cache and compiled cleanly in `2.1s` with 0 panics. | **Independent** |
| Webpack fallback diagnosis | `npm run build -- --webpack` + `npx tsc --showConfig` | 0 | **Compiled cleanly in `6.7s`, 16/16 static outputs**; `tsc --showConfig` emitted valid JSON. | **Independent** |
| Full Chromium E2E | `npm run test:e2e -- --project=chromium --retries=0` | 0 | **82/82 passed** (`31.8s`, 0 retries) against fresh production server. | **Existing suite** |
| Whitespace | `git diff --check && git diff --check 553a06e` + Python untracked check | 0 | 0 whitespace issues across tracked and all 5 untracked L01/L04 docs. | **Independent** |

- **Root-cause diagnosis (environment limitations vs regressions):** Inspection of Codex’s build logs (`build.log`, `build-webpack.log`) and Next.js’s `runTypeScriptCli.js` confirms **zero application or configuration regressions**:
  1. Codex's Turbopack error (`binding to a port: Operation not permitted (os error 1)` inside PostCSS/CSS worker for `geist`) is a **Codex sandbox loopback-socket restriction**; it did not occur in our environment.
  2. Codex's webpack error (`Could not parse output from TypeScript's --showConfig`) occurred in `getTypeScriptConfigurationCli` (which spawns `tsc --showConfig --pretty false` with `detached: true` and runs `JSON.parse(stdout)`); both `npm run build -- --webpack` and `npx tsc --showConfig` succeeded cleanly here without any change to `tsconfig.json` or `next.config.ts`.

---

## 8. Repository Integrity & Preserved Gates

- **Read-only audit verified:** Initial and final `git status --short` are identical; zero files modified inside `repository root`; zero Git writes; zero dependency changes; zero L05 work.
- **L03 R1 evidence archive:** `(cd "${DEVENGO_L03_R1_EVIDENCE:?}" && sha256sum --quiet -c SHA256SUMS)` exited `0` (**60/60 OK**).
- **Protected & historical-review SHA-256 hashes (all matched trusted baselines in [L03_AGY_R1_REVIEW.md](L03_AGY_R1_REVIEW.md)):**
  - Historical reviews: `L01_CODEX_REVIEW.md` (`500a2563…`), `L01_CODEX_R1_REVIEW.md` (`d100d547…`), `L01_CODEX_R2_REVIEW.md` (`e73c0f25…`), `L02_CODEX_REVIEW.md` (`9477b96e…`), `L03_AGY_PREPARATION_REVIEW.md` (`907f86b2…`), `L03_AGY_IMPLEMENTATION_REVIEW.md` (`ca26bdc8…`), `L03_AGY_R1_REVIEW.md` (`869b2869…`).
  - Dependencies & schema v1: `package.json` (`a42c79e7…`), `package-lock.json` (`12d002d4…`), `src/lib/storage/scenario-schema.ts` (`2dc42636…`).
  - Fiscal engine (`src/domain/payroll/*`, `src/domain/taxes/salary-isr.ts`, `src/domain/regulations/payroll-*.ts`), G01-R18 files (`Header.tsx`, `ToolCard.tsx`, `globals.css`), and `src/domain/regulations/labor-rules.ts` (no premature L04/L05 rules or 2027 enablement) all intact.
  - Prior approvals (G01–G03, L01, L02 R2, L03 R1), local-only privacy, 2027 payroll block, all four L05 blockers (`C-L05-01..04`), `D-05`, and `D-08` remain preserved and pending.

---

## 9. Recommended Owner Decisions & Evidence Index

- **Recommended Owner Decisions before authorizing L04 implementation:**
  1. Adopt **`P-L04-01`** (default 8/44 daytime regime, Sat-noon week, detailed & preclassified paths, standalone pure night shift) **subject to `L04-AUD-M1` and `L04-AUD-M2`**.
  2. Adopt **`P-L04-02`** (exact-second 68h split and narrow `ordinary-after-68` exclusion).
  3. Adopt **`P-L04-03`** (explicit same-employer, same-month N04 direct `paid-overtime` replacement) **subject to `L04-AUD-M3`**.
  4. Adopt **`P-L04-04`** (2026 bonificación caps, reconciled `38(e)` aggregate, separate 0.5% worker INFOTEP, 2027 ISR/net `N/D`) **subject to `L04-AUD-M4`**.
  5. Keep `D-05`, `D-08`, all four L05 blockers, and L06/G04 verification items (`L03-AUD-L2`, official calculator/SUIR parity, manual screen-reader speech, native 200% zoom, Firefox/WebKit) open.

- **Reproducible Audit Evidence Index (private audit evidence):**
  - `l04_independent_oracle.py` · SHA-256 `35691625f5313d57f2277bd008558f487c7292b562e7e968a0407d597e3995d2` · Repro: `python3 "${DEVENGO_AUDIT_EVIDENCE:?}/l04_independent_oracle.py"`
  - `l04_independent_oracle_output.json` · SHA-256 `fdd893019c236e4d480c8b78839f8806770cce21c6edcc7a65455b0d4525eb95`
  - Audited L04 deliverables (unchanged): [LABOR_L04_PREPARATION.md](../LABOR_L04_PREPARATION.md) (`62b376f6…`), [LABOR_L04_FIXTURES.md](../LABOR_L04_FIXTURES.md) (`46afc21c…`).

Stopping here for the owner's decision on `P-L04-01` through `P-L04-04` and mandatory conditions `L04-AUD-M1` through `L04-AUD-M4`.
