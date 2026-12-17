import { z } from "zod";
import { l04Rules as rules } from "../regulations/l04-rules";
import { laborParameters } from "../regulations/labor-rules";
import { civilDate, money, schemaInvalid, tri } from "./contracts";
import { addDays, anniversary, thresholdPosition } from "./dates";
import { calculated, confirmedZero, fact, invalidL04, issue, LaborDecimal, unavailable, valueOf } from "./l04-contracts";

const fiscalPeriod = z.strictObject({ start: civilDate, end: civilDate });
const relationship = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("ongoing-at-close") }),
  z.strictObject({ kind: z.literal("ended"), last: civilDate }),
  z.strictObject({ kind: z.literal("unknown") }),
]);
const employmentSchema = z.strictObject({
  kind: z.enum(["indefinite", "fixed-term", "disputed", "outside-scope", "unknown"]),
  continuous: tri,
  hire: fact(civilDate),
  relationship,
});
const companyMoney = z.string().regex(/^(?:0|[1-9]\d{0,17})\.\d{2}$/);
const employerCoverage = { covered: tri, infotep: tri };
const operatingFacts = { ...employerCoverage, operationsStart: fact(civilDate), contraryAgreement: tri };
const employer = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("other-private"), ...employerCoverage }),
  z.strictObject({ kind: z.literal("startup-sector"), ...operatingFacts }),
  z.strictObject({ kind: z.literal("agricultural"), ...operatingFacts, solelyAgricultural: tri, capital: fact(companyMoney) }),
  z.strictObject({ kind: z.literal("free-zone") }),
  z.strictObject({ kind: z.literal("outside-scope") }),
  z.strictObject({ kind: z.literal("unknown") }),
]);
const netProfit = z.string().regex(/^-?(?:0|[1-9]\d{0,17})\.\d{2}$/);
const aggregate = z.discriminatedUnion("state", [
  z.strictObject({ state: z.literal("unknown") }),
  z.strictObject({ state: z.literal("confirmed"), fiscal: fiscalPeriod, recordedOn: civilDate,
    censusComplete: tri, sameEmployer: tri, includedOnce: tri,
    count: z.int().min(0), subjectCap: companyMoney, sumOfCaps: companyMoney,
  }),
]);
const profits = z.discriminatedUnion("state", [
  z.strictObject({ state: z.literal("unknown") }),
  z.strictObject({ state: z.literal("confirmed"), amount: netProfit, recordedOn: civilDate, final: tri,
    aggregate: aggregate.optional() }),
]);
const inputSchema = z.strictObject({
  fiscal: fiscalPeriod, asOf: civilDate, employment: employmentSchema, employer,
  earnings: fact(z.strictObject({ amount: money, basis: z.enum(["overlap", "december"]),
    from: civilDate, through: civilDate, ordinaryFixed: tri })),
  profits, paymentDate: fact(civilDate),
});
type Input = z.output<typeof inputSchema>;
type Amount = ReturnType<typeof calculated> | ReturnType<typeof confirmedZero> | { state: "unknown" | "unsupported"; reason: string };
type ProfitRule = "38.a" | "38.b" | "38.c" | "38.d";
const unknownAmount = (reason: string) => ({ state: "unknown", reason } as const);
const unsupportedAmount = (reason: string) => ({ state: "unsupported", reason } as const);
const fiscalClose = rules.fiscalClose;
const fiscalStart = rules.fiscalStart;
const decemberStart = "2026-12-01";
const paymentWindow = rules.paymentWindowDays.map((days) => addDays(fiscalClose, days)) as [string, string];

function employerEligibility(input: Input["employer"]) {
  if (input.kind === "free-zone") return unavailable("unsupported", "exempt-free-zone", "employer.kind");
  if (input.kind === "outside-scope") return unavailable("unsupported", "employer-scope", "employer.kind");
  if (input.kind === "unknown") return unavailable("unknown", "eligibility-unknown", "employer.kind");
  if (input.kind === "agricultural") {
    if (input.solelyAgricultural === "no") return unavailable("unsupported", "employer-scope", "employer.solelyAgricultural");
    const capital = valueOf(input.capital);
    if (input.solelyAgricultural === "unknown" || capital === null) return unavailable("unknown", "eligibility-unknown", "employer.capital");
    if (new LaborDecimal(capital).lte(rules.agriculturalCapitalCeiling)) {
      return unavailable("unsupported", "exempt-agricultural-capital", "employer.capital");
    }
  }
  if (input.kind === "startup-sector" || input.kind === "agricultural") {
    const operationsStart = valueOf(input.operationsStart);
    if (!operationsStart) return unavailable("unknown", "eligibility-unknown", "employer.operationsStart");
    const third = anniversary(operationsStart, 36);
    const period = (date: string) => date <= fiscalStart ? "established" : date > fiscalClose ? "startup" : "mixed";
    if (period(third.adjusted) !== period(third.overflow)) return unavailable("unsupported", "date-convention-edge", "employer.operationsStart");
    if (operationsStart > fiscalStart || period(third.adjusted) === "mixed") {
      return unavailable("unsupported", "employer-scope", "employer.operationsStart");
    }
    if (period(third.adjusted) === "startup") {
      if (input.contraryAgreement === "unknown") return unavailable("unknown", "eligibility-unknown", "employer.contraryAgreement");
      return input.contraryAgreement === "no" ? unavailable("unsupported", "exempt-startup", "employer.operationsStart")
        : unavailable("unsupported", "agreement-scope", "employer.contraryAgreement");
    }
  }
  if (input.covered === "no" || input.infotep === "no") {
    return unavailable("unsupported", "employer-scope", input.covered === "no" ? "employer.covered" : "employer.infotep");
  }
  if (input.covered !== "yes" || input.infotep !== "yes") {
    return unavailable("unknown", "eligibility-unknown", input.covered !== "yes" ? "employer.covered" : "employer.infotep");
  }
  return null;
}

