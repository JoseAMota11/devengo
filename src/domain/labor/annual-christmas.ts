import { z } from "zod";
import { FiscalDecimal } from "../money";
import { projectionInput, projectOrdinaryPayroll, type PayrollProjection } from "../payroll/project-payroll";
import { laborParameters } from "../regulations/labor-rules";
import { schemaInvalid, unsupported, type LaborInvalid, type LaborUnsupported, type Tri } from "./contracts";
import { earningsScenario, evaluateEarningsScenario, type EarningsScenario } from "./christmas";
import { monthEnd, monthStart } from "./dates";

// L02 annual integration: the ordinary projection (F04) and the Christmas salary are both
// derived from one canonical earnings scenario. No separately computed Christmas amount is accepted.

const adapterInput = z.strictObject({
  horizon: projectionInput.shape.horizon,
  context: projectionInput.shape.context,
  scenario: earningsScenario,
});

export type AnnualWithChristmas =
  | {
    status: "complete";
    ordinary: Extract<PayrollProjection, { status: "complete" }>;
    christmas: { amount: string; basis: "actual" | "actual+forecast" };
    annualNetWithChristmas: string;
    warnings: ChristmasWarning[];
  }
  | {
    status: "partial";
    ordinary: null;
    christmas: { accruedToDate: string; annual: "N/D" };
    annualNetWithChristmas: "N/D";
    reason: "annual-earnings-incomplete";
    warnings: ChristmasWarning[];
  };

// D-01: every Christmas amount carries the approved art. 219 statutory-tension warning.
export type ChristmasWarning = "art-219-textual-tension";
const christmasWarnings = (): ChristmasWarning[] => ["art-219-textual-tension"];

export function projectAnnualWithChristmas(input: unknown): AnnualWithChristmas | LaborInvalid | LaborUnsupported {
  const parsed = adapterInput.safeParse(input);
  if (!parsed.success) return schemaInvalid(parsed.error);

  const { horizon, context, scenario } = parsed.data;
  const evaluated = evaluateEarningsScenario(scenario);
  if (evaluated.status !== "ok") return evaluated;

  if (horizon.type !== "calendar-year" || horizon.year !== laborParameters.christmasYear) {
    return unsupported("horizon-not-calendar-2026");
  }
  if (scenario.employment.exitDate !== null || evaluated.employment.from !== `${laborParameters.christmasYear}-01-01`) {
    return unsupported("employment-not-full-year");
  }
  if (evaluated.hasCommissions) return unsupported("commissions-not-in-projection", ["LAB-REG-COM"]);

  if (evaluated.annual === null) {
    return {
      status: "partial",
      ordinary: null,
      christmas: { accruedToDate: evaluated.accrued, annual: "N/D" },
      annualNetWithChristmas: "N/D",
      reason: "annual-earnings-incomplete",
      warnings: christmasWarnings(),
    };
  }

  const grossMonthly = evaluated.rows[0]!.ordinary;
  const uniform = evaluated.rows.every((row) =>
    row.from === monthStart(row.from) && row.to === monthEnd(row.to) && row.ordinary === grossMonthly);
  if (!uniform) return unsupported("non-uniform-earnings");

  const ordinary = projectOrdinaryPayroll({ grossMonthly, context, horizon });
  // Horizon and context already passed the same schemas, and 2026 is fully covered, so any
  // other status can only be an unsupported context or a coverage gap; never fabricate months.
  if (ordinary.status !== "complete") {
    return unsupported(ordinary.status === "unsupported" && ordinary.reason !== "date-outside-coverage" ? ordinary.reason : "coverage");
  }

  return {
    status: "complete",
    ordinary,
    christmas: evaluated.annual,
    annualNetWithChristmas: new FiscalDecimal(ordinary.totals.net).plus(evaluated.annual.amount).toFixed(2),
    warnings: christmasWarnings(),
  };
}

// Builds the canonical scenario for a fixed monthly salary paid by the same employer during the
// whole 2026 calendar year. Rows are forecasts because the projection is a hypothesis.
export function fixedSalaryForecastScenario({ grossMonthly, regime, hasUnclassifiedVariablePay }: {
  grossMonthly: string;
  regime: "private-non-sectorized-indefinite" | "other";
  hasUnclassifiedVariablePay: Tri;
}): EarningsScenario {
  const year = laborParameters.christmasYear;
  return {
    year,
    employment: { regime, startDate: `${year}-01-01`, exitDate: null },
    actualCutoff: null,
    rows: Array.from({ length: 12 }, (_, index) => {
      const from = `${year}-${String(index + 1).padStart(2, "0")}-01`;
      return {
        from, to: monthEnd(from), kind: "forecast" as const,
        ordinary: grossMonthly, ordinaryCommissions: "0.00", zeroConfirmed: grossMonthly === "0.00",
      };
    }),
    commissionsConfirmedOrdinary: false,
    hasUnclassifiedVariablePay,
  };
}
