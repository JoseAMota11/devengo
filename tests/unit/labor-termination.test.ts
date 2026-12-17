import { describe, expect, test } from "vitest";
import { calculateTermination, type TerminationInput } from "@/domain/labor/termination";
import type { ComponentKey, Credit } from "@/domain/labor/termination-input";
import { calculateChristmasSalary } from "@/domain/labor/christmas";

const today = "2026-12-07";
const keys = ["notice", "severance", "christmas", "vacationAcquired", "vacationProportional"] as const;
const cleanProtections = { art26: "no", workerSuspension: "no", vacation: "no", art232: "no", art392: "no" } as const;
const fixed = { state: "fixed-monthly", monthly: "30000.00", invariableOrdinaryLookback: "yes" } as const;
const habitual = { kind: "fixed-monthly", monthly: "30000.00", hasVariablePay: "no" } as const;

function base(startDate = "2026-01-01", endDate = "2026-08-31"): TerminationInput {
  return {
    startDate, endDate, exerciseDate: endDate, asOf: today, employmentKey: "example",
    regime: "ordinary-private-nonsectorized", contractType: "indefinite", cause: "employer-desahucio",
    continuousSingleEmployer: "yes", completionConfirmed: "yes", writtenCommunication: "yes", authorityReportedWithin48h: "yes",
    protections: { ...cleanProtections }, otherProhibitionOrDispute: "no",
    priorAnnualSettlements: startDate <= "2005-01-01" ? "no" : "not-applicable",
    nonstandardTermsOrAdvances: "no", actualVacationRanges: [],
    notice: { state: "omitted" }, terminationBase: { ...fixed },
    christmas: { state: "unknown" }, vacation: { state: "unknown" },
    paymentHistory: {
      notice: { state: "none-paid" }, severance: { state: "none-paid" }, christmas: { state: "none-paid" },
      vacationAcquired: { state: "none-paid" }, vacationProportional: { state: "none-paid" },
    }, credits: [],
  };
}

function earnings(startDate: string, endDate: string) {
  const monthEnds = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return monthEnds.flatMap((number, index) => {
    const month = String(index + 1).padStart(2, "0");
    const first = `2026-${month}-01`;
    const last = `2026-${month}-${number}`;
    if (last < startDate || first > endDate) return [];
    return [{ from: first < startDate ? startDate : first, to: last > endDate ? endDate : last, kind: "actual" as const,
      ordinary: "30000.00", ordinaryCommissions: "0.00", zeroConfirmed: false }];
  });
}

function short() {
  const input = base();
  return {
    ...input,
    christmas: { state: "provided", rows: earnings(input.startDate, input.endDate), hasUnclassifiedVariablePay: "no",
      commissionsConfirmedOrdinary: false },
    vacation: { state: "provided", habitualMonthlyRemuneration: habitual,
      accrualHistory: { state: "complete", outstanding: [] } },
  } satisfies TerminationInput;
}

function mixed() {
  const input = base("2024-02-01", "2026-10-31");
  return {
    ...input,
    christmas: { ...short().christmas, rows: earnings(input.startDate, input.endDate) },
    vacation: { ...short().vacation, accrualHistory: { state: "complete", outstanding: [
      { accrualStart: "2025-02-01", accrualEnd: "2026-01-31", usage: { state: "wholly-unused" } },
    ] } },
  } satisfies TerminationInput;
}

function given(verifiedDays: number) {
  return { state: "given", verifiedDays, obligationsContinued: "yes", specialArrangement: "no" } as const;
}

function credit(input: TerminationInput, key: ComponentKey, gross: string | null, id = "c1"): Credit {
  const period = key === "vacationAcquired" && input.vacation.state === "provided"
    ? input.vacation.accrualHistory.outstanding[0] : undefined;
  const from = period?.accrualStart ?? (key === "christmas" ? (input.startDate < "2026-01-01" ? "2026-01-01" : input.startDate)
    : key === "vacationProportional" ? input.startDate : input.endDate);
  return { id, gross, receivedOn: input.endDate,
    target: { employmentKey: input.employmentKey, key, from, to: period?.accrualEnd ?? input.endDate } };
}

function claim(input: TerminationInput, key: ComponentKey, state: "partially-paid" | "fully-paid", ...credits: [Credit, ...Credit[]]) {
  const [first, ...rest] = credits;
  input.credits.push(...credits);
  input.paymentHistory[key] = { state, creditIds: [first.id, ...rest.map(({ id }) => id)] };
}

function ok(input: TerminationInput, now = today) {
  const result = calculateTermination(input, now);
  expect(result.status).toBe("ok");
  if (result.status !== "ok") throw new Error(JSON.stringify(result));
  return result;
}

function excluded(input: TerminationInput, reason: string, now = today) {
  expect(calculateTermination(input, now)).toMatchObject({ status: "unsupported", reason });
}

function issue(code: string) {
  return { state: "invalid", issues: expect.arrayContaining([expect.objectContaining({ code })]) };
}