export function profitSharingBasis(hire: string, last: string | null) {
  const through = last && last < fiscalClose ? last : fiscalClose;
  const start = hire > fiscalStart ? hire : fiscalStart;
  const one = thresholdPosition(hire, through, 12);
  const three = thresholdPosition(hire, through, 36);
  if (one === "ambiguous" || three === "ambiguous") return { reason: "date-convention-edge" } as const;
  const exitInExercise = last !== null && last <= fiscalClose;
  if (one === "before") return { rule: "38.a", basis: "overlap", from: start, through } as const;
  if (three === "before") {
    return through < fiscalClose ? { reason: "partial-exercise-38b" } as const
      : { rule: "38.b", basis: "december", from: decemberStart, through } as const;
  }
  return exitInExercise ? { rule: "38.d", basis: "overlap", from: start, through } as const
    : { rule: "38.c", basis: "december", from: decemberStart, through } as const;
}

function capAmount(earnings: Extract<Input["earnings"], { state: "known" }>["value"], rule: ProfitRule) {
  if (earnings.ordinaryFixed === "unknown") return unknownAmount("earnings-unknown");
  if (earnings.ordinaryFixed === "no") return unsupportedAmount("earnings-scope");
  if (earnings.amount === "0.00") return unsupportedAmount("no-positive-ordinary-earnings");
  const salaryMonths = rule === "38.a" || rule === "38.d" ? 12 : 1;
  const days = rule === "38.a" || rule === "38.b" ? rules.shortCapDays : rules.longCapDays;
  const amount = new LaborDecimal(earnings.amount).times(days).div(salaryMonths).div(laborParameters.dailySalaryDivisor).toFixed(2);
  return calculated(amount, amount === "0.00");
}

function checkAggregate(source: Extract<z.output<typeof aggregate>, { state: "confirmed" }>, cap: string) {
  const sum = new LaborDecimal(source.sumOfCaps);
  const remaining = sum.minus(cap);
  const zeroCap = cap === "0.00";
  const others = source.count - (zeroCap ? 0 : 1);
  if (source.subjectCap !== cap) return issue("aggregate-subject-mismatch", "profits.aggregate.subjectCap");
  if (remaining.lt(0)) return issue("aggregate-below-individual", "profits.aggregate.sumOfCaps");
  if (others < 0 || (others === 0 && !remaining.isZero()) || remaining.lt(new LaborDecimal(others).times(".01"))) {
    return issue("aggregate-count-mismatch", "profits.aggregate.count");
  }
  return null;
}

