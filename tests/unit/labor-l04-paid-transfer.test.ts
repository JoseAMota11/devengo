import { expect, it } from "vitest";
import { emptyAdditionalDraft } from "@/components/calculators/AdditionalPayrollFields";
import {
  applyPaidOvertimeTransfer, emptyPaidOvertimeDraft, preparePaidOvertimeTransfer, readPaidOvertimeReceipt,
} from "@/components/calculators/paid-overtime-form";

const source = { ...emptyPaidOvertimeDraft, evidence: "paid" as const, amount: "1,274.65", date: "2026-02-27",
  sameEmployer: "yes" as const, completeMonth: "yes" as const, coveredOvertime: "yes" as const, separateFromSalary: "yes" as const };
const target = {
  mode: "gross" as const, date: "2026-02-01", useSectorMinimum: false, minimum: "", gross: "50000",
  additional: { ...emptyAdditionalDraft }, revision: 1,
};
const today = "2026-12-07";

it("I01/I02/I03: receipt rather than estimate updates exactly one N04 line", () => {
  const preview = preparePaidOvertimeTransfer(source, target, today);
  expect(preview).toMatchObject({ status: "ready", amount: "1274.65", current: null });
  const committed = applyPaidOvertimeTransfer(preview, source, target, today);
  expect(committed).toMatchObject({ status: "applied", additional: { ...emptyAdditionalDraft, "paid-overtime": "1274.65" },
    payroll: { grossMonthly: "51274.65", netMonthly: "46274.45" } });
  expect(target.additional["paid-overtime"]).toBe("");
  expect(readPaidOvertimeReceipt({ ...emptyPaidOvertimeDraft }, today)).toMatchObject({ status: "unknown" });
});

it("I04/I05/M3: replacement preserves every other draft value and duplicate is idempotent", () => {
  const additional = { ...emptyAdditionalDraft, "paid-overtime": "10000", commission: "1500",
    "performance-incentive": "500", "union-dues": "0.10", authorizedInWriting: true, reportedAsOtherRemuneration: true };
  const draft = { ...target, additional, useSectorMinimum: true, minimum: "20000" };
  const preview = preparePaidOvertimeTransfer(source, draft, today);
  expect(preview).toMatchObject({ status: "replace-required", current: "10000.00" });
  const applied = applyPaidOvertimeTransfer(preview, source, draft, today);
  expect(applied).toMatchObject({ status: "applied", additional: { ...additional, "paid-overtime": "1274.65" } });
  expect(preparePaidOvertimeTransfer(source, { ...draft, additional: { ...additional, "paid-overtime": "01274.65" } }, today))
    .toMatchObject({ status: "already-applied" });
});

it.each([
  { "paid-overtime": "10000", "union-dues": "50000", authorizedInWriting: true },
  { commission: "bad" },
  { "performance-incentive": "500", reportedAsOtherRemuneration: false },
  { "union-dues": "10", authorizedInWriting: false },
])("M3/I06: invalid prospective or unrelated fields reject the entire transfer %#", (items) => {
  const additional = { ...emptyAdditionalDraft, ...items };
  const draft = { ...target, additional };
  const before = structuredClone(draft);
  const preview = preparePaidOvertimeTransfer(source, draft, today);
  expect(preview.status).toBe("invalid");
  expect(applyPaidOvertimeTransfer(preview, source, draft, today).status).toBe("invalid");
  expect(draft).toEqual(before);
});

