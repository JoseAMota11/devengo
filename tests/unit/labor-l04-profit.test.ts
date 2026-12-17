import { expect, it } from "vitest";
import { calculateProfitSharing } from "@/domain/labor/profit-sharing";

const known = <T,>(value: T) => ({ state: "known", value });
const unknown = { state: "unknown" };
const payable = { state: "confirmed", amount: "1000000.00", recordedOn: "2027-03-31", final: "yes" };
const fiscal = { start: "2026-01-01", end: "2026-12-31" };
const employment = { kind: "indefinite", continuous: "yes", hire: known("2024-02-01"), relationship: { kind: "ongoing-at-close" } };
const employer = { kind: "other-private", covered: "yes", infotep: "yes" };
function earnings(amount: string, basis = "december", from = "2026-12-01", through = "2026-12-31") {
  return known({ amount, basis, from, through, ordinaryFixed: "yes" });
}
const base = { fiscal, asOf: "2027-04-15", employment, employer, earnings: earnings("30000.00"),
  profits: unknown, paymentDate: unknown };
const aggregate = { state: "confirmed", fiscal, recordedOn: "2027-03-31", censusComplete: "yes",
  sameEmployer: "yes", includedOnce: "yes", count: 3, subjectCap: "56651.28", sumOfCaps: "250000.00" };
function ended(hire: string, exit: string) {
  return { ...employment, hire: known(hire), relationship: { kind: "ended", last: exit } };
}
function withProfit(amount: string, next = aggregate) {
  return { ...payable, amount, aggregate: next };
}

it.each([
  ["2026-05-01", "overlap", "240000.00", "37767.52", "38.a"],
  ["2026-07-01", "overlap", "180000.00", "28325.64", "38.a"],
  ["2026-01-02", "overlap", "359000.00", "56493.92", "38.a"],
  ["2026-01-01", "december", "30000.00", "56651.28", "38.b"],
  ["2025-12-31", "december", "30000.00", "56651.28", "38.b"],
  ["2024-01-02", "december", "30000.00", "56651.28", "38.b"],
  ["2024-01-01", "december", "30000.00", "75535.04", "38.c"],
  ["2023-12-31", "december", "30000.00", "75535.04", "38.c"],
])("B01–B04: applies 38(a–c) to %s", (hire, basis, wages, amount, rule) => {
  expect(calculateProfitSharing({ ...base, employment: { ...employment, hire: known(hire) },
    earnings: earnings(wages, basis, basis === "overlap" ? hire : "2026-12-01"),
  })).toMatchObject({ status: "ok", summary: "cap-only", rule, cap: { amount }, gross: { reason: "profits-unknown" } });
});

it("B05–B09/M4: dates of early exit, no overlap and fiscal close", () => {
  expect(calculateProfitSharing({ ...base, asOf: "2026-12-07", earnings: unknown })).toMatchObject({ reason: "fiscal-close-unconfirmed" });
  expect(calculateProfitSharing({ ...base, asOf: "2026-12-07", employment: ended("2023-09-01", "2026-08-31"),
    earnings: earnings("240000.00", "overlap", "2026-01-01", "2026-08-31") }))
    .toMatchObject({ summary: "cap-only", rule: "38.d", cap: { amount: "50356.69" } });
  expect(calculateProfitSharing({ ...base, employment: ended("2025-04-15", "2026-04-13"),
    earnings: earnings("103000.00", "overlap", "2026-01-01", "2026-04-13") })).toMatchObject({ rule: "38.a", cap: { amount: "16208.56" } });
  expect(calculateProfitSharing({ ...base, earnings: unknown, employment: ended("2025-04-15", "2026-04-14") })).toMatchObject({ cap: { reason: "partial-exercise-38b" } });
  expect(calculateProfitSharing({ ...base, employment: ended("2025-04-15", "2025-12-31") })).toMatchObject({ issues: [{ code: "no-fiscal-year-overlap" }] });
  expect(calculateProfitSharing({ ...base, employment: ended("2026-03-15", "2026-02-01") })).toMatchObject({ issues: [{ code: "date-order" }] });
  expect(calculateProfitSharing({ ...base, employment: ended("2024-01-01", "2026-12-31"),
    earnings: earnings("360000.00", "overlap", "2026-01-01") })).toMatchObject({ rule: "38.d" });
});

