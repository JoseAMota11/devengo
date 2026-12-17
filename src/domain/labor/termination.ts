import { FiscalDecimal } from "../money";
import { laborParameters, type LaborRuleId } from "../regulations/labor-rules";
import { calculateChristmasSalary } from "./christmas";
import { civilDate, invalid, schemaInvalid, trace, type LaborIssue } from "./contracts";
import { noticeEntitlement, severanceEntitlement } from "./termination-indemnities";
import { terminationInput, type ParsedTermination } from "./termination-input";
import { aggregateBalances, reconcilePayment, validateCreditReferences } from "./termination-payments";
import type { ComponentReason, Entitlement, GlobalReason, TerminationResult } from "./termination-result";
import { calculateVacation, type VacationComponent } from "./vacation";

export type { TerminationInput } from "./termination-input";
export type { TerminationResult } from "./termination-result";

function sharedIssues(data: ParsedTermination, today: string): LaborIssue[] {
  const issues: LaborIssue[] = [];
  const { startDate, exerciseDate, endDate, asOf, priorAnnualSettlements, actualVacationRanges } = data;
  if (exerciseDate < startDate || exerciseDate > endDate) issues.push({ code: "exercise-outside-employment", path: "exerciseDate" });
  if (asOf < endDate || asOf > today) issues.push({ code: "assessment-outside-range", path: "asOf" });
  const applicable = startDate <= laborParameters.historicalSettlementCutoff;
  if (applicable === (priorAnnualSettlements === "not-applicable")) {
    issues.push({ code: "annual-settlement-applicability", path: "priorAnnualSettlements" });
  }
  if (actualVacationRanges !== "unknown") {
    actualVacationRanges.forEach((range, index) => {
      const path = `actualVacationRanges.${index}`;
      if (range.from > range.to || range.from < startDate || range.to > endDate) {
        issues.push({ code: "vacation-range-outside-employment", path });
      }
      const previous = actualVacationRanges[index - 1];
      if (previous && range.from <= previous.to) issues.push({ code: "vacation-ranges-overlap-or-order", path });
    });
  }
  return issues;
}

function eligibility(data: ParsedTermination): GlobalReason | null {
  const { from, untilExclusive } = laborParameters.coverage;
  if (data.endDate < from || data.endDate >= untilExclusive || data.asOf < from || data.asOf >= untilExclusive) return "coverage";
  const protections = Object.values(data.protections);
  const vacations = data.actualVacationRanges === "unknown" ? [] : data.actualVacationRanges;
  if (protections.includes("yes") || vacations.some(({ from, to }) => from <= data.exerciseDate && to >= data.exerciseDate)) {
    return "desahucio-without-effect";
  }
  if (data.otherProhibitionOrDispute === "yes" || vacations.some(({ from }) => from > data.exerciseDate && from <= data.endDate)) {
    return "prohibition-or-dispute";
  }
  if (protections.includes("unknown") || data.otherProhibitionOrDispute === "unknown") return "eligibility-unknown";
  if (data.regime !== "ordinary-private-nonsectorized") return "employment-type";
  if (data.contractType !== "indefinite") return "contract-type";
  if (data.cause !== "employer-desahucio") return "termination-cause";
  if (data.startDate < laborParameters.laborCodePromulgation) return "pre-1992-service";
  if (data.priorAnnualSettlements === "unknown" || data.priorAnnualSettlements === "yes") return "law-187-07";
  if (data.nonstandardTermsOrAdvances !== "no") return "complex-history";
  if (data.continuousSingleEmployer !== "yes") return "continuity-unconfirmed";
  if (data.completionConfirmed !== "yes") return "termination-unconfirmed";
  if (data.writtenCommunication !== "yes" || data.authorityReportedWithin48h !== "yes") return "formality-unconfirmed";
  return null;
}

function actualEarningsInterval(data: ParsedTermination) {
  const { startDate, endDate } = data;
  const firstActual = startDate < laborParameters.coverage.from ? laborParameters.coverage.from : startDate;
  return ({ from, to }: { from: string; to: string }) =>
    from >= firstActual && to <= endDate && from <= to && from.slice(0, 7) === to.slice(0, 7);
}

