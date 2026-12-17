# Devengo — Independent Audit Standard

**Version 1.1 · Adopted by the owner on 2026-12-17.**

## 1. Purpose and authority

This standard applies to any independent reviewer, regardless of agent, model, or reasoning effort. Its purpose is to establish whether an implementation is correct within its approved scope, not merely whether its tests pass.

Read repository instructions, the authorized checkpoint, `PROGRESS.md`, `docs/CALCULATION_SPEC.md`, applicable contracts, fixtures, design and test specifications, and previous reviews. Follow the owner-approved scope and decisions. This standard supplements those documents; it does not authorize new features, override approved legal policies, or change gates. Report conflicts rather than resolving them silently.

The implementer must not be the sole independent auditor of its own changes. Disclose prior involvement. The owner alone approves checkpoints. Remain read-only with respect to source, documentation, dependencies, Git state and approval records unless expressly authorized. Temporary audit scripts, test outputs and browser captures are permitted outside the repository (or in existing ignored output locations). Do not commit, deploy, install dependencies, or start subsequent checkpoints without authorization.

## 2. Audit workflow

### A. Establish the review boundary

- Record checkpoint, revision, branch, HEAD, comparison baseline, reviewer and implementation roles where relevant, and authorized scope. Keep private session identifiers, account details and individual evaluations in owner-controlled records.
- Inspect tracked and untracked substantive changes, including new files omitted by ordinary `git diff`.
- Identify approved requirements, exclusions, open conditions, prior findings and affected shared components. Establish a requirement-to-evidence matrix.
- Capture initial repository state and hashes of relevant protected files and historical reviews. Do not alter unrelated owner changes.
- Choose risk-based probes before executing the existing suite. A closure review focuses on prior findings and nearby regressions; an initial review also searches broadly within the authorized feature. A gate review checks integrated behavior.

### B. Verify rules and calculations independently

For legal or financial checkpoints:

- Trace each material formula, eligibility condition, threshold, effective date and exception to the approved specification and evidence. Where new legal verification is authorized or a material discrepancy arises, consult primary sources, exact articles, amendments, applicable dates and relevant jurisprudence. Record links and pinpoint references. Distinguish entitlement from tax treatment, legal requirements from interpretations, and technical conventions from product scope choices.
- Maintain a primary-source evidence ledger for each material legal claim: authority, document title/number, direct URL, article/page/paragraph, short supporting excerpt or precise paraphrase, publication and effective dates, access date, and verification status. Identify the applicable version and distinguish direct reading from search snippets, indexes, secondary summaries and reviewer citations. A located judgment is not a judgment reviewed in full; state which passages were actually inspected and whether the holding resolves the precise issue.
- For current applicability, check official publication and amendment records, including transitional provisions where relevant. Record the search scope and date. Absence of search results is not proof that no amendment exists; qualify negative findings and identify any missing official confirmation. Do not equate a bill, announcement, publication date and effective date.
- Do not infer that an inaccessible source confirms a claim. Report unresolved conflicts and source-access limitations. Do not reopen settled legal research without material new evidence.
- Build an independent numerical oracle using Python `Decimal` or equivalent exact decimal arithmetic, not the application engine or copied implementation logic. Use approved formulas, rounding conventions and civil-date rules; record inputs, expected values, actual values and differences. Verify monetary outputs to the specified cent-level tolerance. For date checks, independently derive interval boundaries and expected states.
- Make the oracle reproducible: record formula references, input units, precision, rounding mode and rounding stage, expected/actual values and differences for each numeric case. Report counts separately for numerical/date checks, inspection-only state cases and executable probes; do not label all fixtures independently executed when some are documentary. Verify the oracle itself with representative hand calculations or an alternative derivation.
- Verify component totals, rounding residuals, annual/monthly reconciliation, gross/net distinctions, and double-counting safeguards where applicable. A missing or unsupported component must never silently become zero or a complete total.
- Official calculator parity may be claimed only if actually tested; distinguish independent arithmetic reconciliation from official parity.

### C. Challenge the implementation

Inspect input schemas, domain logic, adapters, UI transformations and output types. Verify the entire path from user input to displayed result, not only pure calculation functions.

Use applicable adversarial families:

| Family | Examples |
|---|---|
| Eligibility | Yes / no / unknown; unsupported regime; disputed or missing facts |
| Boundaries | Before / at / after thresholds; month-end; leap day; exact anniversaries; coverage years |
| Intervals | Gaps, overlap, reversed dates, partial periods, empty sets, out-of-coverage dates |
| State transitions | A → B → A; valid → invalid → valid; populated → empty → populated; actual ↔ forecast; zero confirmation changes |
| Money | Zero, missing, negative, extreme allowed values, precision, partial/full/unknown payments |
| Integration | Independent offer A/B state, single source of truth, incomplete totals, saved/restored scenarios |
| Presentation | Stale values, misleading labels, omitted warnings, unavailable states, accessible announcements |

For cross-component consistency, first establish that both facts refer to the same employment identity, concept, currency, gross/net basis and applicable civil-date interval. Check full versus partial periods, lookback windows, accrual versus receipt dates, and whether evidence is confirmed or unknown. Do not treat facts from disjoint periods as contradictions. When overlap or classification cannot be established, use the approved unavailable/unsupported state rather than inventing a match. Test contradictory and compatible cases, including different periods and missing history.

For pre-implementation contract audits, walk concrete counterexamples through schemas and result unions. Verify that every rule has sufficient inputs, every outcome is representable, error precedence is deterministic, and global invalidity is distinguished from component invalidity. Review exclusions for necessity and user-facing clarity. Do not claim executable feature verification before code exists.

Treat these as risk families, not an exhaustive mandatory Cartesian product. Select applicable combinations and explain significant omissions. For every prior finding, reproduce the original counterexample on the current version and challenge neighboring cases. Inspect whether regression tests assert meaningful outcomes rather than implementation details. When authorized and feasible, demonstrate that a regression fails on the vulnerable version using a safe isolated copy; never mutate the working tree to recreate a bug.

### D. Execute independent browser checks

For UI changes, use real browser interaction against the local application, preferably a production build for final verification. Do not rely exclusively on screenshots, code inspection, or existing E2E tests.

- Create independent Playwright probes or equivalent when feasible. Exercise real keyboard input, focus, blur, partial entry, clearing, changes in eligibility and restoration of previous states.
- Identify consumers of changed shared components/contracts and test risk-relevant behaviors in affected tools. Explicitly list consumers not tested and why.
- Check visible amounts, unavailable states, warnings, labels, error explanations, responsive layout, both themes and accessibility according to the checkpoint requirements.
- Reuse completed owner manual verification when its scope still applies. Repeat a check only for a material change, conflicting evidence or a mandatory gate requirement.
- Inspect live-region changes independently from visible values; automated accessibility checks and DOM live-region text are not evidence of actual screen-reader speech. Record manual screen-reader, zoom and browser coverage separately.
- Check local-only processing, requests, URLs, explicit saving, storage compatibility and disclosure of omitted values. Use synthetic data only; do not expose private input values in audit artifacts.

### E. Run the required quality gates

Use repository-defined commands and thresholds. For Devengo, run applicable lint, typecheck, full unit suite, domain coverage, production build, required E2E suites, and whitespace checks (including substantive untracked files). Record exact commands, exit status, counts, coverage metrics, and relevant environment details. Do not weaken assertions, skip failures, or silently substitute a narrower suite. If tooling fails, investigate within authorized permissions; report checks that could not run.

High coverage measures exercised code, not correctness across all possible states. Passing suites do not override a reproducible material defect.

### F. Verify integrity and preserve evidence

- Compare final repository state to the initial snapshot; verify protected files, relevant historical review hashes, dependency manifests/lockfiles, storage schemas, prior approvals and downstream conditions.
- Preserve independent scripts, expected/actual outputs, logs and relevant screenshots in a clearly identified audit output directory outside tracked source. Provide usable paths, reproduction commands, runtime versions and required setup. Include a manifest of material artifacts with SHA-256 hashes where feasible. Distinguish temporary paths from durable evidence; recommend an owner-controlled archive and request authorization before copying into tracked or persistent project locations. Never include secrets or real salary data. If artifacts are inaccessible or temporary, say so explicitly; a path alone is not proof of reproducibility.
- Treat original audit reports as immutable historical evidence. Before substituting a public copy, preserve the exact original bytes in a private archive outside the repository and verify the archived SHA-256 against the original. Mark the public copy as sanitized, summarize the metadata removed and preserve the findings, verdict and verification results. Record any later substantive correction in a separate document.
- Compare historical review hashes against previously recorded trusted values when available, not only start/end snapshots. Distinguish unchanged during the audit from identical to an approved baseline.
- Do not claim files were preserved or checks completed without evidence. Report incidental generated files or unexpected changes.

## 3. Evidence labels

Use these labels where material to the verdict:

- **Independent:** reproduced through a separate oracle, probe or direct verification.
- **Existing suite:** confirmed by an existing automated test, without independent reproduction.
- **Inspection:** inferred from reading code or documentation.
- **Not verified:** unavailable, out of scope, or not executed; state the reason and impact.

Do not present an implementation report as independent evidence. Do not invent findings to demonstrate rigor. A screenshot supports the captured state, not every transition or accessibility behavior.

## 4. Findings and verdicts

Classify by impact, likelihood and scope, not by how difficult the fix is.

| Severity | Typical meaning |
|---|---|
| Critical | Severe security/privacy breach, pervasive corruption, or catastrophic incorrect behavior |
| High | Material incorrect amount, eligibility, legal treatment, or significant user harm |
| Medium | Meaningful validation, state, integration, accessibility or disclosure defect |
| Low | Limited-impact presentation, documentation or maintainability defect |

Each finding must include: ID, severity, requirement, file/line, prerequisites, reproduction steps, expected vs actual result, impact, evidence, and suggested correction or acceptance test. Distinguish a confirmed defect from a hypothesis or optional improvement. Use `closed`, `partly open`, `open`, or `not verified` for historical findings.

- **PASS:** required evidence supports the approved scope; no material unresolved defects or mandatory checks missing.
- **PASS WITH OBSERVATIONS:** no material blockers; remaining limitations or observations are explicitly non-blocking under the approved gate, with disposition and destination checkpoint where applicable.
- **BLOCKED:** a material defect, unmet mandatory requirement, or missing evidence prevents a defensible approval. A medium finding may block if its impact warrants it. Unresolved downstream conditions do not automatically block an unrelated checkpoint if explicitly isolated by the approved gates.

For a pre-implementation `PASS WITH OBSERVATIONS`, mandatory implementation conditions may be carried forward only when the underlying rule is sufficiently established, the correction is bounded, and no unresolved material ambiguity prevents safe implementation. Give each condition an ID, exact required behavior, acceptance cases, destination checkpoint and rationale for deferral. Require owner adoption before implementation and independent executable closure before final checkpoint approval. If the correction requires a new material legal interpretation or an unresolved architecture decision, return `BLOCKED` instead. Do not use severity alone to decide readiness.

Provide a recommendation only. Do not mark a checkpoint approved, waive requirements, or advance work. State what evidence is necessary to clear a blocker.

## 5. Required report format

Use concise English; preserve Spanish legal terms and product UI wording.

1. **Verdict and recommendation:** checkpoint/revision, baseline, scope, approval recommendation and decisive reasons.
2. **Acceptance/closure matrix:** requirement or finding ID, result, evidence label and reference.
3. **New findings:** severity, reproducible evidence and impact; clearly say if none were found.
4. **Independent checks:** adversarial cases, mathematical/date oracle where applicable, expected/actual comparisons, and browser evidence.
5. **Quality gates:** commands, exit codes, unit/E2E counts, coverage, build and whitespace results.
6. **Integrity:** tracked/untracked inventory summary, protected-file checks, historical review hashes, dependency and approval status.
7. **Limitations and remaining conditions:** distinguish deferred approved work from missing mandatory evidence; identify responsible checkpoint.
8. **Evidence index:** scripts, logs, screenshots and commands; state whether paths are temporary or durable.

## 6. Continuous improvement

For Devengo, lessons from L01/L02 include: separate entitlement, forecast and payable balance; distinguish unknown from zero; validate complete interval identity and ordering; test empty schedules and restored drafts; verify consistent anniversary pairs; reconcile annual results to the same scenario; check independent live-region updates and disclosures after restoration. Apply these lessons when relevant without broadening scope.

Lessons from L03 preparation: verify overlapping vacation/notice intervals; align cross-component salary facts to the same lookback period; check credit identity and period attribution, payment against zero entitlement, nonempty credit references and deterministic validation precedence. Preserve independent oracle and browser evidence, and distinguish a legal source located from one directly reviewed. These examples are risk prompts, not new legal rules or approved product scope.

The owner may evaluate audit performance using detection of errors/cases (25%), technical rigor (20%), independent tests (15%), browser validation (15%), finding accuracy (10%), reproducibility (10%), and instruction compliance (5%). Mark non-applicable or unobserved capabilities explicitly rather than assuming competence. Scores are qualitative and comparable only with due regard for task scope and reasoning effort; they never determine the product verdict. Keep individual ratings and performance evaluations in private owner-controlled records.

**Core rule:** Try to falsify correctness with independent evidence, then recommend approval only when the evidence supports it.