it("B10–B12: checks known exemptions and uncertainty", () => {
  const agricultural = { kind: "agricultural", covered: "yes", infotep: "yes", operationsStart: known("2020-01-01"),
    contraryAgreement: "no", solelyAgricultural: "yes", capital: known("1000000.00") };
  expect(calculateProfitSharing({ ...base, employer: { kind: "free-zone" } })).toMatchObject({ reason: "exempt-free-zone" });
  expect(calculateProfitSharing({ ...base, employment: { ...employment, kind: "fixed-term" } })).toMatchObject({ reason: "contract-scope" });
  expect(calculateProfitSharing({ ...base, employer: agricultural })).toMatchObject({ reason: "exempt-agricultural-capital" });
  expect(calculateProfitSharing({ ...base, employer: { ...agricultural, capital: known("1000000.01") } })).toMatchObject({ status: "ok" });
  expect(calculateProfitSharing({ ...base, employer: { ...agricultural, capital: unknown } })).toMatchObject({ reason: "eligibility-unknown" });
  const industrial = { kind: "startup-sector", covered: "yes", infotep: "yes", operationsStart: known("2024-01-01"), contraryAgreement: "no" };
  expect(calculateProfitSharing({ ...base, employer: industrial })).toMatchObject({ reason: "exempt-startup" });
  expect(calculateProfitSharing({ ...base, employer: { ...industrial, contraryAgreement: "yes" } })).toMatchObject({ reason: "agreement-scope" });
  expect(calculateProfitSharing({ ...base, employer: { ...industrial, contraryAgreement: "unknown" } })).toMatchObject({ reason: "eligibility-unknown" });
  expect(calculateProfitSharing({ ...base, employer: { ...industrial, operationsStart: known("2023-01-01") } })).toMatchObject({ status: "ok" });
  expect(calculateProfitSharing({ ...base, employer: { ...industrial, operationsStart: known("2023-07-01") } })).toMatchObject({ reason: "employer-scope" });
});

it.each(["0.00", "-40.00"])("B14/M4: confirmed loss or zero %s and payment date conflict", (amount) => {
  expect(calculateProfitSharing({ ...base, earnings: unknown, profits: { ...payable, amount } })).toMatchObject({
    gross: { state: "confirmed-zero", amount: "0.00" }, infotep: { state: "confirmed-zero" },
  });
  expect(calculateProfitSharing({ ...base, profits: { ...payable, amount }, paymentDate: known("2027-04-01") }))
    .toMatchObject({ status: "invalid", issues: [{ code: "payment-date-with-no-profit" }] });
});

it.each([
  ["1000000.00", "22660.51", "113.30"], ["2500000.00", "56651.28", "283.26"],
  ["5000000.00", "56651.28", "283.26"], ["0.04", "0.00", "0.00"],
])("B15–B17: values verified profit %s without valuing net", (amount, gross, hold) => {
  expect(calculateProfitSharing({ ...base, profits: withProfit(amount) })).toMatchObject({
    gross: { state: "calculated", amount: gross, roundedToZero: gross === "0.00" },
    infotep: { amount: hold }, isr: { reason: "payment-year-coverage" }, net: { reason: "payment-year-coverage" },
    paymentWindow: ["2027-03-31", "2027-04-30"],
  });
});

