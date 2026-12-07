import { z } from "zod";
import { CENT, FiscalDecimal } from "../money";

export const MAX_PAYROLL_AMOUNT = "100000000.00";

export const money = z.string()
  .regex(/^(?:0|[1-9][0-9]{0,8})\.[0-9]{2}$/, "Usa un importe canónico con dos decimales.")
  .pipe(z.string().refine((amount) => new FiscalDecimal(amount).lte(MAX_PAYROLL_AMOUNT), {
    message: "El importe supera el máximo técnico de RD$100,000,000.00.",
  }));

const ordinaryContext = z.strictObject({
  contributory: z.boolean(),
  singleEmployer: z.boolean(),
  fullMonth: z.boolean(),
  fixedCashSalary: z.boolean(),
  residentOrDomiciled: z.boolean(),
  contributionBaseMatchesGross: z.boolean(),
});

const context = z.discriminatedUnion("estimateMode", [
  ordinaryContext.extend({ estimateMode: z.literal("standard"), sectorMinimumMonthly: z.null() }),
  ordinaryContext.extend({
    estimateMode: z.literal("confirmed"),
    sectorMinimumMonthly: money.refine((amount) => amount !== "0.00", {
      message: "El mínimo sectorial declarado debe ser positivo.",
    }),
  }),
]);

const commonInput = z.strictObject({ date: z.iso.date(), context });
export const ordinaryPayrollInput = commonInput.extend({ grossMonthly: money });
const additionalItem = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("commission"), amount: money }),
  z.strictObject({ kind: z.literal("paid-overtime"), amount: money }),
  z.strictObject({ kind: z.literal("performance-incentive"), amount: money, reportedAsOtherRemuneration: z.literal(true) }),
  z.strictObject({ kind: z.literal("union-dues"), amount: money, authorizedInWriting: z.literal(true) }),
]);
export const directPayrollInput = ordinaryPayrollInput.extend({
  additionalItems: z.array(additionalItem).max(additionalItem.options.length).refine(
    (items) => new Set(items.map(({ kind }) => kind)).size === items.length,
    "Ingresa un total mensual por cada tipo de partida.",
  ).optional(),
});
export const inversePayrollInput = commonInput.extend({ targetNetMonthly: money });

export type DirectPayrollInput = z.input<typeof directPayrollInput>;
export type InversePayrollInput = z.input<typeof inversePayrollInput>;
export type AdditionalPayrollItem = z.input<typeof additionalItem>;
type PayrollContext = z.output<typeof context>;
export type PayrollEstimateContext =
  | { estimateMode: "standard"; sectorMinimumMonthly: null }
  | { estimateMode: "confirmed"; sectorMinimumMonthly: string };

export type InvalidPayroll = {
  status: "invalid";
  issues: { path: string; message: string }[];
};

export type UnsupportedPayroll = {
  status: "unsupported";
  reason: "date-outside-coverage" | "context-outside-coverage" | "below-sector-minimum";
};

export type NoPayrollSolution = {
  status: "no-solution";
  reason: "target-unreachable-in-range";
  maximumGrossMonthly: string;
};

export function invalidPayroll(error: z.ZodError): InvalidPayroll {
  return {
    status: "invalid",
    issues: error.issues.map(({ path, message }) => ({ path: path.map(String).join("."), message })),
  };
}

export function validatePayrollContext(context: PayrollContext) {
  const {
    contributory, singleEmployer, fullMonth, fixedCashSalary,
    residentOrDomiciled, contributionBaseMatchesGross,
  } = context;

  if (!(contributory && singleEmployer && fullMonth && fixedCashSalary &&
        residentOrDomiciled && contributionBaseMatchesGross)) {
    return { status: "unsupported", reason: "context-outside-coverage" } as const;
  }
  const estimateContext: PayrollEstimateContext = context.estimateMode === "standard"
    ? { estimateMode: "standard", sectorMinimumMonthly: null }
    : { estimateMode: "confirmed", sectorMinimumMonthly: context.sectorMinimumMonthly };
  const minimumGross = estimateContext.estimateMode === "standard"
    ? CENT
    : new FiscalDecimal(estimateContext.sectorMinimumMonthly);

  return { status: "ok", minimumGross, estimateContext } as const;
}
