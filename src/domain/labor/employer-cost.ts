import { z } from "zod";
import type Decimal from "decimal.js";
import { FiscalDecimal, quantizeMoney } from "../money";
import { calculatePayroll } from "../payroll/calculate-payroll";
import { money, ordinaryPayrollInput } from "../payroll/contracts";
import { employerCostRules as rules, employerSrlRegime } from "../regulations/l05-rules";
import { tri } from "./contracts";
import { invalidL05Schema, laborMonth } from "./l05-contracts";
import { calculated, invalidL04, issue, unavailable } from "./l04-contracts";

const employerCostInput = ordinaryPayrollInput.omit({ date: true }).extend({
  month: laborMonth,
  grossMonthly: money.refine((amount) => amount !== "0.00"),
  employer: z.enum(["unknown", "for-profit", "non-profit", "other"]),
  employment: tri,
  fixedWage: tri,
  srl: z.discriminatedUnion("kind", [
    z.strictObject({ kind: z.literal("unknown") }),
    z.strictObject({ kind: z.literal("notified"), rate: z.string().regex(/^(0|[1-9]\d*)(\.\d{1,6})?$/), applicable: tri }),
  ]),
});

function assessment(gross: Decimal, cap: string | null, rate: string, sourceIds: readonly string[]) {
  const base = cap === null ? gross : FiscalDecimal.min(gross, cap);
  const amount = quantizeMoney(base.times(rate)).toFixed(2);
  return { ...calculated(amount, amount === "0.00"), baseBeforeCap: gross.toFixed(2), base: base.toFixed(2), cap, rate, sourceIds };
}

export function calculateEmployerCost(raw: unknown) {
  const parsed = employerCostInput.safeParse(raw);
  if (!parsed.success) return invalidL05Schema(parsed.error);
  const { month, grossMonthly, context, employer, employment, fixedWage, srl } = parsed.data;
  if (srl.kind === "notified") {
    const rate = new FiscalDecimal(srl.rate);
    if (rate.lt(rules.srlMinimumRate) || rate.gt(rules.srlMaximumRate)) {
      return invalidL04([issue("srl-rate-range", "srl.rate")]);
    }
  }

  if (!month.startsWith(`${rules.year}-`)) return unavailable("unsupported", "coverage", "month");
  if (employer === "non-profit" || employer === "other") return unavailable("unsupported", "employer-scope", "employer");
  if (employment === "no") return unavailable("unsupported", "employment-scope", "employment");
  if (fixedWage === "no") return unavailable("unsupported", "wage-scope", "fixedWage");
  if (employer === "unknown" || employment === "unknown" || fixedWage === "unknown") {
    return unavailable("unknown", "eligibility-unverified");
  }

  const employee = calculatePayroll({ date: `${month}-01`, grossMonthly, context });
  if (employee.status !== "ok") return employee;

  const gross = new FiscalDecimal(grossMonthly);
  const srlCap = month === "2026-01" ? rules.srlCaps.january : rules.srlCaps.februaryThroughDecember;
  const afp = assessment(gross, employee.components.afp.cap, rules.pensionRate, rules.sourceIds.pension);
  const sfs = assessment(gross, employee.components.sfs.cap, rules.healthRate, rules.sourceIds.health);
  const infotep = assessment(gross, null, rules.infotepRate, rules.sourceIds.infotep);
  const srlAmount = srl.kind === "notified" && srl.applicable === "yes" ? assessment(gross, srlCap, srl.rate, rules.sourceIds.srl) : null;
  const base = { month, grossMonthly, employee, ...employerSrlRegime(month) };
  if (!srlAmount) {
    return {
      ...base, status: "partial" as const, contributions: null, monthlyCost: null,
      employer: { afp, sfs, infotep, srl: { state: "unknown" as const, cap: srlCap } },
    };
  }
  const contributions = new FiscalDecimal(afp.amount).plus(sfs.amount).plus(infotep.amount).plus(srlAmount.amount);
  return {
    ...base, status: "ok" as const, employer: { afp, sfs, infotep, srl: srlAmount },
    contributions: contributions.toFixed(2), monthlyCost: gross.plus(contributions).toFixed(2),
  };
}