it("M4/L1: positive raw cap rounds to zero and withholding crosses the half-cent threshold", () => {
  const tiny = { ...base, employment: ended("2025-12-02", "2026-01-01"),
    earnings: earnings("0.03", "overlap", "2026-01-01", "2026-01-01"),
    profits: withProfit("1000.00", { ...aggregate, count: 0, subjectCap: "0.00", sumOfCaps: "0.00" }) };
  const rounded = { state: "calculated", amount: "0.00", roundedToZero: true };
  expect(calculateProfitSharing(tiny)).toMatchObject({ cap: rounded, gross: rounded, infotep: rounded });
  const sole = { ...aggregate, count: 1, sumOfCaps: "56651.28" };
  expect(calculateProfitSharing({ ...base, profits: withProfit("9.90", sole) })).toMatchObject({ gross: { amount: "0.99" }, infotep: rounded });
  expect(calculateProfitSharing({ ...base, profits: withProfit("10.00", sole) })).toMatchObject({ gross: { amount: "1.00" }, infotep: { amount: "0.01" } });
});

it("B18–B20: rejects conflicting aggregate facts while preserving the cap", () => {
  expect(calculateProfitSharing({ ...base, profits: payable })).toMatchObject({ summary: "cap-only", gross: { reason: "aggregate-unverified" } });
  for (const [delta, code] of [
    [{ subjectCap: "56651.29" }, "aggregate-subject-mismatch"],
    [{ sumOfCaps: "50000.00" }, "aggregate-below-individual"],
    [{ count: 3, sumOfCaps: "56651.29" }, "aggregate-count-mismatch"],
    [{ count: 1 }, "aggregate-count-mismatch"],
    [{ sameEmployer: "no" }, "aggregate-period-or-unit"],
  ] as const) {
    expect(calculateProfitSharing({ ...base, profits: withProfit("1000000.00", { ...aggregate, ...delta }) }))
      .toMatchObject({ status: "invalid", issues: [{ code }], cap: { amount: "56651.28" } });
  }
});

it("B21–B26/L1: validates early and late payment, fiscal coverage, and December wage", () => {
  expect(calculateProfitSharing({ ...base, fiscal: { ...fiscal, end: "2026-11-30" } })).toMatchObject({ reason: "coverage" });
  expect(calculateProfitSharing({ ...base, paymentDate: known("2026-12-31") })).toMatchObject({ status: "invalid" });
  expect(calculateProfitSharing({ ...base, asOf: "2028-05-01", paymentDate: known("2028-04-01"), profits: withProfit("1000000.00") }))
    .toMatchObject({ gross: { amount: "22660.51" }, infotep: { reason: "payment-year-coverage" }, paymentOutsideWindow: true });
  expect(calculateProfitSharing({ ...base, earnings: earnings("35000.00") })).toMatchObject({ cap: { amount: "66093.16" } });
  expect(calculateProfitSharing({ ...base, earnings: earnings("30000.00", "december", "2026-12-02") })).toMatchObject({ status: "invalid" });
  expect(calculateProfitSharing({ ...base, payrollContextForNet: {} })).toMatchObject({ status: "invalid" });
});

it.each([
  [{ kind: "unknown" }, "eligibility-unknown"],
  [{ kind: "outside-scope" }, "employer-scope"],
  [{ ...employer, covered: "no" }, "employer-scope"],
  [{ ...employer, infotep: "no" }, "employer-scope"],
  [{ ...employer, covered: "unknown" }, "eligibility-unknown"],
  [{ ...employer, infotep: "unknown" }, "eligibility-unknown"],
  [{ kind: "agricultural", covered: "yes", infotep: "yes", solelyAgricultural: "no", capital: known("1000000.00"),
    operationsStart: unknown, contraryAgreement: "unknown" }, "employer-scope"],
  [{ kind: "startup-sector", covered: "yes", infotep: "yes", operationsStart: unknown, contraryAgreement: "unknown" }, "eligibility-unknown"],
  [{ kind: "startup-sector", covered: "yes", infotep: "yes", operationsStart: known("2026-02-01"), contraryAgreement: "no" }, "employer-scope"],
] as const)("B10–B12: employer evidence %#", (facts, reason) => {
  expect(calculateProfitSharing({ ...base, employer: facts })).toMatchObject({ reason });
});

