import { expect, it } from "vitest";
import { calculateChristmasProvision } from "@/domain/labor/christmas-provision";
import { projectActualPayroll } from "@/domain/labor/actual-payroll";
import { fixedSalaryForecastScenario } from "@/domain/labor/annual-christmas";
import { buildSalaryContext } from "@/components/calculators/salary-form";
import { emptyActualMonth, readActualMonths, resetActualMonths } from "@/components/labor/actual-month-form";

const context = buildSalaryContext(false, null);
const horizon = { type: "calendar-year", year: 2026 } as const;
const confirmed = {
  sameEmployer: "yes", completeMonth: "yes", coveredOvertime: "yes", separateFromSalary: "yes",
} as const;
const paid = { month: "2026-02", profile: "yes", payment: { kind: "paid", amount: "1274.65", date: "2026-02-27", ...confirmed } } as const;
const none = { month: "2026-01", profile: "yes", payment: { kind: "none" } } as const;
const base = { grossMonthly: "50000.00", context, horizon, asOf: "2026-12-31" };
const scenario = (grossMonthly: string) => fixedSalaryForecastScenario({
  grossMonthly, regime: "private-non-sectorized-indefinite", hasUnclassifiedVariablePay: "no",
});

it.each([
  ["50000.00", ["4166.67", "4166.66", "4166.67", "4166.67", "4166.66", "4166.67", "4166.67", "4166.66", "4166.67", "4166.67", "4166.66", "4166.67"]],
  ["0.01", ["0.00", "0.00", "0.00", "0.00", "0.00", "0.01", "0.00", "0.00", "0.00", "0.00", "0.00", "0.00"]],
])("P01/L1(a) allocates an eligible %s entitlement", (amount, expected) => {
  const result = calculateChristmasProvision({ context, horizon, scenario: scenario(amount) });
  expect(result).toMatchObject({ status: "complete", christmas: { amount }, warnings: ["art-219-textual-tension"] });
  if (result.status !== "complete") throw new Error("The fixture has a complete entitlement.");
  expect(result.allocations.map(({ amount }) => amount)).toEqual(expected);
});

it("P02/P03 preserves L02 scope and cent reconciliation", () => {
  const result = calculateChristmasProvision({ context, horizon, scenario: scenario("200000.01") });
  if (result.status !== "complete") throw new Error("Expected provision.");
  expect(result.allocations.reduce((sum, row) => sum + Math.round(Number(row.amount) * 100), 0)).toBe(20000001);
  expect(calculateChristmasProvision({
    context, horizon: { type: "rolling-12-months", startMonth: "2026-01" }, scenario: scenario("50000.00"),
  })).toMatchObject({ status: "unsupported", reason: "horizon-not-calendar-2026" });
});

it("I01/I02 sums only verified months and does not annualize one paid line", () => {
  expect(projectActualPayroll({ ...base, rows: [none, paid] })).toMatchObject({
    status: "partial", totals: { gross: "101274.65", isr: "3899.20", net: "91465.45" },
  });
  const rows = Array.from({ length: 12 }, (_, index) => index === 1 ? paid : {
    ...none, month: `2026-${String(index + 1).padStart(2, "0")}`,
  });
  expect(projectActualPayroll({ ...base, rows })).toMatchObject({
    status: "complete", totals: { gross: "601274.65", isr: "22439.20", net: "543375.45" },
  });
  expect(projectActualPayroll({ ...base, rows: [] })).toMatchObject({ status: "unknown", totals: null });
});

it("I03/M2(b) uses the exact Dominican civil month-end with no forecast fill", () => {
  expect(projectActualPayroll({ ...base, asOf: "2026-02-27", rows: [paid] })).toMatchObject({
    status: "invalid", issues: [{ code: "month-not-closed", path: "rows.0.month" }],
  });
  expect(projectActualPayroll({ ...base, asOf: "2026-02-28", rows: [paid] })).toMatchObject({
    status: "partial", totals: { gross: "51274.65", net: "46274.45" },
  });
  expect(projectActualPayroll({ ...base, asOf: "2026-02-27", rows: [
    { month: "2026-02", profile: "unknown", payment: { kind: "unknown" } },
  ] })).toMatchObject({ status: "invalid", issues: [{ code: "month-not-closed", path: "rows.0.month" }] });
});

it("M2(c) selects the January and February N04 caps independently", () => {
  expect(projectActualPayroll({ ...base, grossMonthly: "250000.00", rows: [
    { ...paid, month: "2026-01", payment: { ...paid.payment, date: "2026-01-31", amount: "10000.00" } },
    { ...none, month: "2026-02" },
  ] })).toMatchObject({ status: "partial", months: [
    { month: "2026-01", payroll: { netMonthly: "196093.96", components: {
      afp: { amount: "7175.00" }, sfs: { amount: "6589.14" }, isr: { amount: "50141.90" },
    } } },
    { month: "2026-02", payroll: { netMonthly: "188240.97", components: {
      afp: { amount: "7175.00" }, sfs: { amount: "7059.79" }, isr: { amount: "47524.24" },
    } } },
  ] });
});

