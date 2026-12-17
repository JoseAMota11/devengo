import { describe, expect, test } from "vitest";
import {
  attachPayments, dateHandlers, deriveTerminationInput, initialTerminationDraft, newCredit, newPeriod,
  terminationEarningsTemplate, terminationIssueFields, type CreditDraft, type FormErrors, type PaymentDrafts, type TerminationDraft,
} from "@/components/labor/termination-form";
import { rowKey } from "@/components/labor/christmas-form";

const date = (raw: string) => ({ raw, incomplete: false });
const dates = {
  startDate: date("2026-08-01"), exerciseDate: date("2026-08-31"),
  endDate: date("2026-08-31"), asOf: date("2026-11-01"),
};
const draft = (patch: Partial<TerminationDraft> = {}): TerminationDraft => ({ ...initialTerminationDraft, dates, ...patch });

function adapt(data: TerminationDraft) {
  const errors: FormErrors = {};
  const input = deriveTerminationInput(data, errors);
  return { input, errors };
}

function submitPayments(payments: PaymentDrafts) {
  const { input } = adapt(draft());
  if (!input) throw new Error("Expected valid employment fields");
  const errors: FormErrors = {};
  return { input: attachPayments(input, payments, errors), errors };
}

const receipt = (id: string, gross: string, verified = true): CreditDraft =>
  ({ ...newCredit(id), receivedOn: date("2026-08-31"), gross, verified });