it("B05/B08/B09/B21: validates dates and unknown employment facts independently", () => {
  const cases = [
    [{ fiscal: { start: "2026-12-31", end: "2026-01-01" } }, { status: "invalid" }],
    [{ asOf: "2026-12-07", employment: ended("2025-01-01", "2026-12-31"), earnings: unknown }, { status: "invalid" }],
    [{ employment: { ...employment, hire: known("2027-01-01") } }, { issues: [{ code: "no-fiscal-year-overlap" }] }],
    [{ asOf: "2026-05-01", employment: { ...employment, hire: known("2026-05-02") }, earnings: unknown }, { status: "invalid" }],
    [{ employment: { ...employment, kind: "unknown" } }, { reason: "eligibility-unknown" }],
    [{ employment: { ...employment, continuous: "unknown" } }, { reason: "eligibility-unknown" }],
    [{ employment: { ...employment, continuous: "no" } }, { reason: "continuity-scope" }],
    [{ employment: { ...employment, hire: unknown } }, { reason: "eligibility-unknown" }],
    [{ employment: { ...employment, relationship: { kind: "unknown" } } }, { reason: "eligibility-unknown" }],
    [{ employment: ended("2024-02-01", "2027-02-01") }, { rule: "38.b" }],
  ] as const;
  for (const [variation, expected] of cases) expect(calculateProfitSharing({ ...base, ...variation })).toMatchObject(expected);
});

it("B18–B24: rejects conflicting dates and separates unknown records from missing earnings", () => {
  for (const [variation, expected] of [
    [{ profits: { ...payable, recordedOn: "2026-12-29" } }, { status: "invalid" }],
    [{ profits: { ...payable, recordedOn: "2027-05-01" } }, { status: "invalid" }],
    [{ profits: { ...payable, final: "unknown" } }, { gross: { reason: "fiscal-close-unconfirmed" } }],
    [{ profits: { ...payable, amount: "0.00", aggregate } }, { status: "invalid" }],
    [{ profits: withProfit("1000.00", { ...aggregate, recordedOn: "2026-12-29" }) }, { status: "invalid" }],
    [{ profits: withProfit("1000.00", { ...aggregate, recordedOn: "2027-05-01" }) }, { status: "invalid" }],
    [{ profits: withProfit("1000.00", { ...aggregate, censusComplete: "unknown" }) }, { gross: { reason: "aggregate-unverified" } }],
    [{ profits: withProfit("1000.00", { ...aggregate, includedOnce: "unknown" }) }, { gross: { reason: "aggregate-unverified" } }],
    [{ profits: withProfit("1000.00", { ...aggregate, includedOnce: "no" }) }, { status: "invalid" }],
    [{ profits: withProfit("1000.00", { ...aggregate, fiscal: { ...fiscal, end: "2027-12-31" } }) }, { status: "invalid" }],
    [{ profits: withProfit("1000.00", { ...aggregate, fiscal: { ...fiscal, start: "2025-12-31" } }) }, { status: "invalid" }],
    [{ profits: withProfit("1000.00"), earnings: unknown }, { gross: { reason: "earnings-unknown" } }],
    [{ earnings: earnings("0.00") }, { cap: { reason: "no-positive-ordinary-earnings" } }],
    [{ earnings: known({ ...earnings("30000.00").value, ordinaryFixed: "no" }) }, { cap: { reason: "earnings-scope" } }],
    [{ earnings: known({ ...earnings("30000.00").value, ordinaryFixed: "unknown" }) }, { cap: { reason: "earnings-unknown" } }],
  ] as const) expect(calculateProfitSharing({ ...base, ...variation })).toMatchObject(expected);
});
