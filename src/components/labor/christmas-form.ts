import { canonicalSalaryAmount } from "@/components/calculators/salary-form";
import { earningsRowTemplate, type ChristmasInput, type EarningsRow, type PaymentHistory } from "@/domain/labor/christmas";
import { civilDate, type Tri } from "@/domain/labor/contracts";

// Form-state rules for the Christmas salary calculator (L02-REV-H1, H2, M1). Pure functions so that
// state transitions are testable without rendering; the domain still validates the final input.

export type RowDraft = { ordinary: string; commissions: string; zeroConfirmed: boolean };
export type PaymentChoice = PaymentHistory["state"] | "";
export type DateDraft = { raw: string; incomplete: boolean };
export type TemplateRow = Pick<EarningsRow, "from" | "to" | "kind">;

export const emptyRow: RowDraft = { ordinary: "", commissions: "", zeroConfirmed: false };
export const blankDate: DateDraft = { raw: "", incomplete: false };

export type ChristmasFormState = {
  contract: Tri | "";
  startDate: DateDraft;
  exited: "yes" | "no" | "";
  exitDate: DateDraft;
  cutoff: DateDraft;
  includeForecast: boolean;
  hasCommissions: Tri | "";
  commissionsConfirmed: boolean;
  variablePay: Tri | "";
  rows: Record<string, RowDraft>;
  payment: PaymentChoice;
  paid: string;
};

const incompleteDate = "Completa la fecha (AAAA-MM-DD) o bórrala por completo.";

// A blank field and a nonempty invalid entry are different states: only "blank" means "not provided".
export function readDate({ raw, incomplete }: DateDraft):
  | { state: "blank"; value: null; error: null }
  | { state: "valid"; value: string; error: null }
  | { state: "invalid"; value: null; error: string } {
  if (incomplete) return { state: "invalid", value: null, error: incompleteDate };
  const value = raw.trim();
  if (value === "") return { state: "blank", value: null, error: null };
  const result = civilDate.safeParse(value);
  return result.success ? { state: "valid", value: result.data, error: null }
    : { state: "invalid", value: null, error: result.error.issues[0]!.message };
}

// A draft belongs to one complete civil interval and one classification. Changing either the start,
// the end or actual/forecast produces a different key, so amounts are never carried to another interval.
export function rowKey({ from, to, kind }: TemplateRow) {
  return `${kind}|${from}|${to}`;
}

// Keeps drafts whose interval still exists and discards the rest (no proration, no reuse).
export function retainDrafts(drafts: Record<string, RowDraft>, template: TemplateRow[]) {
  const keys = new Set(template.map(rowKey));
  return Object.fromEntries(Object.entries(drafts).filter(([key]) => keys.has(key)));
}

export function isFullMonth({ from, to }: Pick<TemplateRow, "from" | "to">) {
  const [year, month] = [Number(from.slice(0, 4)), Number(from.slice(5, 7))];
  const last = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return from.endsWith("-01") && to === `${from.slice(0, 7)}-${String(last).padStart(2, "0")}`;
}

export function fillFullMonths(drafts: Record<string, RowDraft>, template: TemplateRow[], amount: string) {
  const next = { ...drafts };
  for (const row of template) {
    if (isFullMonth(row)) next[rowKey(row)] = { ...(next[rowKey(row)] ?? emptyRow), ordinary: amount };
  }
  return next;
}

export function deriveChristmasForm(state: ChristmasFormState) {
  const start = readDate(state.startDate);
  const exit = readDate(state.exitDate);
  const cutoff = readDate(state.cutoff);
  const exited = state.exited;
  const exitDate = exited === "yes" ? exit.value : null;
  const cutoffInvalid = exited === "no" && cutoff.state === "invalid";
  const actualCutoff = exited === "yes" ? exitDate : cutoff.value;

  // No interval is derived while any date that defines it is invalid: forecasts included.
  const schedule = start.value && !cutoffInvalid && (exited === "no" || exitDate)
    ? earningsRowTemplate({ startDate: start.value, exitDate, actualCutoff, includeForecast: exited === "no" && state.includeForecast })
    : null;
  const template: TemplateRow[] = schedule ?? [];

  const withCommissions = state.hasCommissions === "yes";
  const rows = template.map((row) => {
    const key = rowKey(row);
    const draft = state.rows[key] ?? emptyRow;
    const ordinary = canonicalSalaryAmount(draft.ordinary);
    // Only an explicit "No" makes commissions zero. "No sé" never reaches this point (see `missing`).
    const commissions = withCommissions ? canonicalSalaryAmount(draft.commissions) : { value: "0.00", error: null };
    const zero = ordinary.value === "0.00" && commissions.value === "0.00";
    return { ...row, key, draft, ordinary, commissions, zero };
  });
  const paid = canonicalSalaryAmount(state.paid);
  const pendingRows = rows.filter(({ ordinary, commissions }) => ordinary.value === null || commissions.value === null).length;

  const missing = !state.contract ? "Indica el tipo de contrato."
    : state.contract === "unknown" ? "Sin confirmar el tipo de contrato no se puede estimar la regalía."
    : start.state === "invalid" ? "Corrige la fecha de ingreso."
    : !start.value ? "Indica la fecha de ingreso."
    : !exited ? "Indica si la relación laboral terminó en 2026."
    : exited === "yes" && exit.state === "invalid" ? "Corrige el último día trabajado."
    : exited === "yes" && !exit.value ? "Indica el último día trabajado."
    : cutoffInvalid ? "Corrige la fecha de corte o déjala vacía. Mientras no sea válida no se muestran salarios devengados ni pronósticos."
    : !state.variablePay ? "Indica si recibes incentivos variables no clasificados."
    : !state.hasCommissions ? "Indica si recibes comisiones."
    : state.hasCommissions === "unknown" ? "Sin confirmar si recibes comisiones no se puede estimar la regalía: no se suponen en cero."
    : !template.length ? "Las fechas no definen un período de empleo en 2026, o falta indicar salarios reales o un pronóstico."
    : pendingRows ? `Completa el salario de ${pendingRows === 1 ? "un período" : `${pendingRows} períodos`}. Un campo vacío no se trata como cero.`
    : !state.payment ? "Indica qué pagos de regalía has recibido."
    : state.payment === "partially-paid" && paid.value === null ? "Indica el importe pagado."
    : null;

  let input: ChristmasInput | null = null;
  if (!missing) {
    const paymentHistory: PaymentHistory = state.payment === "partially-paid" ? { state: "partially-paid", amount: paid.value! }
      : { state: state.payment as Exclude<PaymentChoice, "" | "partially-paid"> };
    input = {
      scenario: {
        year: 2026,
        employment: { regime: state.contract === "yes" ? "private-non-sectorized-indefinite" : "other", startDate: start.value!, exitDate },
        actualCutoff,
        rows: rows.map(({ from, to, kind, ordinary, commissions, draft, zero }) => ({
          from, to, kind, ordinary: ordinary.value!, ordinaryCommissions: commissions.value!, zeroConfirmed: zero && draft.zeroConfirmed,
        })),
        commissionsConfirmedOrdinary: withCommissions && state.commissionsConfirmed,
        hasUnclassifiedVariablePay: state.variablePay as Tri,
      },
      paymentHistory,
    };
  }

  return { start, exit, cutoff, template, scheduleReady: schedule !== null, rows, paid, withCommissions, missing, input };
}