describe("L03 eligibility", () => {
  test("E01 each protected condition and unknown independently suppress all amounts", () => {
    for (const key of Object.keys(cleanProtections) as (keyof typeof cleanProtections)[]) {
      excluded({ ...short(), protections: { ...cleanProtections, [key]: "yes" } }, "desahucio-without-effect");
      excluded({ ...short(), protections: { ...cleanProtections, [key]: "unknown" } }, "eligibility-unknown");
    }
  });

  test("E02 other prohibition or dispute remains a generic guard", () => {
    excluded({ ...short(), otherProhibitionOrDispute: "yes" }, "prohibition-or-dispute");
    excluded({ ...short(), otherProhibitionOrDispute: "unknown" }, "eligibility-unknown");
    expect(calculateTermination({ ...short(), diagnosis: "extra" }, today)).toMatchObject({ status: "invalid" });
  });

  test("E03 / M1 shared vacation overlaps exercise or the remaining notice", () => {
    const input = { ...mixed(), exerciseDate: "2026-10-03", notice: given(28), vacation: { state: "unknown" } } as const;
    const withRanges = (from: string, to: string) => ({ ...input, actualVacationRanges: [{ from, to }] });
    for (const when of [["2026-10-01", "2026-10-03"], ["2026-10-03", "2026-10-03"]]) {
      excluded(withRanges(when[0]!, when[1]!), "desahucio-without-effect");
    }
    excluded(withRanges("2026-10-10", "2026-10-24"), "prohibition-or-dispute");
    excluded(withRanges("2026-10-31", "2026-10-31"), "prohibition-or-dispute");
    expect(ok(withRanges("2026-07-15", "2026-07-17")).components.severance).toMatchObject({ gross: "69240.45" });
  });

  test("E04 schema, coverage and confirmed protections have precedence", () => {
    excluded({ ...base(), protections: { ...cleanProtections, art26: "yes", art392: "unknown" } }, "desahucio-without-effect");
    const outside = { ...base("2024-01-01", "2025-11-30"), asOf: "2025-11-30",
      protections: { ...cleanProtections, art232: "yes" } } as const;
    excluded(outside, "coverage");
    expect(calculateTermination({ ...outside, startDate: "2025-12-01" }, today)).toMatchObject({ status: "invalid" });
  });

  test("E05 ordinary indefinite employer desahucio is the only covered regime, contract and cause", () => {
    excluded({ ...short(), cause: "other" }, "termination-cause");
    excluded({ ...short(), cause: "unknown" }, "termination-cause");
    excluded({ ...short(), contractType: "other" }, "contract-type");
    excluded({ ...short(), regime: "other" }, "employment-type");
  });

  test("E06 unconfirmed continuity, completion and formalities", () => {
    for (const answer of ["no", "unknown"] as const) {
      excluded({ ...short(), continuousSingleEmployer: answer }, "continuity-unconfirmed");
      excluded({ ...short(), completionConfirmed: answer }, "termination-unconfirmed");
      excluded({ ...short(), writtenCommunication: answer }, "formality-unconfirmed");
      excluded({ ...short(), authorityReportedWithin48h: answer }, "formality-unconfirmed");
    }
  });

  test("E07 Ley 187-07 before and on the cutoff, with independent clean amount", () => {
    for (const start of ["2003-05-01", "2005-01-01"]) {
      for (const history of ["yes", "unknown"] as const) {
        excluded({ ...base(start, "2026-01-31"), priorAnnualSettlements: history }, "law-187-07");
      }
    }
    expect(ok(base("2003-05-01", "2026-01-31")).components.severance).toMatchObject({ days: 519, gross: "653378.09" });
  });

  test("E08 earlier service and later historical advances remain excluded", () => {
    excluded(base("1990-03-01", "2026-01-31"), "pre-1992-service");
    for (const answer of ["yes", "unknown"] as const) {
      excluded({ ...base("2006-01-01"), nonstandardTermsOrAdvances: answer }, "complex-history");
    }
  });

  test("E09 coverage, ordering, leap validation and 2025 exercise for a 2026 exit", () => {
    for (const date of ["2025-12-31", "2027-01-01"]) {
      excluded({ ...base("2024-01-01", date), asOf: date }, "coverage", "2027-01-02");
    }
    excluded({ ...base(), asOf: "2027-01-01" }, "coverage", "2027-01-02");
    for (const input of [{ ...base(), asOf: "2026-12-08" }, base("2026-02-29"), base("2026-09-01")]) {
      expect(calculateTermination(input, today)).toMatchObject({ status: "invalid" });
    }
    expect(ok({ ...base("2024-01-01", "2026-01-08"), exerciseDate: "2025-12-11", notice: given(28) }).components.notice)
      .toMatchObject({ state: "zero", zeroReason: "notice-satisfied" });
  });

  test("E10 malformed, overlapping and out-of-employment vacation ranges are invalid", () => {
    for (const ranges of [
      [{ from: "2026-01-01", to: "2026-02-01" }, { from: "2026-02-01", to: "2026-02-02" }],
      [{ from: "2026-02-01", to: "2026-01-01" }],
      [{ from: "2026-08-31", to: "2026-09-01" }],
    ]) expect(calculateTermination({ ...short(), actualVacationRanges: ranges }, today)).toMatchObject({ status: "invalid" });
  });
});

const boundaryCases = [
  ["B01", "2026-01-15", ["2026-04-13", "2026-04-14", "2026-04-15"], [0, 7, 7], [0, 6, 6]],
  ["B02", "2026-01-01", ["2026-06-29", "2026-06-30", "2026-07-01"], [7, 7, 14], [6, "initial-six-months", 13]],
  ["B03", "2025-02-01", ["2026-01-30", "2026-01-31", "2026-02-01"], [14, 14, 28], [13, "one-year", 21]],
  ["B04", "2021-02-01", ["2026-01-30", "2026-01-31", "2026-02-01"], [28, 28, 28], [97, "five-years", 115]],
  ["B05", "2024-02-01", ["2026-04-29", "2026-04-30", "2026-05-01"], [28, 28, 28], [42, 42, 48]],
  ["B06", "2024-02-01", ["2026-07-30", "2026-07-31", "2026-08-01"], [28, 28, 28], [48, "remainder-six-months", 55]],
  ["B07", "2025-11-30", ["2026-02-26", "2026-02-27", "2026-02-28", "2026-03-01", "2026-03-02"], [0, "edge", "edge", "edge", 7], [0, "edge", "edge", "edge", 6]],
  ["B08", "2024-02-29", ["2026-02-26", "2026-02-27", "2026-02-28", "2026-03-01"], [28, 28, 28, 28], [34, "edge", "edge", 42]],
  ["B09", "2026-03-31", ["2026-06-28", "2026-06-29", "2026-06-30", "2026-07-01"], [0, "edge", "edge", 7], [0, "edge", "edge", 6]],
  ["B10", "2024-02-29", ["2026-08-27", "2026-08-28", "2026-08-29"], [28, 28, 28], [48, "remainder-six-months", 55]],
  ["B11", "2024-05-01", ["2026-04-29", "2026-04-30", "2026-05-01"], [28, 28, 28], [34, 42, 42]],
] as const;

