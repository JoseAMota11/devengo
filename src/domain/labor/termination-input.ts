import { z } from "zod";
import { civilDate, money, tri } from "./contracts";
import { earningsScenario } from "./christmas";
import { vacationInput } from "./vacation";

export const terminationComponentKeys = ["notice", "severance", "christmas", "vacationAcquired", "vacationProportional"] as const;
export type ComponentKey = (typeof terminationComponentKeys)[number];

const token = z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/);
const positiveMoney = money.refine((amount) => amount !== "0.00", "Ingresa un importe mayor que cero.");

const paidHistory = z.tuple([token], token);
const history = z.discriminatedUnion("state", [
  z.strictObject({ state: z.literal("none-paid") }),
  z.strictObject({ state: z.literal("unknown") }),
  z.strictObject({ state: z.literal("partially-paid"), creditIds: paidHistory }),
  z.strictObject({ state: z.literal("fully-paid"), creditIds: paidHistory }),
]);

const credit = z.strictObject({
  id: token,
  target: z.strictObject({ employmentKey: token, key: z.enum(terminationComponentKeys), from: civilDate, to: civilDate }),
  receivedOn: civilDate,
  gross: positiveMoney.nullable(),
});

export const terminationInput = z.strictObject({
  employmentKey: token,
  startDate: civilDate,
  exerciseDate: civilDate,
  endDate: civilDate,
  asOf: civilDate,
  regime: z.enum(["ordinary-private-nonsectorized", "other", "unknown"]),
  contractType: z.enum(["indefinite", "other", "unknown"]),
  cause: z.enum(["employer-desahucio", "other", "unknown"]),
  continuousSingleEmployer: tri,
  completionConfirmed: tri,
  writtenCommunication: tri,
  authorityReportedWithin48h: tri,
  protections: z.strictObject({ art26: tri, workerSuspension: tri, vacation: tri, art232: tri, art392: tri }),
  otherProhibitionOrDispute: tri,
  priorAnnualSettlements: z.union([tri, z.literal("not-applicable")]),
  nonstandardTermsOrAdvances: tri,
  actualVacationRanges: vacationInput.shape.actualVacations,
  notice: z.discriminatedUnion("state", [
    z.strictObject({ state: z.literal("omitted") }),
    z.strictObject({ state: z.literal("unknown") }),
    z.strictObject({ state: z.literal("given"), verifiedDays: z.int().positive(), obligationsContinued: tri, specialArrangement: tri }),
  ]),
  terminationBase: z.discriminatedUnion("state", [
    z.strictObject({ state: z.literal("unknown") }),
    z.strictObject({ state: z.literal("fixed-monthly"), monthly: positiveMoney, invariableOrdinaryLookback: tri }),
  ]),
  christmas: z.discriminatedUnion("state", [
    z.strictObject({ state: z.literal("unknown"), hasUnclassifiedVariablePay: tri.optional() }),
    earningsScenario.pick({ rows: true, commissionsConfirmedOrdinary: true, hasUnclassifiedVariablePay: true })
      .extend({
        state: z.literal("provided"),
        incompleteCommissionEvidence: z.array(z.strictObject({ from: civilDate, to: civilDate })).max(12).optional(),
      }),
  ]),
  vacation: z.discriminatedUnion("state", [
    z.strictObject({ state: z.literal("unknown") }),
    vacationInput.pick({ accrualHistory: true }).extend({
      state: z.literal("provided"),
      habitualMonthlyRemuneration: z.union([
        vacationInput.shape.habitualMonthlyRemuneration,
        z.strictObject({ kind: z.literal("unknown-monthly"), hasVariablePay: tri }),
        z.literal("unknown"),
      ]),
    }),
  ]),
  paymentHistory: z.record(z.enum(terminationComponentKeys), history),
  credits: z.array(credit).max(100),
});

export type Credit = z.output<typeof credit>;
export type PaymentHistory = z.output<typeof history>;
export type TerminationInput = z.input<typeof terminationInput>;
export type ParsedTermination = z.output<typeof terminationInput>;
