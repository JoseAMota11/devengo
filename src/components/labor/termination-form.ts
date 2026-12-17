import { canonicalSalaryAmount } from "@/components/calculators/salary-form";
import { earningsRowTemplate } from "@/domain/labor/christmas";
import type { LaborIssue, Tri } from "@/domain/labor/contracts";
import type { TerminationInput } from "@/domain/labor/termination";
import { terminationComponentKeys, type ComponentKey, type Credit, type PaymentHistory } from "@/domain/labor/termination-input";
import { paymentPeriod } from "@/domain/labor/termination-payments";
import { laborParameters } from "@/domain/regulations/labor-rules";
import { blankDate, emptyRow, readDate, rowKey, type DateDraft, type RowDraft } from "./christmas-form";

export const dateKeys = ["startDate", "exerciseDate", "endDate", "asOf"] as const;
export type DateKey = (typeof dateKeys)[number];
export type PeriodDraft = { id: string; from: DateDraft; to: DateDraft };
export type AccrualDraft = PeriodDraft & { usage: "unknown" | "wholly-unused" | "partially-used"; remaining: string };
export type CreditDraft = { id: string; receivedOn: DateDraft; gross: string; verified: boolean };
export type PaymentDraft = { state: PaymentHistory["state"]; credits: CreditDraft[] };
export type PaymentDrafts = Partial<Record<ComponentKey, PaymentDraft>>;
export type FormErrors = Record<string, string>;

type EligibilityFields = Pick<TerminationInput, "regime" | "contractType" | "cause" | "continuousSingleEmployer" |
  "completionConfirmed" | "writtenCommunication" | "authorityReportedWithin48h" | "protections" |
  "otherProhibitionOrDispute" | "nonstandardTermsOrAdvances">;

export type TerminationDraft = EligibilityFields & {
  dates: Record<DateKey, DateDraft>;
  historical: Tri;
  notice: TerminationInput["notice"]["state"];
  noticeDays: string;
  obligations: Tri;
  arrangement: Tri;
  fixed: Tri;
  monthly: string;
  rangesState: "known" | "unknown";
  ranges: PeriodDraft[];
  earnings: "provided" | "unknown";
  variable: Tri;
  commissions: Tri;
  commissionsConfirmed: boolean;
  rows: Record<string, RowDraft>;
  accrualHistory: "unknown" | "complete";
  habitual: string;
  vacationVariable: Tri;
  accruals: AccrualDraft[];
};

export const initialTerminationDraft: TerminationDraft = {
  dates: { startDate: blankDate, exerciseDate: blankDate, endDate: blankDate, asOf: blankDate },
  regime: "unknown", contractType: "unknown", cause: "unknown",
  continuousSingleEmployer: "unknown", completionConfirmed: "unknown", writtenCommunication: "unknown", authorityReportedWithin48h: "unknown",
  protections: { art26: "unknown", workerSuspension: "unknown", vacation: "unknown", art232: "unknown", art392: "unknown" },
  otherProhibitionOrDispute: "unknown", nonstandardTermsOrAdvances: "unknown", historical: "unknown",
  notice: "unknown", noticeDays: "", obligations: "unknown", arrangement: "unknown", fixed: "unknown", monthly: "",
  rangesState: "unknown", ranges: [], earnings: "unknown", variable: "unknown", commissions: "unknown", commissionsConfirmed: false,
  rows: {}, accrualHistory: "unknown", habitual: "", vacationVariable: "unknown", accruals: [],
};

export function dateHandlers(draft: DateDraft, update: (change: (draft: DateDraft) => DateDraft) => void) {
  return {
    value: draft.raw,
    onValueChange: (raw: string) => update(current => current.raw === raw ? current : { ...current, raw }),
    onIncompleteChange: (incomplete: boolean) => update(current => current.incomplete === incomplete ? current : { ...current, incomplete }),
  };
}