const oracle: Record<number, string> = {
  0: "0.00", 6: "7553.50", 7: "8812.42", 13: "16365.93", 14: "17624.84", 21: "26437.26",
  28: "35249.69", 34: "42803.19", 42: "52874.53", 48: "60428.03", 55: "69240.45", 97: "122114.98", 115: "144775.49",
};

test.each(boundaryCases)("%s anchored service thresholds and neighboring dates", (_id, start, dates, notice, severance) => {
  dates.forEach((end, index) => {
    const result = ok(base(start, end));
    for (const key of ["notice", "severance"] as const) {
      const expected = (key === "notice" ? notice : severance)[index];
      const line = result.components[key];
      if (typeof expected === "number") expect(line).toMatchObject({ days: expected, gross: oracle[expected] });
      else if (expected === "edge") expect(line).toMatchObject({ state: "unavailable", reason: "date-convention-edge" });
      else expect(line).toMatchObject({ state: "blocked", decisionId: "D-02", boundary: expected });
    }
  });
});

test("B12 date edge takes precedence over unverified base, which takes precedence over D-02", () => {
  const edge = base("2025-11-30", "2026-02-28");
  const boundary = base("2024-02-01", "2026-07-31");
  for (const terminationBase of [{ state: "unknown" }, { ...fixed, invariableOrdinaryLookback: "no" }] as const) {
    expect(ok({ ...edge, terminationBase }).components.severance).toMatchObject({ reason: "date-convention-edge" });
    expect(ok({ ...boundary, terminationBase }).components.severance).toMatchObject({ reason: "termination-base-unverified" });
  }
});

describe("L03 notice", () => {
  const input = base("2024-02-01", "2026-04-30");
  test("P01 zero below three months even if notice and base are unknown", () => {
    const short = base("2026-01-15", "2026-04-13");
    for (const notice of [{ state: "omitted" }, { state: "unknown" }] as const) {
      const result = ok({ ...short, notice, terminationBase: { state: "unknown" } });
      for (const key of ["notice", "severance"] as const) expect(result.components[key])
        .toMatchObject({ state: "zero", zeroReason: "below-three-months", balance: "0.00" });
    }
  });

  test("P02/P03 omitted, sufficient and insufficient notice", () => {
    expect(ok(input).components.notice).toMatchObject({ days: 28, gross: "35249.69" });
    for (const [exerciseDate, days] of [["2026-04-02", 28], ["2026-04-01", 29], ["2026-04-03", 27], ["2026-04-20", 10]] as const) {
      const result = ok({ ...input, exerciseDate, notice: given(days), terminationBase: { state: "unknown" } });
      expect(result.components.notice).toMatchObject(days >= 28
        ? { zeroReason: "notice-satisfied", days: 0, gross: "0.00" }
        : { reason: "insufficient-notice-unverified", days: null, requiredDays: 28, verifiedDays: days });
    }
  });

  test("P04 impossible or malformed notices", () => {
    for (const days of [0, -1, 2.5]) {
      expect(calculateTermination({ ...input, exerciseDate: "2026-04-20", notice: given(days) }, today))
        .toMatchObject({ status: "invalid" });
    }
    expect(ok({ ...input, exerciseDate: "2026-04-20", notice: given(11) }).components.notice).toMatchObject(issue("notice-dates-conflict"));
    expect(ok({ ...input, exerciseDate: "2026-04-20" }).components.notice).toMatchObject(issue("notice-dates-conflict"));
  });

  test("P05 and M3b.3 insufficient with unverified terms, waiver, and unknown notice", () => {
    expect(ok({ ...input, notice: { state: "unknown" } }).components.notice).toMatchObject({ reason: "notice-unknown" });
    for (const notice of [{ ...given(10), obligationsContinued: "no" }, { ...given(10), specialArrangement: "yes" }] as const) {
      const result = ok({ ...input, exerciseDate: "2026-04-20", notice });
      expect(result.components.notice).toMatchObject({ reason: "notice-terms-unverified" });
      expect(result.components.severance).toMatchObject({ state: "due" });
    }
  });

  test("P06 and L1d notice crossing, including exercise on first day of the new band", () => {
    for (const [exerciseDate, endDate, days] of [["2026-01-25", "2026-02-05", 11], ["2026-02-01", "2026-03-01", 28]] as const) {
      const result = ok({ ...base("2025-02-01", endDate), exerciseDate, notice: given(days) });
      expect(result.components.notice).toMatchObject({ reason: "notice-threshold-crossing" });
      expect(result.components.severance).toMatchObject({ days: 21 });
    }
  });

  test("P07 and M3b.5 exercise comparator hits ambiguity with given or unknown notice", () => {
    const input = { ...base("2025-11-30", "2026-03-20"), exerciseDate: "2026-02-28" };
    for (const notice of [given(20), { state: "unknown" }] as const) {
      const result = ok({ ...input, notice });
      expect(result.components.notice).toMatchObject({ reason: "date-convention-edge" });
      expect(result.components.severance).toMatchObject({ days: 6, gross: "7553.50" });
    }
  });

  test("P08 cash paid on omitted notice is distinct from salary during given notice", () => {
    const input = short();
    claim(input, "notice", "partially-paid", credit(input, "notice", "6000.00"));
    expect(ok(input).components.notice).toMatchObject({ balance: "11624.84" });
    expect(ok({ ...input, exerciseDate: "2026-08-17", notice: given(14) }).components.notice)
      .toMatchObject(issue("payment-against-zero"));
  });

  test("P09 unverified lookback and final paycheck cannot determine indemnities", () => {
    for (const terminationBase of [{ state: "unknown" }, { ...fixed, invariableOrdinaryLookback: "no" }] as const) {
      const result = ok({ ...short(), terminationBase });
      for (const key of ["notice", "severance"] as const) {
        expect(result.components[key]).toMatchObject({ reason: "termination-base-unverified" });
      }
    }
    expect(calculateTermination({ ...short(), finalPartialPaycheck: "9000.00" }, today)).toMatchObject({ status: "invalid" });
  });
});

