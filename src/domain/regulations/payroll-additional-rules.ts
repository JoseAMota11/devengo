import type { PayrollSourceId } from "./payroll-sources";

export const additionalPayrollRules = {
  commission: {
    label: "Comisiones salariales",
    treatment: "cotizable-taxable-income",
    ruleId: "ISR-ADIC-COMMISSION",
    sourceIds: ["S04", "S05", "S09", "S11", "S22"],
  },
  "paid-overtime": {
    label: "Horas extra liquidadas",
    treatment: "taxable-income",
    ruleId: "ISR-ADIC-OVERTIME",
    sourceIds: ["S04", "S05", "S09", "S11", "S21", "S22"],
  },
  "performance-incentive": {
    label: "Incentivo de desempeño pagado",
    treatment: "taxable-income",
    ruleId: "ISR-ADIC-PERFORMANCE-INCENTIVE",
    sourceIds: ["S04", "S09", "S11"],
  },
  "union-dues": {
    label: "Cuota sindical autorizada",
    treatment: "net-deduction",
    ruleId: "NET-UNION-DUES",
    sourceIds: ["S07"],
  },
} as const satisfies Record<string, {
  label: string;
  treatment: "cotizable-taxable-income" | "taxable-income" | "net-deduction";
  ruleId: string;
  sourceIds: readonly PayrollSourceId[];
}>;