function christmasEntitlement(data: ParsedTermination): Entitlement {
  const { christmas, startDate, endDate } = data;
  const rules = trace(["LAB-REG-REAL"]);
  if (christmas.state === "unknown") {
    const reason = christmas.hasUnclassifiedVariablePay === "yes" ? "unclassified-variable-pay" : "christmas-earnings-unknown";
    return { ...rules, state: "unavailable", reason };
  }
  if (christmas.rows.some((row) => row.kind === "forecast")) {
    return { ...rules, state: "invalid", issues: [{ code: "forecast-after-exit", path: "christmas.rows" }] };
  }
  if (christmas.incompleteCommissionEvidence?.some(actualEarningsInterval(data))) {
    return { ...rules, state: "invalid", issues: [{ code: "earnings-gap", path: "christmas.rows" }] };
  }
  // Ask L02 for accrued entitlement only. Reconcile and reject incompatible payment claims in L03.
  const result = calculateChristmasSalary({
    scenario: {
      year: laborParameters.christmasYear,
      employment: { regime: "private-non-sectorized-indefinite", startDate, exitDate: endDate },
      actualCutoff: endDate,
      rows: christmas.rows,
      commissionsConfirmedOrdinary: christmas.commissionsConfirmedOrdinary,
      hasUnclassifiedVariablePay: christmas.hasUnclassifiedVariablePay,
    },
    paymentHistory: { state: "none-paid" },
  });
  if (result.status === "invalid") return { ...rules, state: "invalid", issues: result.issues };
  if (result.status === "unsupported") {
    return { ...trace(result.ruleIds), state: "unavailable",
      reason: result.reason === "coverage" ? "coverage" : "unclassified-variable-pay" };
  }
  const { paymentDueDate, certificateRequired, isrExempt, tssContributory, warnings } = result;
  const detail = { paymentDueDate, certificateRequired, isrExempt, tssContributory, warnings, ...trace(result.ruleIds) };
  return result.accrued.amount === "0.00"
    ? { ...detail, state: "zero", gross: "0.00",
      zeroReason: result.earnings.actual === "0.00" ? "confirmed-no-ordinary-earnings" : "rounded-to-cent-zero" }
    : { ...detail, state: "valued", gross: result.accrued.amount };
}

function salaryContradicted(data: ParsedTermination, salary: string | null) {
  if (salary === null) return false;

  const { vacation, christmas } = data;
  if (vacation.state === "provided" && vacation.habitualMonthlyRemuneration !== "unknown") {
    const habitual = vacation.habitualMonthlyRemuneration;
    if (habitual.hasVariablePay === "yes" || (habitual.kind === "fixed-monthly" && habitual.monthly !== salary)) return true;
  }
  if (christmas.hasUnclassifiedVariablePay === "yes") return true;
  if (christmas.state === "unknown") return false;

  const applicable = actualEarningsInterval(data);
  if (christmas.incompleteCommissionEvidence?.some(applicable)) return true;
  // A zero-confirmed row cannot establish positive pay, whether it lists salary or commissions.
  const actual = christmas.rows.filter((row) => row.kind === "actual" && applicable(row) &&
    (!row.zeroConfirmed || (row.ordinary === "0.00" && row.ordinaryCommissions === "0.00")));
  if (actual.some((row) => row.ordinaryCommissions !== "0.00")) return true;

  const months = new Map<string, typeof actual>();
  for (const row of actual) {
    if (new FiscalDecimal(row.ordinary).gt(salary)) return true;
    const month = row.from.slice(0, 7);
    const group = months.get(month) ?? [];
    group.push(row);
    months.set(month, group);
  }
  for (const group of months.values()) {
    group.sort((a, b) => a.from.localeCompare(b.from));
    // A duplicate or overlapping claim cannot establish an excess by being counted twice.
    if (group.some((row, index) => index > 0 && row.from <= group[index - 1]!.to)) continue;
    const monthlyEarnings = group.reduce((total, row) => total.plus(row.ordinary), new FiscalDecimal(0));
    if (monthlyEarnings.gt(salary)) return true;
  }
  return false;
}

function vacationLine(component: VacationComponent): Entitlement {
  const detail = { isrExempt: component.isrExempt, tssContributory: component.tssContributory,
    accrualPeriod: component.accrualPeriod, ...trace(component.ruleIds) };
  if (component.state === "not-calculated") return { ...detail, state: "unavailable", reason: component.reason };
  if (component.amount === "0.00") {
    return { ...detail, days: component.days, state: "zero", gross: "0.00",
      zeroReason: component.zeroReason ?? "rounded-to-cent-zero" };
  }
  return { ...detail, days: component.days, state: "valued", gross: component.amount };
}

