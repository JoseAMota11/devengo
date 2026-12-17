import { z } from "zod";
import { FiscalDecimal, quantizeMoney } from "../money";
import { laborParameters, type LaborRuleId } from "../regulations/labor-rules";
import {
  civilDate, invalid, money, schemaInvalid, trace, tri, unsupported, ZERO,
  type LaborInvalid, type LaborIssue, type LaborUnsupported, type Trace,
} from "./contracts";
import { addDays, dayIndex, monthEnd, monthStart } from "./dates";

// L02-A — Christmas salary (regalía pascual) from the canonical earnings scenario (LAB-REG-REAL).

const YEAR = laborParameters.christmasYear;
const YEAR_START = `${YEAR}-01-01`;
const YEAR_END = `${YEAR}-12-31`;

const earningsRow = z.strictObject({
  from: civilDate,
  to: civilDate,
  kind: z.enum(["actual", "forecast"]),
  ordinary: money,
  ordinaryCommissions: money,
  zeroConfirmed: z.boolean(),
});

export const earningsScenario = z.strictObject({
  year: z.int().min(1900).max(9998),
  employment: z.strictObject({
    regime: z.enum(["private-non-sectorized-indefinite", "other"]),
    startDate: civilDate,
    exitDate: civilDate.nullable(),
  }),
  actualCutoff: civilDate.nullable(),
  rows: z.array(earningsRow).max(400),
  commissionsConfirmedOrdinary: z.boolean(),
  hasUnclassifiedVariablePay: tri,
});

const paymentHistory = z.discriminatedUnion("state", [
  z.strictObject({ state: z.literal("none-paid") }),
  z.strictObject({
    state: z.literal("partially-paid"),
    amount: money.refine((amount) => amount !== "0.00", "El importe pagado debe ser mayor que cero."),
  }),
  z.strictObject({ state: z.literal("fully-paid") }),
  z.strictObject({ state: z.literal("unknown") }),
]);

export const christmasInput = z.strictObject({ scenario: earningsScenario, paymentHistory });

export type EarningsScenario = z.input<typeof earningsScenario>;
export type EarningsRow = z.input<typeof earningsRow>;
export type PaymentHistory = z.input<typeof paymentHistory>;
export type ChristmasInput = z.input<typeof christmasInput>;
type ParsedScenario = z.output<typeof earningsScenario>;

export type EvaluatedScenario = {
  status: "ok";
  employment: { from: string; through: string };
  actualCutoff: string | null;
  actualEarnings: string;
  forecastEarnings: string;
  accrued: string;
  annual: { amount: string; basis: "actual" | "actual+forecast" } | null;
  hasCommissions: boolean;
  rows: ParsedScenario["rows"];
};

function rowTotal(row: ParsedScenario["rows"][number]) {
  return new FiscalDecimal(row.ordinary).plus(row.ordinaryCommissions);
}

// Collapse consecutive day offsets into civil intervals.
function intervals(days: number[]): [string, string][] {
  const result: [string, string][] = [];
  for (const day of days) {
    const last = result.at(-1);
    const date = addDays(YEAR_START, day);
    if (last && addDays(last[1], 1) === date) last[1] = date;
    else result.push([date, date]);
  }
  return result;
}

// Stage I2: date ordering. Runs before any interval coverage so that an empty
// employment or cutoff range can never make coverage pass vacuously (L02-OBS-01).
function orderingIssues({ employment, actualCutoff, rows }: ParsedScenario) {
  const issues: LaborIssue[] = [];
  rows.forEach((row, index) => {
    if (row.to < row.from) issues.push({ code: "row-dates-reversed", path: `rows.${index}` });
  });
  if (employment.exitDate !== null && employment.exitDate < employment.startDate) {
    issues.push({ code: "exit-before-hire", path: "employment.exitDate" });
  }
  if (actualCutoff !== null && (actualCutoff < employment.startDate ||
      (employment.exitDate !== null && actualCutoff > employment.exitDate))) {
    issues.push({ code: "cutoff-outside-employment", path: "actualCutoff" });
  }
  return issues;
}