it("I03/I04/I06 rejects duplicate, incompatible and unsupported payments", () => {
  for (const rows of [
    [paid, paid],
    [{ ...paid, payment: { ...paid.payment, date: "2026-03-02" } }],
    [{ ...paid, payment: { ...paid.payment, sameEmployer: "no" } }],
    [{ ...paid, payment: { ...paid.payment, coveredOvertime: "no" } }],
    [{ ...paid, payment: { ...paid.payment, date: "2027-01-01" } }],
    [{ ...paid, payment: { ...paid.payment, amount: "0.00" } }],
    [{ ...paid, payment: { kind: "commission", amount: "100.00" } }],
  ]) expect(projectActualPayroll({ ...base, rows })).toMatchObject({ status: "invalid" });
  expect(projectActualPayroll({ ...base, rows: [{ ...paid, profile: "unknown" }] }))
    .toMatchObject({ status: "unknown", totals: null });
});

it("F02 reports malformed active receipt dates before checking horizon coverage", () => {
  expect(projectActualPayroll({
    ...base, horizon: { type: "calendar-year", year: 2027 },
    rows: [{ ...paid, payment: { ...paid.payment, date: "2026-02-30" } }],
  })).toMatchObject({ status: "invalid", issues: [{ path: "rows.0.payment.date" }] });
});

it("F02 strips inactive input, preserves unknown evidence and keeps data out of reset scopes", () => {
  const dirty = { ...emptyActualMonth("2026-02"), amount: "bad", date: "bad", profile: "yes" as const };
  expect(readActualMonths([dirty]).rows).toEqual([{ month: "2026-02", profile: "yes", payment: { kind: "unknown" } }]);
  expect(readActualMonths([{ ...dirty, evidence: "none" }]).rows[0]?.payment).toEqual({ kind: "none" });
  expect(readActualMonths([{ ...dirty, evidence: "paid" }]).errors).toHaveProperty(["rows.0.amount"]);

  const a = { scope: "a-original", rows: [dirty], notice: "" };
  const b = { scope: "b-original", rows: [emptyActualMonth("2026-01")], notice: "" };
  expect(resetActualMonths(a, "a-new")).toMatchObject({ rows: [], notice: expect.any(String) });
  expect(resetActualMonths(b, b.scope)).toBe(b);
  expect(resetActualMonths(a, "restored")).toMatchObject({ rows: [] });
  expect(a.rows).toHaveLength(1);
});

it("F02 normalizes grouped payment strings and leaves genuinely missing amounts unresolved", () => {
  const draft = { ...emptyActualMonth("2026-02"), profile: "yes" as const, evidence: "paid" as const,
    date: "2026-02-27", ...confirmed };
  expect(readActualMonths([{ ...draft, amount: "1,274.65" }])).toEqual({ rows: [paid], errors: {} });
  expect(readActualMonths([draft]).rows[0]?.payment).toMatchObject({ amount: null });
  expect(projectActualPayroll({ ...base, rows: readActualMonths([draft]).rows })).toMatchObject({ status: "unknown" });
  expect(resetActualMonths({ scope: "visible", rows: [], notice: "Previously cleared" }, "hidden"))
    .toEqual({ scope: "hidden", rows: [], notice: "Previously cleared" });
});

it("L05-IMPL-L2: a well-formed month outside 2026 cannot enter the actual ledger", () => {
  const result = projectActualPayroll({ ...base, asOf: "2027-02-01", rows: [paid, { ...none, month: "2027-01" }] });
  expect(result).toMatchObject({ status: "invalid", issues: [{ code: "month-outside-coverage", path: "rows.1.month" }] });
  expect(result).not.toHaveProperty("totals");
});

it("L05-IMPL-L2: an actual month cannot exceed the payroll gross ceiling with a valid receipt", () => {
  const result = projectActualPayroll({
    ...base, grossMonthly: "99999999.99", rows: [paid, none],
  });
  expect(result).toMatchObject({ status: "invalid", issues: [{ code: "payroll-invalid", path: "rows.0.payment.amount" }] });
  expect(result).not.toHaveProperty("totals");
});

it("L05-IMPL-L2: a row below its confirmed sector minimum keeps the actual total unavailable", () => {
  const result = projectActualPayroll({ ...base, context: buildSalaryContext(true, "50000.01"), rows: [none] });
  expect(result).toMatchObject({ status: "invalid", issues: [{ code: "below-sector-minimum", path: "rows.0.payment.amount" }] });
  expect(result).not.toHaveProperty("totals");
  expect(projectActualPayroll({ ...base, context: buildSalaryContext(true, "50000.00"), rows: [none] }))
    .toMatchObject({ status: "partial", totals: { gross: "50000.00", net: "45191.00" } });
});
