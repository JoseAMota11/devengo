import { describe, expect, it } from "vitest";
import { calculateEmployerCost } from "@/domain/labor/employer-cost";
import { buildSalaryContext } from "@/components/calculators/salary-form";
import { readEmployerCost, emptyEmployerDraft } from "@/components/labor/employer-cost-form";

const input = {
  month: "2026-02", grossMonthly: "50000.00", context: buildSalaryContext(false, null),
  employer: "for-profit", employment: "yes", fixedWage: "yes",
  srl: { kind: "notified", rate: "0.011", applicable: "yes" },
} as const;

describe("L05 employer cost", () => {
  it.each([
    ["2026-02", "50000.00", "0.011", "3550.00", "3545.00", "550.00", "500.00", "8145.00", "58145.00"],
    ["2026-02", "500000.00", "0.011", "32976.66", "16465.11", "1021.81", "5000.00", "55463.58", "555463.58"],
    ["2026-01", "120000.00", "0.011", "8520.00", "8508.00", "953.69", "1200.00", "19181.69", "139181.69"],
    ["2026-02", "120000.00", "0.013", "8520.00", "8508.00", "1207.60", "1200.00", "19435.60", "139435.60"],
    ["2026-01", "500000.00", "0.012", "30778.22", "15367.43", "1040.39", "5000.00", "52186.04", "552186.04"],
    ["2026-02", "30000.35", "0.011105", "2130.02", "2127.02", "333.15", "300.00", "4890.19", "34890.54"],
    ["2026-02", "100000000.00", "0.016", "32976.66", "16465.11", "1486.27", "1000000.00", "1050928.04", "101050928.04"],
  ])("E01–E13 computes %s %s %s", (month, grossMonthly, rate, afp, sfs, srl, infotep, contributions, monthlyCost) => {
    expect(calculateEmployerCost({ ...input, month, grossMonthly, srl: { ...input.srl, rate } })).toMatchObject({
      status: "ok", employer: { afp: { amount: afp }, sfs: { amount: sfs }, srl: { amount: srl }, infotep: { amount: infotep } },
      contributions, monthlyCost,
    });
  });

  it.each([
    ["2026-01", "sfs", "216747.99", "216747.99", "15367.43"],
    ["2026-01", "sfs", "216748.00", "216748.00", "15367.43"],
    ["2026-01", "sfs", "216748.01", "216748.00", "15367.43"],
    ["2026-01", "afp", "433495.99", "433495.99", "30778.22"],
    ["2026-01", "afp", "433496.00", "433496.00", "30778.22"],
    ["2026-01", "afp", "433496.01", "433496.00", "30778.22"],
    ["2026-02", "srl", "92891.99", "92891.99", "1021.81"],
    ["2026-02", "srl", "92892.00", "92892.00", "1021.81"],
    ["2026-02", "srl", "92892.01", "92892.00", "1021.81"],
    ["2026-01", "srl", "86699.19", "86699.19", "953.69"],
    ["2026-01", "srl", "86699.20", "86699.20", "953.69"],
    ["2026-01", "srl", "86699.21", "86699.20", "953.69"],
    ["2026-02", "sfs", "232229.99", "232229.99", "16465.11"],
    ["2026-02", "sfs", "232230.00", "232230.00", "16465.11"],
    ["2026-02", "sfs", "232230.01", "232230.00", "16465.11"],
    ["2026-02", "afp", "464459.99", "464459.99", "32976.66"],
    ["2026-02", "afp", "464460.00", "464460.00", "32976.66"],
    ["2026-02", "afp", "464460.01", "464460.00", "32976.66"],
  ])("E05/E07–09 and M2(c) %s %s cap at %s", (month, key, grossMonthly, base, amount) => {
    expect(calculateEmployerCost({ ...input, month, grossMonthly })).toMatchObject({ employer: { [key]: { base, amount } } });
  });

  it.each([
    ["2026-04", "decree-548-03", false], ["2026-05", "transition-may-2026", true],
    ["2026-06", "decree-287-26", true], ["2026-07", "decree-287-26", true], ["2026-12", "decree-287-26", true],
  ])("M1/E10 documents %s without changing the rate", (month, regime, billingUnverified) => {
    expect(calculateEmployerCost({ ...input, month, srl: { ...input.srl, rate: "0.012" } }))
      .toMatchObject({ regime, billingUnverified, monthlyCost: "58195.00" });
  });

  it("M2 flags positive amounts rounded to zero and crosses the INFOTEP half-cent", () => {
    const zero = { amount: "0.00", state: "calculated", roundedToZero: true };
    expect(calculateEmployerCost({ ...input, grossMonthly: "0.01", srl: { ...input.srl, rate: "0.01" } }))
      .toMatchObject({ monthlyCost: "0.01", employer: { afp: zero, sfs: zero, srl: zero, infotep: zero } });
    expect(calculateEmployerCost({ ...input, grossMonthly: "0.49" })).toMatchObject({ employer: { infotep: zero } });
    expect(calculateEmployerCost({ ...input, grossMonthly: "0.50" }))
      .toMatchObject({ employer: { infotep: { amount: "0.01", roundedToZero: false } } });
  });

  it.each(["0.000", "0.005", "0.009999", "0.016001"])("V02 rejects %s before coverage", (rate) => {
    expect(calculateEmployerCost({ ...input, month: "2027-01", srl: { ...input.srl, rate } }))
      .toMatchObject({ status: "invalid", issues: [{ code: "srl-rate-range", path: "srl.rate" }] });
  });
  it.each([["0.01", "58095.00"], ["0.016", "58395.00"]])("accepts notified boundary %s", (rate, monthlyCost) => {
    expect(calculateEmployerCost({ ...input, srl: { ...input.srl, rate } })).toMatchObject({ monthlyCost });
  });

  it("V01/V04–07 distinguishes unmatched premium, eligibility, coverage and malformed fields", () => {
    for (const srl of [{ kind: "unknown" }, { ...input.srl, applicable: "no" }, { ...input.srl, applicable: "unknown" }]) {
      expect(calculateEmployerCost({ ...input, srl })).toMatchObject({
        status: "partial", monthlyCost: null, contributions: null, employee: { netMonthly: "45191.00" },
        employer: { afp: { amount: "3550.00" }, sfs: { amount: "3545.00" }, srl: { state: "unknown" }, infotep: { amount: "500.00" } },
      });
    }
    expect(calculateEmployerCost({ ...input, employer: "non-profit" })).toMatchObject({ status: "unsupported", reason: "employer-scope" });
    expect(calculateEmployerCost({ ...input, fixedWage: "no" })).toMatchObject({ status: "unsupported", reason: "wage-scope" });
    expect(calculateEmployerCost({ ...input, employment: "unknown" })).toMatchObject({ status: "unknown" });
    expect(calculateEmployerCost({ ...input, month: "2027-01" })).toMatchObject({ status: "unsupported", reason: "coverage" });
    expect(calculateEmployerCost({ ...input, month: "2026-13" })).toMatchObject({ status: "invalid" });
    expect(calculateEmployerCost({ ...input, grossMonthly: "0.00" })).toMatchObject({ status: "invalid" });
    expect(calculateEmployerCost({ ...input, context: buildSalaryContext(true, "60000.00") }))
      .toMatchObject({ status: "unsupported", reason: "below-sector-minimum" });
    expect(calculateEmployerCost({ ...input, vacationProvision: "0.00" })).toMatchObject({ status: "invalid" });
  });

  it("F01 normalizes exact percentage points and rejects malformed syntax", () => {
    const draft = { ...emptyEmployerDraft, month: "2026-02", gross: "50,000.00", srlPercent: "1.1000" };
    expect(readEmployerCost(draft).input).toMatchObject({ grossMonthly: "50000.00", srl: { rate: "0.011", applicable: "unknown" } });
    expect(readEmployerCost({ ...draft, srlPercent: "" }).input).toMatchObject({ srl: { kind: "unknown" } });
    for (const srlPercent of ["1.60001", "1,10", "1e0", "Infinity", "NaN", "1.10%"]) {
      expect(readEmployerCost({ ...draft, srlPercent }).errors).toHaveProperty("srlPercent");
    }
  });
});

