import { describe, expect, it } from "vitest";
import {
  blankDate, deriveChristmasForm, fillFullMonths, retainDrafts, rowKey, type ChristmasFormState, type RowDraft,
} from "@/components/labor/christmas-form";
import { calculateChristmasSalary } from "@/domain/labor/christmas";

// L02-REV-H1, H2 and M1: state transitions of the regalía form. `apply` mirrors the component:
// after each change, drafts whose interval left a valid template are discarded.

const date = (raw: string, incomplete = false) => ({ raw, incomplete });

function base(): ChristmasFormState {
  return {
    contract: "yes", startDate: date("2025-01-01"), exited: "no", exitDate: blankDate, cutoff: date("2026-08-31"),
    includeForecast: false, hasCommissions: "no", commissionsConfirmed: false, variablePay: "no", rows: {}, payment: "unknown", paid: "",
  };
}

function apply(state: ChristmasFormState, patch: Partial<ChristmasFormState>): ChristmasFormState {
  const before = deriveChristmasForm(state);
  const next = { ...state, ...patch };
  const { scheduleReady, template } = deriveChristmasForm(next);
  if (scheduleReady && (!before.scheduleReady || template.map(rowKey).join(",") !== before.template.map(rowKey).join(","))) {
    return { ...next, rows: retainDrafts(next.rows, template) };
  }
  return next;
}

function fillAll(state: ChristmasFormState, draft: Partial<RowDraft>) {
  const rows = { ...state.rows };
  for (const row of deriveChristmasForm(state).template) rows[rowKey(row)] = { ordinary: "", commissions: "", zeroConfirmed: false, ...rows[rowKey(row)], ...draft };
  return { ...state, rows };
}

function accrued(state: ChristmasFormState) {
  const { input, missing } = deriveChristmasForm(state);
  if (!input) return { missing };
  const result = calculateChristmasSalary(input);
  return result.status === "ok" ? result.accrued.amount : result.status;
}

describe("L02-REV-H1 — comisiones desconocidas", () => {
  const withCommissions = () => fillAll(apply(base(), { hasCommissions: "yes", commissionsConfirmed: true }),
    { ordinary: "30000.00", commissions: "600.00" });

  it("yes → unknown → no: «No sé» suprime el importe y nunca equivale a cero", () => {
    let state = withCommissions();
    expect(accrued(state)).toBe("20400.00");

    state = apply(state, { hasCommissions: "unknown" });
    const unknown = deriveChristmasForm(state);
    expect(unknown.input).toBeNull();
    expect(unknown.missing).toMatch(/no se suponen en cero/);
    expect(accrued(state)).toEqual({ missing: unknown.missing });

    state = apply(state, { hasCommissions: "no" });
    expect(accrued(state)).toBe("20000.00");
    expect(deriveChristmasForm(state).input!.scenario.rows.every((row) => row.ordinaryCommissions === "0.00")).toBe(true);

    state = apply(state, { hasCommissions: "yes" });
    expect(accrued(state)).toBe("20400.00");
  });

  it("unknown → yes exige los importes de comisiones de cada período", () => {
    let state = fillAll(apply(base(), { hasCommissions: "unknown" }), { ordinary: "30000.00" });
    expect(deriveChristmasForm(state).input).toBeNull();
    state = apply(state, { hasCommissions: "yes", commissionsConfirmed: true });
    expect(deriveChristmasForm(state).missing).toMatch(/Completa el salario de 8 períodos/);
  });
});