export function newPeriod(id: string): PeriodDraft {
  return { id, from: blankDate, to: blankDate };
}

export function newCredit(id: string): CreditDraft {
  return { id, receivedOn: blankDate, gross: "", verified: false };
}

function actualEarningsTemplate(startDate: string, exitDate: string) {
  return earningsRowTemplate({ startDate, exitDate, actualCutoff: exitDate, includeForecast: false }) ?? [];
}

export function terminationEarningsTemplate(dates: TerminationDraft["dates"]) {
  const { value: startDate } = readDate(dates.startDate);
  const { value: exitDate } = readDate(dates.endDate);
  return startDate && exitDate ? actualEarningsTemplate(startDate, exitDate) : [];
}

function formDate(draft: DateDraft, path: string, errors: FormErrors) {
  const date = readDate(draft);
  if (date.value === null) errors[path] = date.error ?? "Selecciona una fecha.";
  return date.value ?? "";
}

function formMoney(raw: string, path: string, errors: FormErrors, positive = false) {
  const { value, error } = canonicalSalaryAmount(raw);
  if (value === null || (positive && value === "0.00")) {
    errors[path] = error ?? (positive ? "Ingresa un importe mayor que cero." : "Ingresa un monto o confirma el cero.");
    return null;
  }
  return value;
}

function formDays(raw: string, path: string, errors: FormErrors) {
  const days = Number(raw);
  if (!/^\d+$/.test(raw.trim()) || !Number.isSafeInteger(days) || days <= 0) {
    errors[path] = "Ingresa una cantidad entera de días mayor que cero.";
  }
  return days;
}

export function emptyPaymentHistory(): TerminationInput["paymentHistory"] {
  return {
    notice: { state: "unknown" }, severance: { state: "unknown" }, christmas: { state: "unknown" },
    vacationAcquired: { state: "unknown" }, vacationProportional: { state: "unknown" },
  };
}

function earningsInput(draft: TerminationDraft, errors: FormErrors): TerminationInput["christmas"] {
  if (draft.earnings === "unknown") return { state: "unknown", hasUnclassifiedVariablePay: draft.variable };
  const incompleteCommissionEvidence: { from: string; to: string }[] = [];
  const rows = terminationEarningsTemplate(draft.dates).flatMap((row, index) => {
    const inputs = draft.rows[rowKey(row)] ?? emptyRow;
    const ordinary = formMoney(inputs.ordinary, `christmas.rows.${index}.ordinary`, errors);
    const ordinaryCommissions = draft.commissions === "yes"
      ? formMoney(inputs.commissions, `christmas.rows.${index}.ordinaryCommissions`, errors) : "0.00";
    if (ordinary === null && ordinaryCommissions !== null && ordinaryCommissions !== "0.00") {
      incompleteCommissionEvidence.push({ from: row.from, to: row.to });
    }
    return ordinary === null || ordinaryCommissions === null ? [] :
      [{ ...row, ordinary, ordinaryCommissions, zeroConfirmed: inputs.zeroConfirmed }];
  });
  return {
    state: "provided", rows, incompleteCommissionEvidence,
    hasUnclassifiedVariablePay: draft.variable === "no" && draft.commissions === "unknown" ? "unknown" : draft.variable,
    commissionsConfirmedOrdinary: draft.commissionsConfirmed,
  };
}