function vacationEntitlements(data: ParsedTermination): [Entitlement, Entitlement] {
  const { vacation, startDate, endDate, actualVacationRanges } = data;
  const unavailable = (reason: ComponentReason, rules: LaborRuleId[] = ["LAB-VAC-PER"]): Entitlement =>
    ({ state: "unavailable", reason, ...trace(rules) });
  const pair = (line: Entitlement): [Entitlement, Entitlement] => [line, line];

  if (vacation.state === "unknown") return pair(unavailable("vacation-history-incomplete"));
  if (vacation.habitualMonthlyRemuneration === "unknown" || vacation.habitualMonthlyRemuneration.kind === "unknown-monthly") {
    return pair(unavailable("vacation-remuneration-unknown", ["LAB-VAC-HAB"]));
  }

  const result = calculateVacation({
    regime: "ordinary",
    contractType: "indefinite",
    startDate,
    assessment: { kind: "termination", endDate, cause: "employer-desahucio" },
    habitualMonthlyRemuneration: vacation.habitualMonthlyRemuneration,
    accrualHistory: vacation.accrualHistory,
    actualVacations: actualVacationRanges,
  });
  if (result.status === "invalid") return pair({ state: "invalid", issues: result.issues, ...trace(["LAB-VAC-PER"]) });
  if (result.status === "blocked") return [
    { state: "blocked", boundary: "vacation-service-year-five", decisionId: result.decisionId, ...trace(result.ruleIds) },
    unavailable("vacation-adapter-blocked", result.ruleIds),
  ];
  if (result.status === "unsupported") {
    switch (result.reason) {
      case "coverage": case "date-convention-edge": case "variable-pay":
      case "vacation-history-incomplete": case "multiple-pending-periods":
        return pair(unavailable(result.reason, result.ruleIds));
      default: return pair(unavailable("vacation-history-incomplete", result.ruleIds));
    }
  }

  const acquired: Entitlement = result.acquired
    ? vacationLine(result.acquired.component)
    : { state: "zero", gross: "0.00", days: 0, zeroReason: "no-outstanding-acquired-period",
      isrExempt: false, tssContributory: true, ...trace(["LAB-VAC-PER", "LAB-VAC-COMP", "TAX-VAC"]) };
  return [acquired, result.proportional ? vacationLine(result.proportional) : unavailable("vacation-history-incomplete")];
}

export function calculateTermination(input: unknown, today: string): TerminationResult {
  const parsed = terminationInput.safeParse(input);
  if (!parsed.success) return schemaInvalid(parsed.error);
  if (!civilDate.safeParse(today).success) return invalid([{ code: "schema", path: "today" }]);
  const data = parsed.data;
  const references = validateCreditReferences(data);
  const issues = [...sharedIssues(data, today), ...references.issues];
  if (issues.length) return invalid(issues);

  const reason = eligibility(data);
  if (reason) {
    const rules = reason === "law-187-07" || reason === "complex-history" ? ["LAB-TERM-187"] as const : ["LAB-DES-ELEG"] as const;
    return { status: "unsupported", reason, ...trace([...rules]) };
  }
  const salary = data.terminationBase.state === "fixed-monthly" && data.terminationBase.invariableOrdinaryLookback === "yes"
    ? data.terminationBase.monthly : null;
  const christmas = christmasEntitlement(data);
  const contradictoryBase = salaryContradicted(data, salary);
  const [vacationAcquired, vacationProportional] = vacationEntitlements(data);
  const reconcile = (key: keyof typeof data.paymentHistory, amount: Entitlement) => reconcilePayment(key, amount, data, references.indexed);
  const components = {
    notice: reconcile("notice", noticeEntitlement(data, salary, contradictoryBase)),
    severance: reconcile("severance", severanceEntitlement(data, salary, contradictoryBase)),
    christmas: reconcile("christmas", christmas),
    vacationAcquired: reconcile("vacationAcquired", vacationAcquired),
    vacationProportional: reconcile("vacationProportional", vacationProportional),
  };
  return {
    status: "ok",
    eligibility: "eligible-on-declared-facts",
    asOf: data.asOf,
    components,
    aggregate: aggregateBalances(components),
    ...trace(["LAB-DES-ELEG", ...Object.values(components).flatMap((line) => line.ruleIds)]),
  };
}
