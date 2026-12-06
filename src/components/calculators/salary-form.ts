import { FiscalDecimal } from "@/domain/money";
import type { DirectPayrollInput } from "@/domain/payroll/contracts";
import { parseMoneyInput } from "@/lib/format/money";

const ordinaryContext = {
  contributory: true,
  singleEmployer: true,
  fullMonth: true,
  fixedCashSalary: true,
  residentOrDomiciled: true,
  contributionBaseMatchesGross: true,
} as const;

export function canonicalSalaryAmount(raw: string) {
  const parsed = parseMoneyInput(raw);
  return {
    value: parsed.status === "valid" ? new FiscalDecimal(parsed.normalized).toFixed(2) : null,
    error: parsed.status === "invalid" ? parsed.reason : null,
  };
}

export function buildSalaryContext(enabled: boolean, minimum: string | null): DirectPayrollInput["context"] | null {
  if (!enabled) return { ...ordinaryContext, estimateMode: "standard", sectorMinimumMonthly: null };
  if (minimum === null || minimum === "0.00") return null;
  return { ...ordinaryContext, estimateMode: "confirmed", sectorMinimumMonthly: minimum };
}