export function calculateProfitSharing(raw: unknown) {
  const parsed = inputSchema.safeParse(raw);
  if (!parsed.success) return schemaInvalid(parsed.error);
  const input = parsed.data;
  const { employment, asOf } = input;
  const hire = valueOf(employment.hire);
  const last = employment.relationship.kind === "ended" ? employment.relationship.last : null;
  const receipt = valueOf(input.paymentDate);
  const earning = valueOf(input.earnings);
  const company = input.profits.state === "confirmed" ? input.profits : null;
  const allocated = company?.aggregate?.state === "confirmed" ? company.aggregate : null;
  const profit = company ? new LaborDecimal(company.amount) : null;
  const issues = [];
  if (input.fiscal.start > input.fiscal.end) issues.push(issue("date-order", "fiscal.end"));
  if (last && hire && last < hire) issues.push(issue("date-order", "employment.relationship.last"));
  if (last && last > asOf) issues.push(issue("actual-after-assessment", "employment.relationship.last"));
  if (hire && hire > asOf && hire <= fiscalClose) issues.push(issue("actual-after-assessment", "employment.hire"));
  if (receipt && (receipt <= input.fiscal.end || receipt > asOf)) issues.push(issue("payment-date-invalid", "paymentDate"));
  if (receipt && company?.final === "yes" && profit?.lte(0)) issues.push(issue("payment-date-with-no-profit", "paymentDate"));
  if (company?.aggregate && profit?.lte(0)) issues.push(issue("unexpected-field", "profits.aggregate"));
  if (company && (company.recordedOn < input.fiscal.end || company.recordedOn > asOf)) {
    issues.push(issue("profit-record-date", "profits.recordedOn"));
  }
  if (allocated && (allocated.recordedOn < input.fiscal.end || allocated.recordedOn > asOf)) {
    issues.push(issue("aggregate-record-date", "profits.aggregate.recordedOn"));
  }
  if (earning && (earning.from > earning.through || earning.through > asOf)) {
    issues.push(issue("earnings-period-invalid", "earnings.value.through"));
  }
  if (issues.length) return invalidL04(issues);
  if (input.fiscal.start !== fiscalStart || input.fiscal.end !== fiscalClose) return unavailable("unsupported", "coverage", "fiscal");

  if (employment.kind !== "indefinite" && employment.kind !== "unknown") return unavailable("unsupported", "contract-scope", "employment.kind");
  if (employment.continuous === "no") return unavailable("unsupported", "continuity-scope", "employment.continuous");
  if ((last && last < fiscalStart) || (hire && hire > fiscalClose)) {
    return invalidL04([issue("no-fiscal-year-overlap", last && last < fiscalStart ? "employment.relationship.last" : "employment.hire")]);
  }
  const ineligible = employerEligibility(input.employer);
  if (ineligible) return ineligible;
  if (!hire || employment.kind === "unknown" || employment.relationship.kind === "unknown" || employment.continuous === "unknown") {
    return unavailable("unknown", "eligibility-unknown", !hire ? "employment.hire" : employment.kind === "unknown"
      ? "employment.kind" : employment.continuous === "unknown" ? "employment.continuous" : "employment.relationship");
  }
  if (!last && asOf < fiscalClose) return unavailable("unknown", "fiscal-close-unconfirmed", "employment.relationship");
  const basis = profitSharingBasis(hire, last);
  if ("rule" in basis && earning && (earning.basis !== basis.basis || earning.from !== basis.from || earning.through !== basis.through)) {
    return invalidL04([issue("earnings-period-invalid", "earnings.value")]);
  }
  const cap = basis.rule ? earning ? capAmount(earning, basis.rule) : unknownAmount("earnings-unknown")
    : unsupportedAmount(basis.reason);
  const isr = unsupportedAmount("payment-year-coverage");
  const details = { rule: basis.rule, tenureAt: last && last < fiscalClose ? last : fiscalClose,
    cap, paymentWindow, paymentOutsideWindow: receipt !== null && (receipt < paymentWindow[0] || receipt > paymentWindow[1]),
    isr, net: isr, isrTaxable: true as const, tssContributory: false as const };
  function result(gross: Amount, infotep: Amount) {
    const summary = "amount" in gross ? "gross-valued" : "amount" in cap ? "cap-only" : "unavailable";
    return { status: "ok" as const, summary, ...details, gross, infotep, overlapStart: hire && hire > fiscalStart ? hire : fiscalStart };
  }

  if (!company || profit === null || company.final !== "yes") {
    const missing = unknownAmount(asOf < fiscalClose || company ? "fiscal-close-unconfirmed" : "profits-unknown");
    return result(missing, missing);
  }
  if (profit.lte(0)) {
    const zero = confirmedZero("no-distributable-profit");
    return result(zero, zero);
  }
  if (allocated && (allocated.fiscal.start !== fiscalStart || allocated.fiscal.end !== fiscalClose
    || allocated.includedOnce === "no" || allocated.sameEmployer === "no")) {
    return { ...invalidL04([issue("aggregate-period-or-unit", "profits.aggregate")]), cap };
  }
  if (!allocated || allocated.censusComplete !== "yes" || allocated.sameEmployer !== "yes" || allocated.includedOnce !== "yes") {
    const missing = unknownAmount("aggregate-unverified");
    return result(missing, missing);
  }
  if (!("amount" in cap)) return result(cap, cap);
  const conflict = checkAggregate(allocated, cap.amount);
  if (conflict) return { ...invalidL04([conflict]), cap };

  const pool = profit.times(rules.profitShare);
  const balance = cap.amount === "0.00" ? new LaborDecimal(0)
    : new LaborDecimal(cap.amount).times(LaborDecimal.min(1, pool.div(allocated.sumOfCaps)));
  const gross = balance.toFixed(2);
  const workerWithholding = new LaborDecimal(gross).times(rules.workerInfotep).toFixed(2);
  return result(calculated(gross, gross === "0.00"), receipt && receipt > "2027-12-31"
    ? unsupportedAmount("payment-year-coverage")
    : calculated(workerWithholding, workerWithholding === "0.00" && (gross !== "0.00" || cap.amount === "0.00")));
}