// Stage I3: row structure.
function rowIssues({ rows }: ParsedScenario) {
  const issues: LaborIssue[] = [];
  rows.forEach((row, index) => {
    const path = `rows.${index}`;
    if (row.from.slice(0, 7) !== row.to.slice(0, 7)) issues.push({ code: "row-crosses-month", path });
    const zero = rowTotal(row).isZero();
    if (zero && !row.zeroConfirmed) issues.push({ code: "unconfirmed-zero", path });
    if (!zero && row.zeroConfirmed) issues.push({ code: "zero-confirmation-mismatch", path });
  });
  return issues;
}

// Stage I4: exit consistency (REG-10B, REG-10D).
function exitIssues({ employment, actualCutoff, rows }: ParsedScenario) {
  const issues: LaborIssue[] = [];
  if (employment.exitDate === null) return issues;
  if (actualCutoff !== employment.exitDate) issues.push({ code: "cutoff-must-equal-exit", path: "actualCutoff" });
  if (rows.some(({ kind }) => kind === "forecast")) issues.push({ code: "forecast-after-exit", path: "rows" });
  return issues;
}

function outsideCoverage({ year, employment, actualCutoff, rows }: ParsedScenario) {
  const inYear = (date: string) => date >= YEAR_START && date <= YEAR_END;
  return year !== YEAR
    || employment.startDate > YEAR_END
    || (employment.exitDate !== null && !inYear(employment.exitDate))
    || (actualCutoff !== null && !inYear(actualCutoff))
    || rows.some(({ from, to }) => !inYear(from) || !inYear(to));
}

// Stage I5: exact interval coverage of the actual span A and the forecast span F.
function coverageIssues(scenario: ParsedScenario, from: string, through: string) {
  const { employment, actualCutoff, rows } = scenario;
  const size = dayIndex(YEAR_END) - dayIndex(YEAR_START) + 1;
  const actual = new Array<number>(size).fill(0);
  const forecast = new Array<number>(size).fill(0);
  const outside: LaborIssue[] = [];
  const afterCutoff: LaborIssue[] = [];
  const forecastOverlap: LaborIssue[] = [];

  rows.forEach((row, index) => {
    const path = `rows.${index}`;
    const counts = row.kind === "actual" ? actual : forecast;
    let early = false, late = false;
    for (let date = row.from; date <= row.to; date = addDays(date, 1)) {
      if (date < employment.startDate) early = true;
      else if (row.kind === "actual" && (actualCutoff === null || date > actualCutoff)) late = true;
      else if (row.kind === "forecast" && actualCutoff !== null && date <= actualCutoff) late = true;
      else counts[dayIndex(date) - dayIndex(YEAR_START)]! += 1;
    }
    if (early) outside.push({ code: "earnings-outside-employment", path });
    if (late && row.kind === "actual") afterCutoff.push({ code: "earnings-after-cutoff", path });
    if (late && row.kind === "forecast") forecastOverlap.push({ code: "earnings-overlap", path });
  });

  const span = (counts: number[], start: string, end: string) => {
    const missing: number[] = [], doubled: number[] = [];
    for (let day = dayIndex(start) - dayIndex(YEAR_START); day <= dayIndex(end) - dayIndex(YEAR_START); day++) {
      if (counts[day] === 0) missing.push(day);
      if (counts[day]! > 1) doubled.push(day);
    }
    return { missing, doubled };
  };

  const overlaps: LaborIssue[] = [...forecastOverlap];
  const gaps: LaborIssue[] = [];
  const spans: { counts: number[]; start: string; end: string }[] = [];
  if (actualCutoff !== null) spans.push({ counts: actual, start: from, end: actualCutoff });
  if (rows.some(({ kind }) => kind === "forecast")) {
    const forecastStart = actualCutoff === null ? from : addDays(actualCutoff, 1);
    if (forecastStart <= through) spans.push({ counts: forecast, start: forecastStart, end: through });
  }
  for (const { counts, start, end } of spans) {
    const { missing, doubled } = span(counts, start, end);
    overlaps.push(...intervals(doubled).map((interval) => ({ code: "earnings-overlap", interval })));
    gaps.push(...intervals(missing).map((interval) => ({ code: "earnings-gap", interval })));
  }
  return [...outside, ...afterCutoff, ...overlaps, ...gaps];
}

