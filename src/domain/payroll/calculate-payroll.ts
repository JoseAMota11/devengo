import type Decimal from "decimal.js";
import { FiscalDecimal, quantizeMoney } from "../money";
import { contributionBasisRules, contributionRates, isrMethodRules } from "../regulations/payroll-rules";
import { additionalPayrollRules } from "../regulations/payroll-additional-rules";
import type { PayrollSourceId } from "../regulations/payroll-sources";
import { annualIsr, findIsrBracket, MONTHS, monthlyIsr } from "../taxes/salary-isr";
import { directPayrollInput, invalidPayroll, MAX_PAYROLL_AMOUNT, validatePayrollContext } from "./contracts";
import type { AdditionalPayrollItem, InvalidPayroll, PayrollEstimateContext, UnsupportedPayroll } from "./contracts";
import { payrollCoverage, selectPayrollRules } from "./coverage";
import type { PayrollRules } from "./coverage";

const basisRuleIds = contributionBasisRules.map(({ id }) => id);
const isrMethodRuleIds = isrMethodRules.map(({ id }) => id);
type PayrollWarning = "estimate-rounding-not-certified" | "synthetic-zero" | "sector-minimum-not-verified";

function contributionBase(gross: Decimal, cap: string) {
  return FiscalDecimal.min(gross, cap);
}

function unroundedContribution(gross: Decimal, cap: string, rate: string) {
  return contributionBase(gross, cap).times(rate);
}

// Shared with the inverse's monotone bound, prior to individual quantization.
export function unroundedTaxableBase(gross: Decimal, rules: PayrollRules) {
  return gross
    .minus(unroundedContribution(gross, rules.caps.afpCap, contributionRates.afp.rate))
    .minus(unroundedContribution(gross, rules.caps.sfsCap, contributionRates.sfs.rate));
}

export function payrollAmounts(taxableIncome: Decimal, rules: PayrollRules, cotizable = taxableIncome) {
  const { caps, isrScale } = rules;
  const afp = quantizeMoney(unroundedContribution(cotizable, caps.afpCap, contributionRates.afp.rate));
  const sfs = quantizeMoney(unroundedContribution(cotizable, caps.sfsCap, contributionRates.sfs.rate));
  const monthlyBase = taxableIncome.minus(afp).minus(sfs);
  const annualBase = monthlyBase.times(MONTHS);
  const bracket = findIsrBracket(annualBase, isrScale.brackets);
  const isr = monthlyIsr(monthlyBase, bracket);

  return { afp, sfs, monthlyBase, annualBase, bracket, isr, net: monthlyBase.minus(isr) };
}

function classifyItems(ordinarySalary: Decimal, items: readonly AdditionalPayrollItem[]) {
  let gross = ordinarySalary;
  let cotizable = ordinarySalary;
  let netDeductions = new FiscalDecimal(0);
  const additionalItems = items.filter(({ amount }) => amount !== "0.00").map(({ kind, amount }) => {
    const rule = additionalPayrollRules[kind];
    if (rule.treatment === "net-deduction") {
      netDeductions = netDeductions.plus(amount);
    } else {
      gross = gross.plus(amount);
      if (rule.treatment === "cotizable-taxable-income") cotizable = cotizable.plus(amount);
    }
    return { kind, amount, ...rule, sourceIds: [...rule.sourceIds] };
  });
  return { gross, cotizable, netDeductions, additionalItems };
}