export function deriveTerminationInput(draft: TerminationDraft, errors: FormErrors): TerminationInput | null {
  const { dates, regime, contractType, cause, continuousSingleEmployer, completionConfirmed, writtenCommunication,
    authorityReportedWithin48h, protections, otherProhibitionOrDispute, nonstandardTermsOrAdvances } = draft;
  const startDate = formDate(dates.startDate, "startDate", errors);
  const exerciseDate = formDate(dates.exerciseDate, "exerciseDate", errors);
  const endDate = formDate(dates.endDate, "endDate", errors);
  const asOf = formDate(dates.asOf, "asOf", errors);
  const monthly = draft.fixed === "yes" ? formMoney(draft.monthly, "terminationBase.monthly", errors, true) : null;
  const habitual = draft.habitual.trim() ? formMoney(draft.habitual, "vacation.habitualMonthlyRemuneration.monthly", errors, true) : null;
  const accruals = draft.accrualHistory === "complete" ? draft.accruals.map((period, index) => ({
    accrualStart: formDate(period.from, `vacation.accrualHistory.outstanding.${index}.accrualStart`, errors),
    accrualEnd: formDate(period.to, `vacation.accrualHistory.outstanding.${index}.accrualEnd`, errors),
    usage: period.usage === "partially-used"
      ? { state: "partially-used" as const, verifiedRemainingDays:
        formDays(period.remaining, `vacation.accrualHistory.outstanding.${index}.usage.verifiedRemainingDays`, errors) }
      : { state: period.usage },
  })) : [];
  const notice = draft.notice === "given" ? {
    state: "given" as const, verifiedDays: formDays(draft.noticeDays, "notice.verifiedDays", errors),
    obligationsContinued: draft.obligations, specialArrangement: draft.arrangement,
  } : { state: draft.notice };
  const actualVacationRanges = draft.rangesState === "known" ? draft.ranges.map((period, index) => ({
    from: formDate(period.from, `actualVacationRanges.${index}.from`, errors),
    to: formDate(period.to, `actualVacationRanges.${index}.to`, errors),
  })) : "unknown" as const;
  const invalidCoreFields = Object.keys(errors).length > 0;
  // An incomplete earnings schedule still carries valid dated pay evidence for the indemnity check.
  const christmas = earningsInput(draft, errors);
  if (invalidCoreFields) return null;

  return {
    employmentKey: "case", startDate, exerciseDate, endDate, asOf,
    regime, contractType, cause, continuousSingleEmployer, completionConfirmed, writtenCommunication,
    authorityReportedWithin48h, protections, otherProhibitionOrDispute, nonstandardTermsOrAdvances,
    priorAnnualSettlements: startDate <= laborParameters.historicalSettlementCutoff ? draft.historical : "not-applicable",
    notice,
    terminationBase: monthly !== null
      ? { state: "fixed-monthly", monthly, invariableOrdinaryLookback: "yes" }
      : { state: "unknown" },
    christmas,
    vacation: { state: "provided", accrualHistory: { state: draft.accrualHistory, outstanding: accruals },
      habitualMonthlyRemuneration: habitual !== null ? { kind: "fixed-monthly", monthly: habitual, hasVariablePay: draft.vacationVariable }
        : { kind: "unknown-monthly", hasVariablePay: draft.vacationVariable } },
    actualVacationRanges,
    paymentHistory: emptyPaymentHistory(), credits: [],
  };
}

export function paymentField(key: ComponentKey, id?: string) {
  return id === undefined ? `payments.${key}` : `payments.${key}.${id}`;
}

export function attachPayments(input: TerminationInput, payments: PaymentDrafts, errors: FormErrors): TerminationInput | null {
  const paymentHistory = emptyPaymentHistory();
  const credits: Credit[] = [];
  for (const key of terminationComponentKeys) {
    const draft = payments[key];
    if (!draft) continue;
    if (draft.state === "none-paid" || draft.state === "unknown") {
      paymentHistory[key] = { state: draft.state };
      continue;
    }
    const period = paymentPeriod(key, input);
    if (!period || draft.credits.length === 0) {
      errors[paymentField(key)] = period ? "Añade el comprobante del pago." : "Confirma el período de este derecho.";
      continue;
    }
    const lines = draft.credits.map(line => {
      const path = paymentField(key, line.id);
      const receivedOn = formDate(line.receivedOn, `${path}.receivedOn`, errors);
      const canAttest = draft.state === "fully-paid" && draft.credits.length === 1 && line.gross.trim() === "";
      const gross = canAttest ? null : formMoney(line.gross, `${path}.gross`, errors, true);
      if (!line.verified) errors[`${path}.verified`] = "Confirma la atribución de este pago.";
      return { id: line.id, receivedOn, gross, target: { key, employmentKey: input.employmentKey, from: period[0], to: period[1] } };
    });
    const [first, ...rest] = lines;
    if (!first) continue;
    paymentHistory[key] = { state: draft.state, creditIds: [first.id, ...rest.map(({ id }) => id)] };
    credits.push(...lines);
  }
  return Object.keys(errors).length ? null : { ...input, paymentHistory, credits };
}