describe("L03 payment history, integration and aggregate", () => {
  test("H01 independently reconciled partial and full credit mix", () => {
    const input = short();
    claim(input, "notice", "partially-paid", credit(input, "notice", "3000.00", "n1"), credit(input, "notice", "3000.00", "n2"));
    claim(input, "severance", "fully-paid", credit(input, "severance", null, "s1"));
    claim(input, "christmas", "partially-paid", credit(input, "christmas", "5000.00", "r1"));
    claim(input, "vacationProportional", "partially-paid", credit(input, "vacationProportional", "2500.00", "v1"));
    const result = ok(input);
    expect(keys.map((key) => result.components[key])).toMatchObject(["11624.84", "0.00", "15000.00", "0.00", "7571.34"].map(balance => ({ balance })));
    expect(result.components.severance).toMatchObject({ state: "already-paid", paid: null, evidence: "full-coverage-attestation" });
    expect(result.aggregate).toEqual({ kind: "complete", totalPending: "34196.18" });
  });

  test("H02/H03 full versus partial, cent remainder, amount schema and unknown", () => {
    for (const [state, amount, expected] of [
      ["fully-paid", "16365.93", { state: "already-paid", paid: "16365.93" }],
      ["partially-paid", "16365.93", issue("partial-payment-not-below-entitlement")],
      ["fully-paid", "16365.92", issue("full-payment-not-equal-entitlement")],
      ["partially-paid", "16365.92", { balance: "0.01" }],
      ["partially-paid", "16365.94", issue("payment-exceeds-entitlement")],
      ["partially-paid", null, issue("credit-amount-required")],
    ] as const) {
      const input = short();
      claim(input, "severance", state, credit(input, "severance", amount));
      expect(ok(input).components.severance).toMatchObject(expected);
    }
    for (const gross of ["0.00", "-1.00", "1.001"]) {
      const input = short();
      claim(input, "severance", "partially-paid", credit(input, "severance", gross));
      expect(calculateTermination(input, today)).toMatchObject({ status: "invalid" });
    }
    const incomplete = { ...short(), paymentHistory: { ...short().paymentHistory, severance: undefined } };
    expect(calculateTermination(incomplete, today)).toMatchObject({ status: "invalid" });
    expect(ok(short()).components.severance).toMatchObject({ state: "due", gross: "16365.93" });
  });

  test("H04 / M3a shared duplicate, missing, orphan and foreign targets versus local period", () => {
    const input = short();
    claim(input, "notice", "fully-paid", credit(input, "notice", null, "n"));
    claim(input, "severance", "partially-paid", credit(input, "severance", "100.00", "s"));
    expect(ok(input).components.notice).toMatchObject({ state: "already-paid" });
    expect(ok(input).components.severance).toMatchObject({ balance: "16265.93" });
    for (const [change, code] of [
      [(v: TerminationInput) => v.credits.push(v.credits[0]!), "credit-id-duplicate"],
      [(v: TerminationInput) => { v.paymentHistory.notice = { state: "fully-paid", creditIds: ["n", "n"] }; }, "credit-reference-duplicate"],
      [(v: TerminationInput) => { v.paymentHistory.severance = { state: "fully-paid", creditIds: ["n"] }; }, "credit-reference-duplicate"],
      [(v: TerminationInput) => { v.paymentHistory.notice = { state: "fully-paid", creditIds: ["ghost"] }; }, "credit-reference-missing"],
      [(v: TerminationInput) => { v.paymentHistory.notice = { state: "unknown" }; }, "credit-reference-orphan"],
      [(v: TerminationInput) => { v.credits[0]!.target.employmentKey = "different"; }, "credit-target-mismatch"],
      [(v: TerminationInput) => { v.credits[0]!.target.key = "christmas"; }, "credit-target-mismatch"],
    ] as const) {
      const copy = structuredClone<TerminationInput>(input);
      change(copy);
      expect(calculateTermination(copy, today)).toMatchObject({ status: "invalid", issues: expect.arrayContaining([expect.objectContaining({ code })]) });
    }
    input.credits[0]!.target.from = "2026-07-01";
    expect(ok(input).components.notice).toMatchObject(issue("credit-period-mismatch"));
  });

  test("H05/T01 unknown unitemized or net-only payment preserves verified gross", () => {
    const input = short();
    input.paymentHistory.severance = { state: "unknown" };
    const result = ok(input);
    expect(result.components.severance).toMatchObject({ state: "balance-unknown", reason: "history-unknown", gross: "16365.93", balance: null });
    expect(result.aggregate).toMatchObject({ kind: "partial", subtotalPending: "47696.18", unresolvedKeys: ["severance"] });
    input.paymentHistory.vacationProportional = { state: "unknown" };
    expect(ok(input).components.vacationProportional).toMatchObject({ state: "balance-unknown", gross: "10071.34" });
  });

  test("H06 / M2.4 no cash claim can settle a legal or rounded zero", () => {
    for (const ordinary of ["0.00", "0.01"]) {
      const input = { ...short(), christmas: { ...short().christmas, rows: short().christmas.rows.map((row, index) => ({
        ...row, ordinary: index === 0 ? ordinary : "0.00", zeroConfirmed: index !== 0 || ordinary === "0.00",
      })) } };
      const standalone = calculateChristmasSalary({ scenario: {
        year: 2026, employment: { regime: "private-non-sectorized-indefinite", startDate: input.startDate, exitDate: input.endDate },
        actualCutoff: input.endDate, rows: input.christmas.rows, hasUnclassifiedVariablePay: "no", commissionsConfirmedOrdinary: false,
      }, paymentHistory: { state: "fully-paid" } });
      expect(standalone).toMatchObject({ status: "ok", payable: { state: "already-paid" } });
      claim(input, "christmas", "fully-paid", credit(input, "christmas", null));
      expect(ok(input).components.christmas).toMatchObject(issue("payment-against-zero"));
    }
    const input = base("2026-01-01", "2026-06-30");
    claim(input, "severance", "fully-paid", credit(input, "severance", null, "s"));
    claim(input, "christmas", "fully-paid", credit(input, "christmas", null, "c"));
    expect(ok(input).components.severance).toMatchObject({ state: "blocked" });
    expect(ok(input).components.christmas).toMatchObject({ state: "unavailable" });
  });

  test("H07 / M3b.1–2 receipt timing and gross precedence", () => {
    for (const [gross, expected] of [
      ["16365.94", issue("payment-exceeds-entitlement")],
      ["2.00", { state: "balance-unknown", reason: "receipt-outside-scope" }],
    ] as const) {
      const input = short();
      claim(input, "severance", "partially-paid", { ...credit(input, "severance", gross), receivedOn: "2026-08-30" });
      expect(ok(input).components.severance).toMatchObject(expected);
    }
    const zero = base("2026-01-01", "2026-02-01");
    claim(zero, "severance", "partially-paid", { ...credit(zero, "severance", "10.00"), receivedOn: "2026-01-31" });
    expect(ok(zero).components.severance).toMatchObject(issue("payment-against-zero"));
    for (const input of [base("2026-01-01", "2026-06-30"), { ...base(), terminationBase: { state: "unknown" } } as TerminationInput]) {
      claim(input, "severance", "fully-paid", { ...credit(input, "severance", null), receivedOn: "2026-12-08" });
      expect(ok(input).components.severance).toMatchObject(issue("credit-after-assessment"));
    }
    for (const [receivedOn, expected] of [["2025-12-31", { reason: "receipt-outside-scope" }], ["2026-07-31", { balance: "15000.00" }]] as const) {
      const input = short();
      claim(input, "christmas", "partially-paid", { ...credit(input, "christmas", "5000.00"), receivedOn });
      expect(ok(input).components.christmas).toMatchObject(expected);
    }
  });

  test("I01 SHORT contract and aggregate", () => {
    const result = ok(short());
    expect(keys.map((key) => result.components[key])).toMatchObject(["17624.84", "16365.93", "20000.00", "0.00", "10071.34"]
      .map(balance => ({ balance })));
    expect(result.components.christmas).toMatchObject({ paymentDueDate: "2026-12-20", certificateRequired: true, isrExempt: true, tssContributory: false });
    expect(result.components.vacationProportional).toMatchObject({ isrExempt: false, tssContributory: true });
    expect(result.aggregate).toEqual({ kind: "complete", totalPending: "64062.11" });
  });

  test("I02 actual partial, invalid interval, duplicate and missing rows, and forecast", () => {
    const input = { ...base("2026-01-01", "2026-08-14"), christmas: { ...short().christmas } };
    const rows = earnings(input.startDate, input.endDate);
    const last = rows.at(-1)!;
    last.ordinary = "14000.00";
    expect(ok({ ...input, christmas: { ...input.christmas, rows } }).components.christmas).toMatchObject({ gross: "18666.67" });
    for (const bad of [
      [...rows.slice(0, -1), { ...last, to: "2026-08-31" }],
      [...rows.slice(0, -1), { ...last, from: "2026-08-02" }],
      [...rows, rows[6]!], rows.slice(1), rows.slice(0, -1),
      [...rows.slice(0, -1), { ...last, kind: "forecast" as const }],
    ]) expect(ok({ ...input, christmas: { ...input.christmas, rows: bad } }).components.christmas).toMatchObject({ state: "invalid" });
  });

  test("I03 confirmed zero, unconfirmed zero, blank and positive rounding to zero", () => {
    const input = short();
    const rows = input.christmas.rows.map(row => ({ ...row, ordinary: "0.00", zeroConfirmed: true }));
    const line = (rows: typeof input.christmas.rows) => ok({ ...input, christmas: { ...input.christmas, rows } }).components.christmas;
    expect(line(rows)).toMatchObject({ state: "zero", zeroReason: "confirmed-no-ordinary-earnings" });
    expect(line([{ ...rows[0]!, zeroConfirmed: false }, ...rows.slice(1)])).toMatchObject(issue("unconfirmed-zero"));
    expect(line(rows.slice(1))).toMatchObject(issue("earnings-gap"));
    expect(line([{ ...rows[0]!, ordinary: "0.01", zeroConfirmed: false }, ...rows.slice(1)]))
      .toMatchObject({ state: "zero", zeroReason: "rounded-to-cent-zero" });
    expect(ok({ ...base("2026-01-01", "2026-04-01"), terminationBase: { ...fixed, monthly: "0.01" } }).components.severance)
      .toMatchObject({ zeroReason: "rounded-to-cent-zero" });
  });

  test("I04/M2.1 confirmed and unconfirmed commission evidence and unclassified variable pay", () => {
    const input = short();
    const rows = input.christmas.rows.map(row => ({ ...row, ordinaryCommissions: "600.00" }));
    for (const confirmed of [true, false]) {
      const result = ok({ ...input, christmas: { ...input.christmas, rows, commissionsConfirmedOrdinary: confirmed } });
      expect(result.components.severance).toMatchObject(issue("termination-base-contradiction"));
      if (confirmed) expect(result.components.christmas).toMatchObject({ gross: "20400.00", warnings: ["art-219-textual-tension"] });
      else expect(result.components.christmas).toMatchObject({ state: "unavailable", reason: "unclassified-variable-pay" });
    }
    const variable = ok({ ...input, christmas: { ...input.christmas, hasUnclassifiedVariablePay: "yes" } });
    expect(variable.components.notice).toMatchObject(issue("termination-base-contradiction"));
    expect(variable.components.christmas).toMatchObject({ reason: "unclassified-variable-pay" });
    for (const kind of ["actual", "forecast"] as const) {
      const unrelated = [...input.christmas.rows, { ...rows[0]!, kind, from: "2026-09-01", to: "2026-09-30" }];
      expect(ok({ ...input, christmas: { ...input.christmas, rows: unrelated } }).components.severance)
        .toMatchObject({ state: "due", gross: "16365.93" });
    }
  });

  test("I05 remaining acquired days and cash credits are counted once", () => {
    const input = mixed();
    const edited: TerminationInput = { ...input, actualVacationRanges: [{ from: "2026-03-01", to: "2026-03-06" }],
      vacation: { ...input.vacation, accrualHistory: { state: "complete", outstanding: [{
        ...input.vacation.accrualHistory.outstanding[0]!, usage: { state: "partially-used", verifiedRemainingDays: 8 },
      }] } } };
    claim(edited, "vacationAcquired", "partially-paid", credit(edited, "vacationAcquired", "5000.00"));
    const result = ok(edited);
    expect(result.components.vacationAcquired).toMatchObject({ gross: "10071.34", days: 8, balance: "5071.34" });
    expect(result.aggregate).toMatchObject({ subtotalPending: "134561.48" });
    const noPeriod = structuredClone(edited);
    noPeriod.vacation = { ...input.vacation, accrualHistory: { state: "complete", outstanding: [] } };
    expect(ok(noPeriod).components.vacationAcquired).toMatchObject(issue("payment-against-zero"));
  });

  test("I06 L02 fifth year, leap hybrid and multiple distinct payable periods", () => {
    function input(start: string, end: string, ...dates: [string, string][]): TerminationInput {
      return { ...base(start, end), vacation: { ...short().vacation, accrualHistory: {
        state: "complete", outstanding: dates.map(([accrualStart, accrualEnd]) => ({ accrualStart, accrualEnd, usage: { state: "wholly-unused" } })),
      } } };
    }
    const blocked = ok(input("2020-01-01", "2026-01-31", ["2024-01-01", "2024-12-31"]));
    expect(blocked.components.vacationAcquired).toMatchObject({ state: "blocked", boundary: "vacation-service-year-five" });
    expect(blocked.components.vacationProportional).toMatchObject({ reason: "vacation-adapter-blocked" });
    expect(blocked.components.severance).toMatchObject({ state: "due" });
    const hybrid = ok(input("2024-02-29", "2026-03-01", ["2025-02-28", "2026-02-28"]));
    expect(hybrid.components.vacationAcquired).toMatchObject(issue("accrual-period-mismatch"));
    const multiple = ok(input("2023-01-01", "2026-01-30", ["2023-01-01", "2023-12-31"], ["2024-01-01", "2024-12-31"]));
    expect(multiple.components.vacationAcquired).toMatchObject({ reason: "multiple-pending-periods" });
  });

  test("I07/T02 mixed subtotal, all unknown, partial zero and already-paid regalía", () => {
    const input = mixed();
    expect(ok(input).aggregate).toMatchObject({ kind: "partial", subtotalPending: "147114.98" });
    claim(input, "christmas", "fully-paid", credit(input, "christmas", "25000.00"));
    expect(ok(input).aggregate).toMatchObject({ kind: "partial", subtotalPending: "122114.98" });
    expect(ok(base("2026-01-01", "2026-02-01")).aggregate).toMatchObject({ kind: "partial", subtotalPending: "0.00" });
    const unknown = ok({ ...base("2024-02-01"), terminationBase: { state: "unknown" }, notice: { state: "unknown" } });
    expect(unknown.aggregate).toEqual({ kind: "unavailable", unresolvedKeys: [...keys] });
  });

  test("I08 exact year, I09 adapter rejects extra scope, I10 actual annual enters exactly once", () => {
    const exact = ok({ ...base("2025-02-01", "2026-01-31"), vacation: short().vacation });
    expect(exact.components.vacationAcquired).toMatchObject({ state: "zero" });
    expect(exact.components.vacationProportional).toMatchObject({ reason: "post-first-year-proportion" });
    expect(exact.components.severance).toMatchObject({ state: "blocked" });
    for (const extra of [{ annual: "30000.00" }, { actualCutoff: "2026-04-30" }, { employment: {} }]) {
      const input = short();
      expect(calculateTermination({ ...input, christmas: { ...input.christmas, ...extra } }, today))
        .toMatchObject({ status: "invalid" });
    }
    const year = base("2025-11-01", "2026-12-31");
    const result = ok({ ...year, asOf: year.endDate, christmas: { ...short().christmas, rows: earnings(year.startDate, year.endDate) } }, year.endDate);
    expect(result.components.christmas).toMatchObject({ gross: "30000.00", balance: "30000.00" });
    expect(result.aggregate).toMatchObject({ kind: "partial", subtotalPending: "91686.95" });
  });

  test("T03 all paid yields a complete zero, distinct from legal zero", () => {
    const input = short();
    for (const [key, id] of [["notice", "n"], ["severance", "s"], ["christmas", "c"], ["vacationProportional", "v"]] as const) {
      claim(input, key, "fully-paid", credit(input, key, null, id));
    }
    const result = ok(input);
    expect(result.aggregate).toEqual({ kind: "complete", totalPending: "0.00" });
    expect(result.components.vacationAcquired).toMatchObject({ state: "zero", zeroReason: "no-outstanding-acquired-period" });
    expect(result.components.severance).toMatchObject({ state: "already-paid" });
  });

  test("T04/T05 round each displayed line and reject excluded wage fields", () => {
    expect(ok(base("2026-01-15", "2026-04-14")).aggregate).toMatchObject({ subtotalPending: "16365.92" });
    expect(ok({ ...base("2003-05-01", "2026-01-31"), terminationBase: { ...fixed, monthly: "100000000.00" } }).components.severance)
      .toMatchObject({ gross: "2177926982.79" });
    expect(calculateTermination({ ...short(), salaryDuringNotice: "50.00" }, today)).toMatchObject({ status: "invalid" });
  });
});