const baseRules: LaborRuleId[] = [
  "LAB-REG-BASE", "LAB-REG-TOPE", "LAB-REG-REAL", "LAB-REG-PAGO", "TAX-REG-ISR", "TSS-REG", "LAB-REDONDEO", "LAB-FECHA",
];

// Validation precedence (L02-OBS-01): schema → I2 ordering → I3 rows → I4 exit → coverage →
// I5 interval coverage → unsupported variants. Interval checks only run inside the covered year.
export function evaluateEarningsScenario(scenario: ParsedScenario): LaborInvalid | LaborUnsupported | EvaluatedScenario {
  for (const stage of [orderingIssues, rowIssues, exitIssues]) {
    const issues = stage(scenario);
    if (issues.length) return invalid(issues);
  }
  if (outsideCoverage(scenario)) return unsupported("coverage", ["LAB-REG-REAL"]);

  const { employment, actualCutoff, rows } = scenario;
  const from = employment.startDate > YEAR_START ? employment.startDate : YEAR_START;
  const through = employment.exitDate ?? YEAR_END;
  if (from > through) return unsupported("coverage", ["LAB-REG-REAL"]);

  const issues = coverageIssues(scenario, from, through);
  if (issues.length) return invalid(issues);

  if (employment.regime === "other") return unsupported("employment-type", ["LAB-REG-EXC"]);
  const hasCommissions = rows.some(({ ordinaryCommissions }) => ordinaryCommissions !== "0.00");
  if (scenario.hasUnclassifiedVariablePay !== "no" || (hasCommissions && !scenario.commissionsConfirmedOrdinary)) {
    return unsupported("unclassified-variable-pay", ["LAB-REG-COM"]);
  }
  const forecastRows = rows.filter(({ kind }) => kind === "forecast");
  if (forecastRows.length && ((actualCutoff !== null && actualCutoff !== monthEnd(actualCutoff)) ||
      forecastRows.some((row) => row.from !== monthStart(row.from) || row.to !== monthEnd(row.to)))) {
    return unsupported("forecast-requires-closed-month", ["LAB-REG-REAL"]);
  }

  const sum = (kind: "actual" | "forecast") =>
    rows.filter((row) => row.kind === kind).reduce((total, row) => total.plus(rowTotal(row)), ZERO);
  const actualEarnings = sum("actual");
  const forecastEarnings = sum("forecast");
  const divisor = laborParameters.christmasDivisor;
  const accrued = quantizeMoney(actualEarnings.div(divisor)).toFixed(2);
  const annual = actualCutoff === through
    ? { amount: accrued, basis: "actual" as const }
    : forecastRows.length
      ? { amount: quantizeMoney(actualEarnings.plus(forecastEarnings).div(divisor)).toFixed(2), basis: "actual+forecast" as const }
      : null;

  return {
    status: "ok",
    employment: { from, through },
    actualCutoff,
    actualEarnings: actualEarnings.toFixed(2),
    forecastEarnings: forecastEarnings.toFixed(2),
    accrued,
    annual,
    hasCommissions,
    rows,
  };
}

export type ChristmasPayable =
  | { state: "due"; balance: string }
  | { state: "partially-paid"; paid: string; balance: string }
  | { state: "already-paid"; balance: "0.00" }
  | { state: "unknown"; balance: "N/D" };