it("I07–I11: rejects date/identity/coverage conflicts without changing the wage", () => {
  expect(preparePaidOvertimeTransfer(source, { ...target, date: "2026-03-01" }, today)).toMatchObject({ reason: "target-month-or-employment" });
  expect(preparePaidOvertimeTransfer({ ...source, sameEmployer: "no" }, target, today)).toMatchObject({ reason: "target-month-or-employment" });
  expect(readPaidOvertimeReceipt({ ...source, date: "2027-01-05" }, "2027-02-01")).toMatchObject({ reason: "payment-coverage" });
  expect(readPaidOvertimeReceipt({ ...source, date: "2026-12-08" }, today)).toMatchObject({ reason: "payment-conflict" });
  expect(readPaidOvertimeReceipt({ ...source, separateFromSalary: "no" }, today)).toMatchObject({ reason: "payment-scope" });
  expect(readPaidOvertimeReceipt({ ...source, amount: "0" }, today)).toMatchObject({ reason: "payment-conflict" });
  expect(readPaidOvertimeReceipt({ ...source, evidence: "none", amount: "" }, today)).toMatchObject({ status: "confirmed-zero" });
  expect(preparePaidOvertimeTransfer(source, { ...target, mode: "net" }, today)).toMatchObject({ reason: "destination" });
});

it("I12/I13/A07: bound revision protects against edit-revert, stale source and stale target", () => {
  const preview = preparePaidOvertimeTransfer(source, target, today);
  expect(applyPaidOvertimeTransfer(preview, source, { ...target, revision: 3 }, today)).toMatchObject({ reason: "stale-confirmation" });
  expect(applyPaidOvertimeTransfer(preview, { ...source, amount: "1200" }, target, today)).toMatchObject({ reason: "stale-confirmation" });
  expect(applyPaidOvertimeTransfer(preview, source, { ...target, gross: "70000" }, today)).toMatchObject({ reason: "stale-confirmation" });
  expect(readPaidOvertimeReceipt({ ...source, amount: "abc" }, today)).toMatchObject({ status: "invalid", path: "amount" });
});

it("A04/A06: bad date, missing affirmations, bad minimum and gross overflow leave destination untouched", () => {
  expect(readPaidOvertimeReceipt({ ...source, date: "2026-02-30" }, today)).toMatchObject({ status: "invalid", path: "date" });
  expect(readPaidOvertimeReceipt({ ...source, date: "" }, today)).toMatchObject({ status: "unknown", path: "date" });
  expect(readPaidOvertimeReceipt({ ...source, sameEmployer: "unknown" }, today)).toMatchObject({ status: "unknown", path: "sameEmployer" });
  expect(preparePaidOvertimeTransfer(source, { ...target, date: "" }, today).status).toBe("invalid");
  expect(preparePaidOvertimeTransfer(source, { ...target, gross: "0" }, today).status).toBe("invalid");
  expect(preparePaidOvertimeTransfer(source, { ...target, useSectorMinimum: true, minimum: "abc" }, today).status).toBe("invalid");
  expect(preparePaidOvertimeTransfer(source, { ...target, useSectorMinimum: true, minimum: "90000" }, today).status).toBe("invalid");
  expect(preparePaidOvertimeTransfer(source, { ...target, gross: "99999999.99" }, today).status).toBe("invalid");
});

it("L04-IMPL-L2: an existing gross overflow blocks receipt replacement without mutation", () => {
  const draft = { ...target, gross: "99999999.99", additional: { ...emptyAdditionalDraft, "paid-overtime": "1.00" } };
  const snapshot = structuredClone(draft);
  expect(preparePaidOvertimeTransfer(source, draft, today)).toMatchObject({
    status: "invalid", reason: "target-draft", message: "El bruto total supera el máximo de RD$100,000,000.00.",
  });
  expect(draft).toEqual(snapshot);
});

it("L04-IMPL-L2: applying an unchanged preview rechecks that payment has actually occurred", () => {
  const receiptDate = "2026-02-27";
  const preview = preparePaidOvertimeTransfer(source, target, receiptDate);
  expect(preview.status).toBe("ready");
  expect(applyPaidOvertimeTransfer(preview, source, target, "2026-02-26")).toMatchObject({
    status: "invalid", reason: "payment-conflict", path: "date",
  });
  expect(target.additional["paid-overtime"]).toBe("");
});