describe("L03 remuneration and schema audit", () => {
  test("M2.2 habitual remuneration conflict is scoped to the exit; differing historical conditions can coexist", () => {
    const input = short();
    const variable = ok({ ...input, vacation: { ...input.vacation, habitualMonthlyRemuneration: { ...habitual, hasVariablePay: "yes" } } });
    expect(variable.components.notice).toMatchObject(issue("termination-base-contradiction"));
    expect(variable.components.vacationAcquired).toMatchObject({ reason: "variable-pay" });
    const fixedExit = ok({ ...input, terminationBase: { ...fixed, invariableOrdinaryLookback: "no" } });
    expect(fixedExit.components.severance).toMatchObject({ reason: "termination-base-unverified" });
    expect(fixedExit.components.vacationProportional).toMatchObject({ gross: "10071.34" });
  });

  test("M2.3 only ordinary amounts above the applicable fixed monthly rate conflict", () => {
    const input = short();
    for (const [ordinary, expected] of [["30000.01", issue("termination-base-contradiction")], ["29999.99", { state: "due" }]] as const) {
      const rows = [{ ...input.christmas.rows[0]!, ordinary }, ...input.christmas.rows.slice(1)];
      expect(ok({ ...input, christmas: { ...input.christmas, rows } }).components.severance).toMatchObject(expected);
    }
  });

  test("M2.3 independent actual evidence remains usable with gaps, and disjoint rows share a monthly cap", () => {
    const input = short();
    const january = input.christmas.rows[0]!;
    const calculate = (rows: typeof input.christmas.rows) =>
      ok({ ...input, christmas: { ...input.christmas, rows } }).components.severance;
    expect(calculate([{ ...january, ordinary: "30000.01" }])).toMatchObject(issue("termination-base-contradiction"));
    expect(calculate([
      { ...january, to: "2026-01-15", ordinary: "18000.00" },
      { ...january, from: "2026-01-16", ordinary: "13000.01" },
    ])).toMatchObject(issue("termination-base-contradiction"));
    expect(calculate([
      { ...january, to: "2026-01-15", ordinary: "18000.00" },
      { ...january, from: "2026-01-15", ordinary: "13000.01" },
    ])).toMatchObject({ state: "due", gross: "16365.93" });
  });

  test("M2 evidence remains usable without inventing missing ordinary or habitual pay", () => {
    const input = short();
    const incompleteEarnings = ok({ ...input, christmas: { ...input.christmas, rows: [],
      incompleteCommissionEvidence: [{ from: "2026-01-01", to: "2026-01-31" }] } });
    expect(incompleteEarnings.components.notice).toMatchObject(issue("termination-base-contradiction"));
    expect(incompleteEarnings.components.christmas).toMatchObject(issue("earnings-gap"));
    const unknownHabitual = ok({ ...input, vacation: { ...input.vacation,
      habitualMonthlyRemuneration: { kind: "unknown-monthly", hasVariablePay: "yes" } } });
    expect(unknownHabitual.components.notice).toMatchObject(issue("termination-base-contradiction"));
    expect(unknownHabitual.components.vacationAcquired).toMatchObject({ reason: "vacation-remuneration-unknown" });
  });

  test("M2.5 nonpositive fixed salary fails at schema stage", () => {
    for (const monthly of ["0.00", "-1.00"]) {
      expect(calculateTermination({ ...short(), terminationBase: { ...fixed, monthly } }, today))
        .toMatchObject({ status: "invalid", issues: [expect.objectContaining({ path: "terminationBase.monthly" })] });
    }
  });

  test("M3a rejects empty paid arrays even when blocked/unavailable and keeps an unknown acquired period unavailable", () => {
    const blocked = base("2026-01-01", "2026-06-30");
    for (const key of ["severance", "christmas"] as const) {
      expect(calculateTermination({ ...blocked, paymentHistory: { ...blocked.paymentHistory,
        [key]: { state: "fully-paid", creditIds: [] } } }, today)).toMatchObject({ status: "invalid" });
    }
    const input: TerminationInput = { ...mixed(), vacation: { ...mixed().vacation, accrualHistory: { state: "unknown", outstanding: [] } } };
    claim(input, "vacationAcquired", "fully-paid", { ...credit(input, "vacationAcquired", null),
      target: { employmentKey: "example", key: "vacationAcquired", from: "2025-02-01", to: "2026-01-31" } });
    expect(ok(input).components.vacationAcquired).toMatchObject({ reason: "vacation-history-incomplete" });
  });

  test("M3b.4 monetary contradictions win over D-02 and an ambiguous positive boundary", () => {
    for (const input of [base("2026-01-01", "2026-06-30"), base("2024-02-29", "2026-02-28")]) {
      const result = ok({ ...input, christmas: { ...short().christmas, rows: [], hasUnclassifiedVariablePay: "yes" } });
      expect(result.components.severance).toMatchObject(issue("termination-base-contradiction"));
    }
  });

  test("M3c requires a matching annual-settlement applicability answer", () => {
    for (const input of [
      { ...base("2005-01-01"), priorAnnualSettlements: "not-applicable" },
      ...(["yes", "no", "unknown"] as const).map(priorAnnualSettlements => ({ ...base("2005-01-02"), priorAnnualSettlements })),
    ]) {
      expect(calculateTermination(input, today)).toMatchObject({ status: "invalid", issues: [expect.objectContaining({ code: "annual-settlement-applicability" })] });
    }
  });

  test("L1c missing vacation pay and the L02 pair's date ambiguity are both representable", () => {
    const input = short();
    const unresolved = ok({ ...input, vacation: { ...input.vacation, habitualMonthlyRemuneration: "unknown" } });
    const edge = ok({ ...base("2025-07-31", "2026-02-28"), vacation: input.vacation });
    for (const key of ["vacationAcquired", "vacationProportional"] as const) {
      expect(unresolved.components[key]).toMatchObject({ reason: "vacation-remuneration-unknown" });
      expect(edge.components[key]).toMatchObject({ reason: "date-convention-edge" });
    }
  });
});