function estimateWithItems(
  date: string, ordinarySalary: Decimal, context: PayrollEstimateContext, rules: PayrollRules,
  { gross, cotizable, netDeductions, additionalItems }: ReturnType<typeof classifyItems>,
) {
  const { caps, isrScale } = rules;
  const { afp, sfs, monthlyBase, annualBase, bracket, isr, net: netBeforeAdditional } = payrollAmounts(gross, rules, cotizable);
  const net = netBeforeAdditional.minus(netDeductions);
  const mandatoryDeductions = afp.plus(sfs).plus(isr);
  const deductionTotal = mandatoryDeductions.plus(netDeductions);
  const contributionSources = [...contributionBasisRules, caps].flatMap<PayrollSourceId>(({ sourceIds }) => sourceIds);
  const afpSources = [...new Set([...contributionSources, ...contributionRates.afp.sourceIds])];
  const sfsSources = [...new Set([...contributionSources, ...contributionRates.sfs.sourceIds])];
  const isrSources = [...new Set<PayrollSourceId>([
    ...isrMethodRules.flatMap<PayrollSourceId>(({ sourceIds }) => sourceIds), ...isrScale.sourceIds,
  ])];
  const sourceIds = [...new Set<PayrollSourceId>([
    ...afpSources, ...sfsSources, ...isrSources,
    ...additionalItems.flatMap(({ sourceIds }) => sourceIds),
  ])];
  const warnings: PayrollWarning[] = ["estimate-rounding-not-certified"];
  if (context.estimateMode === "standard") warnings.push("sector-minimum-not-verified");
  if (gross.isZero()) warnings.push("synthetic-zero");

  return {
    status: "ok" as const,
    currency: "DOP" as const,
    date,
    ordinarySalaryMonthly: ordinarySalary.toFixed(2),
    grossMonthly: gross.toFixed(2),
    taxableIncomeMonthly: gross.toFixed(2),
    netMonthly: net.toFixed(2),
    mandatoryDeductionsMonthly: mandatoryDeductions.toFixed(2),
    additionalDeductionsMonthly: netDeductions.toFixed(2),
    totalDeductionsMonthly: deductionTotal.toFixed(2),
    effectiveDeductionRate: gross.isZero() ? null : deductionTotal.div(gross).toFixed(8),
    verifiedCoverage: { ...payrollCoverage },
    ...context,
    contributionBaseBasis: additionalItems.some(({ kind }) => kind === "commission")
      ? "ordinary-gross-and-commission-before-caps" as const
      : "ordinary-gross-before-caps" as const,
    nationalMinimumForCaps: caps.nationalMinimumForCaps,
    rounding: "ROUND_HALF_UP_CENT_PER_CONTRIBUTION_AND_MONTHLY_ISR" as const,
    sourceIds,
    warnings,
    additionalItems,
    components: {
      afp: {
        amount: afp.toFixed(2),
        baseBeforeCap: cotizable.toFixed(2),
        base: contributionBase(cotizable, caps.afpCap).toFixed(2),
        cap: caps.afpCap,
        rate: contributionRates.afp.rate,
        period: { ...caps.period },
        ruleIds: [...basisRuleIds, contributionRates.afp.id, caps.id],
        sourceIds: afpSources,
      },
      sfs: {
        amount: sfs.toFixed(2),
        baseBeforeCap: cotizable.toFixed(2),
        base: contributionBase(cotizable, caps.sfsCap).toFixed(2),
        cap: caps.sfsCap,
        rate: contributionRates.sfs.rate,
        period: { ...caps.period },
        ruleIds: [...basisRuleIds, contributionRates.sfs.id, caps.id],
        sourceIds: sfsSources,
      },
      isr: {
        amount: isr.toFixed(2),
        monthlyBase: monthlyBase.toFixed(2),
        annualBase: annualBase.toFixed(2),
        annualTaxBeforeRounding: annualIsr(annualBase, bracket).toFixed(4),
        bracket: { ...bracket },
        period: { ...isrScale.period },
        ruleIds: [...isrMethodRuleIds, isrScale.id],
        sourceIds: isrSources,
      },
    },
  };
}

export function payrollEstimate(
  date: string, gross: Decimal, context: PayrollEstimateContext, rules: PayrollRules,
) {
  return estimateWithItems(date, gross, context, rules, classifyItems(gross, []));
}

export type PayrollEstimate = ReturnType<typeof payrollEstimate>;
export type DirectPayrollResult = PayrollEstimate | InvalidPayroll | UnsupportedPayroll;

export function calculatePayroll(input: unknown): DirectPayrollResult {
  const parsed = directPayrollInput.safeParse(input);
  if (!parsed.success) return invalidPayroll(parsed.error);

  const { date, context, grossMonthly, additionalItems = [] } = parsed.data;
  const rules = selectPayrollRules(date);
  if (!rules) return { status: "unsupported", reason: "date-outside-coverage" };

  const eligibility = validatePayrollContext(context);
  if (eligibility.status !== "ok") return eligibility;

  const gross = new FiscalDecimal(grossMonthly);
  if (!gross.isZero() && gross.lt(eligibility.minimumGross)) {
    return { status: "unsupported", reason: "below-sector-minimum" };
  }

  const classified = classifyItems(gross, additionalItems);
  if (classified.gross.gt(MAX_PAYROLL_AMOUNT)) {
    return { status: "invalid", issues: [{
      path: "additionalItems", message: "El bruto total supera el máximo de RD$100,000,000.00.",
    }] };
  }
  if (gross.isZero() && classified.additionalItems.length > 0) {
    return { status: "invalid", issues: [{
      path: "grossMonthly", message: "Ingresa un sueldo fijo positivo para estimar partidas adicionales.",
    }] };
  }

  const estimate = estimateWithItems(date, gross, eligibility.estimateContext, rules, classified);
  if (new FiscalDecimal(estimate.netMonthly).isNegative()) {
    return { status: "invalid", issues: [{
      path: "additionalItems", message: "La cuota sindical excede el neto disponible después de AFP, SFS e ISR.",
    }] };
  }
  return estimate;
}
