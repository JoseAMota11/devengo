import { expect, it } from "vitest";
import { deriveProfitSharing, emptyProfitDraft, profitFieldForIssue } from "@/components/labor/profit-sharing-form";

const today = "2027-04-15";
const base = { ...emptyProfitDraft, hire: "2024-02-01", relationship: "ongoing-at-close" as const,
  wages: "30,000", ordinaryFixed: "yes" as const };

it("A04/A05: a cap-only form excludes stale profit and aggregate fields", () => {
  const result = deriveProfitSharing({ ...base, profitAmount: "abc", subjectCap: "Infinity", paymentDate: "invalid inactive field" }, today);
  expect(result.errors).toEqual({});
  expect(result.input).toMatchObject({ profits: { state: "unknown" }, paymentDate: { state: "unknown" }, earnings: { value: { amount: "30000.00", basis: "december" } } });
});

it("A03/A05/A06: accepts signed loss, rejects malformed active values and recovers", () => {
  const explicit = { ...base, profitMode: "confirmed" as const, profitAmount: "-10", profitRecord: "2027-03-31", profitFinal: "yes" as const };
  expect(deriveProfitSharing(explicit, today).input).toMatchObject({ profits: { amount: "-10.00" } });
  expect(deriveProfitSharing({ ...explicit, profitAmount: "broken" }, today)).toMatchObject({ input: null, errors: { profitAmount: expect.any(String) } });
  expect(deriveProfitSharing({ ...explicit, profitAmount: "0", sumOfCaps: "abc" }, today).input).toMatchObject({ profits: { amount: "0.00" } });
});

it("A04/A08: preserves a large exact corporate amount and maps domain paths to active controls", () => {
  const result = deriveProfitSharing({ ...base, profitMode: "confirmed", profitAmount: "999,999,999,999,999,999.98",
    profitRecord: "2027-03-31", profitFinal: "yes" }, today);
  expect(result.input).toMatchObject({ profits: { amount: "999999999999999999.98" } });
  expect(profitFieldForIssue("profits.aggregate.sumOfCaps")).toBe("sumOfCaps");
  expect(profitFieldForIssue("paymentDate")).toBe("paymentDate");
});

it("A04/A05: records full aggregate only with verified active positive branch", () => {
  const draft = { ...base, profitMode: "confirmed" as const, profitAmount: "1000000", profitRecord: "2027-03-31",
    aggregateMode: "confirmed" as const, sumOfCaps: "250,000.00", subjectCap: "56651.28", count: "3",
    aggregateRecord: "2027-03-31" };
  expect(deriveProfitSharing(draft, today).input).toMatchObject({ profits: { aggregate: {
    count: 3, subjectCap: "56651.28", sumOfCaps: "250000.00",
  } } });
  expect(deriveProfitSharing({ ...draft, count: "1.2", aggregateRecord: "" }, today))
    .toMatchObject({ input: null, errors: { count: expect.any(String), aggregateRecord: expect.any(String) } });
  expect(deriveProfitSharing({ ...draft, profitAmount: "-0.10" }, today).input?.profits).not.toHaveProperty("aggregate");
});

it("A03/A05: strips stale salary before closing, maps employer types, and requires valid early exit data", () => {
  expect(deriveProfitSharing(base, "2026-12-07").input).toMatchObject({ earnings: { state: "unknown" } });
  expect(deriveProfitSharing({ ...base, relationship: "ended", exit: "", employerKind: "agricultural", capital: "-4" }, today))
    .toMatchObject({ input: null, errors: { exit: expect.any(String), capital: expect.any(String) } });
  const exited = { ...base, hire: "2023-09-01", relationship: "ended" as const, exit: "2026-08-31", wages: "240000",
    employerKind: "agricultural" as const, operationsStart: "2020-01-01", capital: "500,000,000.00" };
  expect(deriveProfitSharing(exited, "2026-12-07").input).toMatchObject({ employer: { capital: { value: "500000000.00" } },
    earnings: { value: { basis: "overlap", through: "2026-08-31" } } });
  expect(profitFieldForIssue("employment.relationship.last")).toBe("exit");
});

it("A04: rejects out-of-bounds company money and malformed active salary without coercion", () => {
  expect(deriveProfitSharing({ ...base, wages: "100000000.01", profitMode: "confirmed",
    profitAmount: "2000000000000000000" }, today)).toMatchObject({ input: null, errors: { wages: expect.any(String), profitAmount: expect.any(String) } });
  expect(deriveProfitSharing({ ...base, employerKind: "startup-sector", operationsStart: "2020-01-01" }, today).input)
    .toMatchObject({ employer: { kind: "startup-sector", operationsStart: { value: "2020-01-01" } } });
});

it("L04-IMPL-L2: ordinary private employer preserves coverage flags and drops stale industry facts", () => {
  const draft = { ...base, employerKind: "other-private" as const, covered: "yes" as const, infotep: "unknown" as const,
    operationsStart: "bad date", capital: "bad amount", solelyAgricultural: "yes" as const };
  const result = deriveProfitSharing(draft, today);
  expect(result.errors).toEqual({});
  expect(result.input?.employer).toEqual({ kind: "other-private", covered: "yes", infotep: "unknown" });
});