describe("L03 R1 audit regressions", () => {
  test.each(["50000.00", "20000.00"])("L03-IMPL-M1 catches a conflicting exit salary %s", monthly => {
    const input = short();
    const vacation = { ...input.vacation, habitualMonthlyRemuneration: { ...habitual, monthly } };
    const { components, aggregate } = ok({ ...input, vacation });
    expect(components.notice).toMatchObject(issue("termination-base-contradiction"));
    expect(components.severance).toMatchObject(issue("termination-base-contradiction"));
    expect(components.christmas).toMatchObject({ state: "due", gross: "20000.00" });
    expect(components.vacationProportional.state).toBe("due");
    expect(aggregate).toMatchObject({ kind: "partial", unresolvedKeys: ["notice", "severance"] });
  });

  test("L03-IMPL-M1 preserves zero notice and keeps equal, unknown and non-fixed declarations distinct", () => {
    const input = short();
    expect(ok(input).aggregate).toMatchObject({ kind: "complete", totalPending: "64062.11" });
    expect(ok({ ...input, vacation: { ...input.vacation, habitualMonthlyRemuneration: "unknown" } }).components.severance)
      .toMatchObject({ state: "due", balance: "16365.93" });
    const vacation = { ...input.vacation, habitualMonthlyRemuneration: { ...habitual, monthly: "50000.00" } };
    const nonFixed = ok({ ...input, vacation, terminationBase: { ...fixed, invariableOrdinaryLookback: "no" } });
    expect(nonFixed.components.severance).toMatchObject({ state: "unavailable", reason: "termination-base-unverified" });
    expect(nonFixed.components.vacationProportional).toMatchObject({ state: "due", gross: "16785.56" });
    const granted = ok({ ...input, vacation, exerciseDate: "2026-08-17", notice: given(14) });
    expect(granted.components.notice).toMatchObject({ state: "zero", zeroReason: "notice-satisfied" });
    expect(granted.components.severance).toMatchObject(issue("termination-base-contradiction"));
    const early = ok({
      ...base("2026-06-01", "2026-06-30"),
      vacation,
    });
    expect(early.components.notice).toMatchObject({ state: "zero", zeroReason: "below-three-months" });
    expect(early.components.severance).toMatchObject({ state: "zero", zeroReason: "below-three-months" });
  });

  test("L03-IMPL-M2 unknown earnings with variable pay contradict the base without requiring rows", () => {
    const unknownEarnings = { state: "unknown", hasUnclassifiedVariablePay: "yes" } as const;
    const result = ok({ ...short(), christmas: unknownEarnings });
    expect(result.components.christmas).toMatchObject({ state: "unavailable", reason: "unclassified-variable-pay" });
    expect(result.components.notice).toMatchObject(issue("termination-base-contradiction"));
    expect(result.components.severance).toMatchObject(issue("termination-base-contradiction"));
    const knownNoVariable = { state: "unknown", hasUnclassifiedVariablePay: "no" } as const;
    const withoutVariable = ok({ ...short(), christmas: knownNoVariable });
    expect(withoutVariable.components.christmas).toMatchObject({ state: "unavailable", reason: "christmas-earnings-unknown" });
    expect(withoutVariable.components.notice.state).toBe("due");
  });

  test.each([
    { ordinary: "35000.00", ordinaryCommissions: "0.00" },
    { ordinary: "0.00", ordinaryCommissions: "500.00" },
    { ordinary: "35000.00", ordinaryCommissions: "500.00" },
  ])("L03-IMPL-L1(a) a zero-confirmation mismatch is not trusted as pay evidence (%o)", amounts => {
    const input = short();
    Object.assign(input.christmas.rows[0]!, amounts, { zeroConfirmed: true });
    const { components } = ok(input);
    expect(components.christmas).toMatchObject(issue("zero-confirmation-mismatch"));
    expect(components.notice.state).toBe("due");
    expect(components.severance.state).toBe("due");
  });

  test("L03-IMPL-L1(b) incomplete commissions affect only applicable intervals", () => {
    const input = short();
    const outside = [
      { from: "2025-01-01", to: "2025-01-31" }, { from: "2026-09-01", to: "2026-09-30" },
      { from: "2026-03-31", to: "2026-04-01" }, { from: "2026-03-31", to: "2026-03-01" },
    ];
    const withEvidence = (incompleteCommissionEvidence: typeof outside) =>
      ok({ ...input, christmas: { ...input.christmas, incompleteCommissionEvidence } });
    expect(withEvidence(outside).aggregate).toMatchObject({ kind: "complete", totalPending: "64062.11" });
    const applicable = withEvidence([...outside, { from: "2026-08-01", to: "2026-08-31" }]);
    expect(applicable.components.christmas).toMatchObject(issue("earnings-gap"));
    expect(applicable.components.severance).toMatchObject(issue("termination-base-contradiction"));
  });
});