export function terminationIssueFields(issue: LaborIssue, input: TerminationInput): string[] {
  const { code, path } = issue;
  if (!path) return [];

  // Domain credit indexes refer to the submitted credit pool. UI errors follow each receipt ID.
  const creditPath = /^credits\.(\d+)\.(.+)$/.exec(path);
  if (creditPath) {
    const credit = input.credits[Number(creditPath[1])];
    if (!credit) return [];
    const field = creditPath[2] === "receivedOn" || creditPath[2] === "gross" ? creditPath[2] : "verified";
    return [`${paymentField(credit.target.key, credit.id)}.${field}`];
  }

  const payment = /^paymentHistory\.([^.]+)(?:\.creditIds\.(\d+))?$/.exec(path);
  if (payment) {
    const key = terminationComponentKeys.find(key => key === payment[1]);
    if (!key) return [];
    const history = input.paymentHistory[key];
    if (!("creditIds" in history)) return [paymentField(key)];
    if (payment[2] !== undefined) {
      const id = history.creditIds[Number(payment[2])];
      return id === undefined ? [paymentField(key)] : [`${paymentField(key, id)}.verified`];
    }
    // Reconciliation evaluates the sum. Associate the error with every contributing amount.
    return history.creditIds.map(id => `${paymentField(key, id)}.gross`);
  }

  const accrual = /^(?:vacation\.)?(accrualHistory\.outstanding\.\d+)(.*)$/.exec(path);
  if (accrual) {
    const field = `vacation.${accrual[1]}`;
    if (code === "remaining-days-out-of-range") return [`${field}.usage.verifiedRemainingDays`];
    if (accrual[2]) return [`${field}${accrual[2]}`];
    if (code === "accrual-dates-reversed" || code === "accrual-not-completed") return [`${field}.accrualEnd`];
    return [`${field}.accrualStart`, `${field}.accrualEnd`];
  }

  const range = /^(?:actualVacations|actualVacationRanges)\.(\d+)(.*)$/.exec(path);
  if (range) {
    const field = `actualVacationRanges.${range[1]}`;
    if (range[2]) return [`${field}${range[2]}`];
    return code === "vacation-ranges-overlap-or-order" ? [`${field}.from`] : [`${field}.from`, `${field}.to`];
  }

  const row = /^(?:christmas\.)?rows\.(\d+)(.*)$/.exec(path);
  if (row && input.christmas.state === "provided") {
    // Incomplete rows stay visible but were omitted from the submitted array.
    const submittedRow = input.christmas.rows[Number(row[1])];
    if (!submittedRow) return [];
    const index = actualEarningsTemplate(input.startDate, input.endDate).findIndex(period => rowKey(period) === rowKey(submittedRow));
    if (index < 0) return [];
    const field = `christmas.rows.${index}`;
    if (row[2]) return [`${field}${row[2]}`];
    const zeroError = code === "unconfirmed-zero" || code === "zero-confirmation-mismatch";
    return [`${field}.${zeroError ? "zeroConfirmed" : "ordinary"}`];
  }

  if (path === "notice" && input.notice.state === "given") return ["notice.verifiedDays"];
  if (path === "assessment.endDate") return ["endDate"];
  return [path];
}