describe("L03 R1 form adapter, independent of calculateTermination", () => {
  test("M2 unknown → provided → unknown keeps the variable-pay answer independent", () => {
    const data = draft({ variable: "yes", commissions: "yes", commissionsConfirmed: true });
    const [row] = terminationEarningsTemplate(dates);
    const rows = { [rowKey(row!)]: { ordinary: "29,500", commissions: "500", zeroConfirmed: false } };
    const unknown = { state: "unknown", hasUnclassifiedVariablePay: "yes" };
    expect(adapt({ ...data, rows })).toMatchObject({ input: { christmas: unknown }, errors: {} });
    expect(adapt({ ...data, rows }).input?.christmas).not.toHaveProperty("rows");
    expect(adapt({ ...data, rows, earnings: "provided" }).input?.christmas).toMatchObject({
      state: "provided", hasUnclassifiedVariablePay: "yes", commissionsConfirmedOrdinary: true,
      rows: [{ from: "2026-08-01", to: "2026-08-31", ordinary: "29500.00", ordinaryCommissions: "500.00" }],
    });
    expect(adapt({ ...data, rows, variable: "no" }).input?.christmas)
      .toEqual({ state: "unknown", hasUnclassifiedVariablePay: "no" });
  });

  test("M1 normalizes equivalent salary formats and retains intentionally unknown salary", () => {
    const verified = adapt(draft({ fixed: "yes", monthly: "RD$ 30,000.0", habitual: "030000", vacationVariable: "no" }));
    expect(verified.errors).toEqual({});
    expect(verified.input?.terminationBase).toMatchObject({ monthly: "30000.00" });
    expect(verified.input?.vacation).toMatchObject({ habitualMonthlyRemuneration: { monthly: "30000.00" } });
    expect(adapt(draft({ fixed: "no", monthly: "-12", habitual: " " }))).toMatchObject({
      errors: {},
      input: { terminationBase: { state: "unknown" }, vacation: { habitualMonthlyRemuneration: { kind: "unknown-monthly" } } },
    });
  });

  test.each(["-100", "0", "no aplica", "RD$"])("M3 invalid habitual %j stops submission", (habitual) => {
    const result = adapt(draft({ fixed: "yes", monthly: "30000", habitual }));
    expect(result.input).toBeNull();
    expect(result.errors["vacation.habitualMonthlyRemuneration.monthly"]).toEqual(expect.any(String));
  });

  test("M3 required and intentionally unknown entries are distinct", () => {
    expect(adapt(draft({ fixed: "yes", monthly: "" }))).toEqual({
      input: null, errors: { "terminationBase.monthly": expect.any(String) },
    });
    expect(adapt(draft({ dates: { ...dates, endDate: { raw: "", incomplete: true } } })).input).toBeNull();
    expect(adapt(draft({ earnings: "provided" })).errors).toHaveProperty(["christmas.rows.0.ordinary"]);
    expect(adapt(draft({ notice: "given", noticeDays: "1e1" })).errors).toHaveProperty(["notice.verifiedDays"]);
  });

  test.each([
    { gross: "-500", verified: true, field: "gross" },
    { gross: "0", verified: true, field: "gross" },
    { gross: "", verified: true, field: "gross" },
    { gross: "1.2.3", verified: true, field: "gross" },
    { gross: "500", verified: false, field: "verified" },
  ])("M3 valid → invalid partial payment → valid ($gross, verified $verified)", ({ gross, verified, field }) => {
    const payments = (line: CreditDraft): PaymentDrafts => ({
      notice: { state: "partially-paid", credits: [line] }, severance: { state: "none-paid", credits: [] },
    });
    const valid = receipt("line-b", "RD$ 1,000");
    expect(submitPayments(payments(valid)).input?.credits).toMatchObject([{ id: "line-b", gross: "1000.00" }]);
    expect(submitPayments(payments(receipt("line-b", gross, verified)))).toEqual({
      input: null, errors: { [`payments.notice.line-b.${field}`]: expect.any(String) },
    });
    expect(submitPayments(payments(valid)).input?.paymentHistory.notice).toEqual({
      state: "partially-paid", creditIds: ["line-b"],
    });
  });

  test("M3 only one verified full receipt can omit the amount", () => {
    const attestation = (credits: CreditDraft[]) => submitPayments({ notice: { state: "fully-paid", credits } });
    expect(attestation([receipt("a", " ")]).input?.credits).toMatchObject([{ id: "a", gross: null }]);
    expect(attestation([receipt("a", "", false)]).input).toBeNull();
    expect(attestation([receipt("a", ""), receipt("b", "1")]).input).toBeNull();
    expect(attestation([receipt("a", "0")]).input).toBeNull();
    expect(attestation([]).input).toBeNull();
  });

  test("M4 credit order and row identity survive reordering, removing and hiding rows", () => {
    const notice = receipt("notice-a", "1000");
    const a = receipt("severance-a", "100");
    const b = receipt("severance-b", "200");
    const submission = (severance: CreditDraft[]) => submitPayments({
      severance: { state: "partially-paid", credits: severance },
      christmas: { state: "unknown", credits: [receipt("inactive", "-1", false)] },
      notice: { state: "partially-paid", credits: [notice] },
    });
    expect(submission([a, b]).input?.credits.map(({ id }) => id)).toEqual(["notice-a", "severance-a", "severance-b"]);
    expect(submission([b, a]).input?.credits.map(({ id }) => id)).toEqual(["notice-a", "severance-b", "severance-a"]);
    expect(submission([b]).input?.paymentHistory.severance).toEqual({ state: "partially-paid", creditIds: ["severance-b"] });
    expect(submission([{ ...b, receivedOn: date("") }, a]).errors).toEqual({
      "payments.severance.severance-b.receivedOn": expect.any(String),
    });
  });

  test("M4 period draft and native date events keep the unfinished value distinct", () => {
    let draft = newPeriod("period-a");
    const fields = dateHandlers(draft.from, (update) => { draft = { ...draft, from: update(draft.from) }; });
    expect(fields.value).toBe("");
    fields.onValueChange("2026-05-01");
    fields.onIncompleteChange(true);
    expect(draft).toMatchObject({ id: "period-a", from: { raw: "2026-05-01", incomplete: true } });
    fields.onIncompleteChange(false);
    expect(draft.from).toEqual(date("2026-05-01"));
  });

  test("M4 maps domain credit indexes and component sum errors to submitted receipt IDs", () => {
    const notice = { state: "partially-paid", credits: [receipt("a", "500")] } as const;
    const submit = (credits: CreditDraft[]) => {
      const { input } = submitPayments({ notice: { ...notice, credits: [...notice.credits] }, severance: { state: "partially-paid", credits } });
      if (!input) throw new Error("Expected a credit pool");
      return input;
    };
    const b = receipt("b", "250");
    const c = receipt("c", "700");
    const original = submit([b, c]);
    const reordered = submit([c, b]);
    const late = (index: number) => ({ code: "credit-after-assessment", path: `credits.${index}.receivedOn` });
    expect(terminationIssueFields(late(2), original)).toEqual(["payments.severance.c.receivedOn"]);
    expect(terminationIssueFields(late(1), reordered)).toEqual(["payments.severance.c.receivedOn"]);
    expect(terminationIssueFields(late(1), submit([c]))).toEqual(["payments.severance.c.receivedOn"]);
    expect(terminationIssueFields({ code: "payment-exceeds-entitlement", path: "paymentHistory.severance" }, original))
      .toEqual(["payments.severance.b.gross", "payments.severance.c.gross"]);
    expect(terminationIssueFields({ code: "credit-period-mismatch", path: "credits.0.target" }, original))
      .toEqual(["payments.notice.a.verified"]);
    expect(terminationIssueFields({ code: "credit-reference-duplicate", path: "paymentHistory.severance.creditIds.1" }, original))
      .toEqual(["payments.severance.c.verified"]);
  });

  test("M4 prefixes linked vacation and earnings paths and retains exact subfields", () => {
    const { input } = adapt(draft());
    if (!input) throw new Error("Expected valid employment fields");
    expect(terminationIssueFields({ code: "remaining-days-out-of-range", path: "accrualHistory.outstanding.0.usage" }, input))
      .toEqual(["vacation.accrualHistory.outstanding.0.usage.verifiedRemainingDays"]);
    expect(terminationIssueFields({ code: "accrual-dates-reversed", path: "accrualHistory.outstanding.1" }, input))
      .toEqual(["vacation.accrualHistory.outstanding.1.accrualEnd"]);
    expect(terminationIssueFields({ code: "vacation-ranges-overlap-or-order", path: "actualVacationRanges.1" }, input))
      .toEqual(["actualVacationRanges.1.from"]);
  });

  test("M4 an omitted earnings row does not shift later domain errors onto the wrong control", () => {
    const earlierDates = { ...dates, startDate: date("2026-07-01") };
    const [, august] = terminationEarningsTemplate(earlierDates);
    const { input } = adapt(draft({
      dates: earlierDates, earnings: "provided", variable: "no", commissions: "no",
      rows: { [rowKey(august!)]: { ordinary: "0", commissions: "", zeroConfirmed: false } },
    }));
    if (!input) throw new Error("Expected an incomplete earnings schedule");
    expect(terminationIssueFields({ code: "unconfirmed-zero", path: "rows.0" }, input))
      .toEqual(["christmas.rows.1.zeroConfirmed"]);
  });

  test("L1 retains a dated positive commission when the same row still needs ordinary earnings", () => {
    const [row] = terminationEarningsTemplate(dates);
    const result = adapt(draft({
      earnings: "provided", variable: "no", commissions: "yes",
      rows: { [rowKey(row!)]: { ordinary: "", commissions: "500", zeroConfirmed: false } },
    }));
    expect(result.errors["christmas.rows.0.ordinary"]).toEqual(expect.any(String));
    expect(result.input?.christmas).toMatchObject({
      state: "provided", rows: [], incompleteCommissionEvidence: [{ from: "2026-08-01", to: "2026-08-31" }],
    });
  });
});