describe("L02-REV-H2 — identidad del intervalo de devengo", () => {
  const filled = () => fillAll(base(), { ordinary: "30000.00" });

  it("31 ago → 14 ago invalida solo agosto y no prorratea; enero–julio se conservan", () => {
    let state = filled();
    expect(accrued(state)).toBe("20000.00");
    state = apply(state, { cutoff: date("2026-08-14") });
    const derived = deriveChristmasForm(state);
    expect(derived.template.at(-1)).toEqual({ from: "2026-08-01", to: "2026-08-14", kind: "actual" });
    expect(derived.rows.slice(0, 7).every(({ draft }) => draft.ordinary === "30000.00")).toBe(true);
    expect(derived.rows.at(-1)!.draft.ordinary).toBe("");
    expect(derived.input).toBeNull();
    expect(derived.missing).toMatch(/Completa el salario de un período/);
    expect(Object.keys(state.rows)).not.toContain("actual|2026-08-01|2026-08-31");
  });

  it("14 ago → 31 ago no reutiliza el importe parcial como mes completo", () => {
    let state = apply(filled(), { cutoff: date("2026-08-14") });
    state = { ...state, rows: { ...state.rows, "actual|2026-08-01|2026-08-14": { ordinary: "14000.00", commissions: "", zeroConfirmed: false } } };
    expect(accrued(state)).toBe("18666.67");
    state = apply(state, { cutoff: date("2026-08-31") });
    const derived = deriveChristmasForm(state);
    expect(derived.rows.at(-1)).toMatchObject({ from: "2026-08-01", to: "2026-08-31", draft: { ordinary: "" } });
    expect(derived.input).toBeNull();
    expect(Object.keys(state.rows)).toHaveLength(7);
  });

  it("la confirmación de cero queda ligada a su intervalo", () => {
    let state = filled();
    state = { ...state, rows: { ...state.rows, "actual|2026-08-01|2026-08-31": { ordinary: "0.00", commissions: "", zeroConfirmed: true } } };
    expect(accrued(state)).toBe("17500.00");
    state = apply(state, { cutoff: date("2026-08-14") });
    state = { ...state, rows: { ...state.rows, "actual|2026-08-01|2026-08-14": { ordinary: "0.00", commissions: "", zeroConfirmed: false } } };
    const derived = deriveChristmasForm(state);
    expect(derived.rows.at(-1)).toMatchObject({ zero: true, draft: { zeroConfirmed: false } });
    expect(calculateChristmasSalary(derived.input!)).toMatchObject({ status: "invalid", issues: [{ code: "unconfirmed-zero" }] });
  });

  it("cambiar la clasificación real → pronóstico no reutiliza el importe", () => {
    let state = apply(filled(), { includeForecast: true });
    expect(deriveChristmasForm(state).rows.filter(({ kind }) => kind === "forecast")).toHaveLength(4);
    state = apply(state, { cutoff: date("2026-07-31") });
    const derived = deriveChristmasForm(state);
    expect(derived.rows.find(({ from }) => from === "2026-08-01")).toMatchObject({ kind: "forecast", draft: { ordinary: "" } });
    expect(derived.rows.filter(({ kind, draft }) => kind === "actual" && draft.ordinary === "30000.00")).toHaveLength(7);
  });

  it("una fecha transitoriamente inválida conserva todos los borradores", () => {
    let state = apply(filled(), { cutoff: date("", true) });
    expect(Object.keys(state.rows)).toHaveLength(8);
    state = apply(state, { cutoff: date("2026-08-31") });
    expect(accrued(state)).toBe("20000.00");
  });

  it("rellenar meses solo toca meses completos del intervalo vigente", () => {
    const state = apply(base(), { cutoff: date("2026-08-14") });
    const rows = fillFullMonths({}, deriveChristmasForm(state).template, "30000.00");
    expect(Object.keys(rows)).toHaveLength(7);
    expect(rows["actual|2026-08-01|2026-08-14"]).toBeUndefined();
  });
});

describe("L02-REV-M1 — corte vacío frente a corte inválido", () => {
  const forecastOnly = () => fillAll(apply(base(), { cutoff: blankDate, includeForecast: true }), { ordinary: "30000.00" });

  it("un corte vacío intencional permite el pronóstico", () => {
    const state = forecastOnly();
    const derived = deriveChristmasForm(state);
    expect(derived.cutoff.state).toBe("blank");
    expect(calculateChristmasSalary(derived.input!)).toMatchObject({ status: "ok", annual: { amount: "30000.00" } });
  });

  it.each([
    ["año fuera de rango (10000-01-01)", date("10000-01-01")],
    ["año intermedio al escribir el corte (1000-01-01)", date("1000-01-01")],
    ["fecha incompleta del control nativo", date("", true)],
  ])("%s suprime pronóstico y resultados; al corregirla vuelven", (_label, cutoff) => {
    let state = apply(forecastOnly(), { cutoff });
    const derived = deriveChristmasForm(state);
    expect(derived.cutoff.state).toBe("invalid");
    expect(derived.cutoff.error).toBeTruthy();
    expect(derived.template).toEqual([]);
    expect(derived.input).toBeNull();
    expect(derived.missing).toMatch(/Corrige la fecha de corte/);
    state = apply(state, { cutoff: blankDate });
    expect(calculateChristmasSalary(deriveChristmasForm(state).input!)).toMatchObject({ status: "ok", annual: { amount: "30000.00" } });
  });

  it("fechas de ingreso y salida inválidas tienen su propio mensaje", () => {
    expect(deriveChristmasForm({ ...base(), startDate: date("2025-02-30") }).missing).toBe("Corrige la fecha de ingreso.");
    expect(deriveChristmasForm({ ...base(), exited: "yes", exitDate: date("", true) }).missing).toBe("Corrige el último día trabajado.");
    expect(deriveChristmasForm({ ...base(), exited: "yes" }).missing).toBe("Indica el último día trabajado.");
  });
});

describe("L02-REV-B1/M3/M4 — textos de alcance", () => {
  it("la proporción posterior al primer año explica el límite de alcance, no una fecha faltante", async () => {
    const { notCalculatedMessages, christmasWarningMessages, CHRISTMAS_NOT_SAVED, CHRISTMAS_NOT_RESTORED } = await import("@/components/labor/labor-messages");
    expect(notCalculatedMessages["post-first-year-proportion"]).toMatch(/no estima la proporción de vacaciones posterior al primer año/);
    expect(notCalculatedMessages["post-first-year-proportion"]).not.toMatch(/falta/i);
    expect(christmasWarningMessages["art-219-textual-tension"]).toMatch(/art\. 219/);
    expect(CHRISTMAS_NOT_SAVED).toMatch(/no se guardan/);
    expect(CHRISTMAS_NOT_RESTORED).toMatch(/Confírmalas de nuevo/);
  });
});