export type ChristmasSalaryResult = Trace & {
  status: "ok";
  accrued: { amount: string; through: string | null };
  annual: { amount: string; basis: "actual" | "actual+forecast" } | { amount: null; reason: "annual-incomplete" };
  payable: ChristmasPayable;
  earnings: { actual: string; forecast: string; employmentFrom: string; employmentThrough: string };
  paymentDueDate: typeof laborParameters.christmasPaymentDueDate;
  certificateRequired: boolean;
  isrExempt: true;
  tssContributory: false;
  warnings: "art-219-textual-tension"[];
};

export function calculateChristmasSalary(input: unknown): ChristmasSalaryResult | LaborInvalid | LaborUnsupported {
  const parsed = christmasInput.safeParse(input);
  if (!parsed.success) return schemaInvalid(parsed.error);

  const { scenario, paymentHistory: history } = parsed.data;
  const evaluated = evaluateEarningsScenario(scenario);
  if (evaluated.status !== "ok") return evaluated;

  const accrued = new FiscalDecimal(evaluated.accrued);
  let payable: ChristmasPayable;
  switch (history.state) {
    case "none-paid": payable = { state: "due", balance: evaluated.accrued }; break;
    case "fully-paid": payable = { state: "already-paid", balance: "0.00" }; break;
    case "unknown": payable = { state: "unknown", balance: "N/D" }; break;
    case "partially-paid":
      // Evaluated last because it depends on the accrued amount; it is still `invalid`.
      if (new FiscalDecimal(history.amount).gte(accrued)) {
        return invalid([{ code: "partial-payment-not-below-accrued", path: "paymentHistory.amount" }]);
      }
      payable = { state: "partially-paid", paid: history.amount, balance: accrued.minus(history.amount).toFixed(2) };
  }

  const ruleIds: LaborRuleId[] = [...baseRules, "LAB-REG-DUP"];
  if (evaluated.hasCommissions) ruleIds.push("LAB-REG-COM");

  return {
    status: "ok",
    accrued: { amount: evaluated.accrued, through: evaluated.actualCutoff },
    annual: evaluated.annual ?? { amount: null, reason: "annual-incomplete" },
    payable,
    earnings: {
      actual: evaluated.actualEarnings,
      forecast: evaluated.forecastEarnings,
      employmentFrom: evaluated.employment.from,
      employmentThrough: evaluated.employment.through,
    },
    paymentDueDate: laborParameters.christmasPaymentDueDate,
    certificateRequired: scenario.employment.exitDate !== null,
    isrExempt: true,
    tssContributory: false,
    warnings: ["art-219-textual-tension"],
    ...trace(ruleIds),
  };
}

// Civil intervals the form should ask for: one row per month segment of the 2026 employment,
// split at the actual cutoff. Returns [] when the dates cannot define a 2026 interval; the engine
// still validates whatever rows are submitted.
export function earningsRowTemplate({ startDate, exitDate, actualCutoff, includeForecast }: {
  startDate: string; exitDate: string | null; actualCutoff: string | null; includeForecast: boolean;
}) {
  const dates = [startDate, exitDate, actualCutoff].filter((date) => date !== null);
  if (!dates.every((date) => civilDate.safeParse(date).success)) return [];
  const from = startDate > YEAR_START ? startDate : YEAR_START;
  const through = exitDate === null || exitDate > YEAR_END ? YEAR_END : exitDate;
  if (from > through) return [];

  const rows: { from: string; to: string; kind: "actual" | "forecast" }[] = [];
  for (let start = from; start <= through; start = addDays(monthEnd(start), 1)) {
    const end = monthEnd(start) < through ? monthEnd(start) : through;
    if (actualCutoff !== null && actualCutoff >= start) {
      rows.push({ from: start, to: actualCutoff < end ? actualCutoff : end, kind: "actual" });
    }
    if (includeForecast && (actualCutoff === null || actualCutoff < end)) {
      rows.push({ from: actualCutoff !== null && actualCutoff >= start ? addDays(actualCutoff, 1) : start, to: end, kind: "forecast" });
    }
  }
  return rows;
}