it("F01 validates active salary, minimum, month and technical rate bounds before calculation", () => {
  expect(Object.keys(readEmployerCost({ ...emptyEmployerDraft, minimumEnabled: true }).errors))
    .toEqual(["month", "gross", "minimum"]);
  const ready = { ...emptyEmployerDraft, month: "2026-03", gross: "50000", minimumEnabled: true, minimum: "25000" };
  expect(readEmployerCost(ready).input).toMatchObject({ context: { estimateMode: "confirmed", sectorMinimumMonthly: "25000.00" } });
  expect(readEmployerCost({ ...ready, gross: "bad", minimum: "bad", srlPercent: "1.6001" }))
    .toMatchObject({ input: null, errors: { gross: expect.any(String), minimum: expect.any(String), srlPercent: expect.any(String) } });
  expect(readEmployerCost({ ...ready, minimumEnabled: false, minimum: "bad" }).input)
    .toMatchObject({ context: { estimateMode: "standard" } });
});

it("L05-IMPL-L2: a confirmed out-of-scope employment profile cannot produce employer totals", () => {
  const result = calculateEmployerCost({ ...input, employment: "no" });
  expect(result).toMatchObject({ status: "unsupported", reason: "employment-scope", path: "employment" });
  expect(result).not.toHaveProperty("monthlyCost");
});
