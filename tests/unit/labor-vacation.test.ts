import { describe, expect, it } from "vitest";
import { calculateVacation, completedServicePeriods, type VacationInput } from "@/domain/labor/vacation";
import { anniversary, thresholdPosition } from "@/domain/labor/dates";

// Expected values from docs/LABOR_L01_FIXTURES.md (independent Python decimal, RD$0.00 tolerance).
// SDP = 30000.00 ÷ 23.83 = 1258.917331095258…

type Outstanding = VacationInput["accrualHistory"]["outstanding"][number];

function period(accrualStart: string, accrualEnd: string, usage: Outstanding["usage"] = { state: "wholly-unused" }): Outstanding {
  return { accrualStart, accrualEnd, usage };
}

function input(startDate: string, endDate: string, outstanding: Outstanding[] = [], overrides: Partial<VacationInput> = {}): VacationInput {
  return {
    regime: "ordinary",
    contractType: "indefinite",
    startDate,
    assessment: { kind: "termination", endDate, cause: "employer-desahucio" },
    habitualMonthlyRemuneration: { kind: "fixed-monthly", monthly: "30000.00", hasVariablePay: "no" },
    accrualHistory: { state: "complete", outstanding },
    actualVacations: [],
    ...overrides,
  };
}

function ok(value: VacationInput) {
  const result = calculateVacation(value);
  if (result.status !== "ok") throw new Error(`Expected ok, got ${JSON.stringify(result)}`);
  return result;
}

function status(value: unknown) {
  const result = calculateVacation(value);
  if (result.status === "unsupported") return result.reason;
  if (result.status === "blocked") return `blocked:${result.decisionId}`;
  if (result.status === "invalid") return `invalid:${result.issues.map(({ code }) => code).join(",")}`;
  return result.status;
}

describe("L02-B vacaciones — proporción del primer año", () => {
  it.each([
    ["VAC-01 (5 meses exactos)", "2026-05-31", 0, "0.00"],
    ["VAC-02", "2026-06-01", 6, "7553.50"],
    ["VAC-03", "2026-08-31", 8, "10071.34"],
    ["VAC-04", "2026-09-10", 9, "11330.26"],
    ["VAC-05", "2026-12-01", 12, "15107.01"],
    ["VAC-11 (7 meses)", "2026-07-31", 7, "8812.42"],
  ])("%s", (_id, endDate, days, amount) => {
    const result = ok(input("2026-01-01", endDate));
    expect(result.acquired).toBeNull();
    expect(result.proportional).toMatchObject({ state: "calculated", days, amount, isrExempt: false, tssContributory: true });
    expect(result.subtotalCalculated).toBe(amount);
    expect(result).toMatchObject({ taxable: true, tssContributory: true, complete: true });
    if (days === 0) expect(result.proportional).toMatchObject({ zeroReason: "not-more-than-five-months" });
  });

  it("VAC-05X: referencia fuera de 2026", () => {
    expect(status(input("2025-01-01", "2025-12-01"))).toBe("coverage");
    expect(status(input("2026-01-01", "2027-01-01"))).toBe("coverage");
  });

  it("VAC-11 con remuneración anterior distinta y VAC-16 con pago parcial final: base habitual", () => {
    const result = ok(input("2026-01-01", "2026-07-31", [], { finalPartialPaycheck: "15000.00" }));
    expect(result.proportional).toMatchObject({ days: 7, amount: "8812.42" });
    expect(result.finalPartialPaycheck).toBe("15000.00");
  });

  it("VAC-12: otra causa o contrato no indefinido", () => {
    expect(status(input("2026-01-01", "2026-07-31", [], { assessment: { kind: "termination", endDate: "2026-07-31", cause: "other" } })))
      .toBe("termination-cause");
    expect(status(input("2026-01-01", "2026-07-31", [], { contractType: "other" }))).toBe("termination-cause");
  });

  it("VAC-13: remuneración variable o no confirmada", () => {
    for (const hasVariablePay of ["yes", "unknown"] as const) {
      expect(status(input("2026-01-01", "2026-07-31", [], {
        habitualMonthlyRemuneration: { kind: "fixed-monthly", monthly: "30000.00", hasVariablePay },
      }))).toBe("variable-pay");
    }
  });

  it("VAC-20 / DATE-07: borde estricto de 5 meses con ingreso el 31", () => {
    expect(anniversary("2026-01-31", 5)).toEqual({ adjusted: "2026-06-30", overflow: "2026-07-01", ambiguous: true });
    expect(ok(input("2026-01-31", "2026-06-28")).proportional).toMatchObject({ days: 0, amount: "0.00" });
    expect(status(input("2026-01-31", "2026-06-29"))).toBe("date-convention-edge");
    expect(status(input("2026-01-31", "2026-06-30"))).toBe("date-convention-edge");
    expect(ok(input("2026-01-31", "2026-07-01")).proportional).toMatchObject({ days: 6, amount: "7553.50" });
  });

  it("las ventanas de cada umbral mensual de la escala también son bordes", () => {
    // Ingreso 2026-03-31: el umbral de 6 meses cae en un 31 de septiembre inexistente.
    expect(status(input("2026-03-31", "2026-09-29"))).toBe("date-convention-edge");
    expect(status(input("2026-03-31", "2026-09-30"))).toBe("date-convention-edge");
    expect(ok(input("2026-03-31", "2026-09-28")).proportional).toMatchObject({ days: 6 });
    expect(ok(input("2026-03-31", "2026-10-01")).proportional).toMatchObject({ days: 7 });
  });

  it("fronteras −1 / exacto / +1 de 5 meses y de 1 año", () => {
    expect(ok(input("2026-01-01", "2026-05-30")).proportional).toMatchObject({ days: 0 });
    expect(ok(input("2026-01-01", "2026-05-31")).proportional).toMatchObject({ days: 0 });
    expect(ok(input("2026-01-01", "2026-06-01")).proportional).toMatchObject({ days: 6 });
    expect(ok(input("2025-02-01", "2026-01-30")).proportional).toMatchObject({ days: 12, amount: "15107.01" });
    expect(ok(input("2025-02-01", "2026-01-31")).proportional).toMatchObject({ state: "not-calculated", reason: "post-first-year-proportion" });
    expect(thresholdPosition("2025-02-01", "2026-01-31", 12)).toBe("exact");
  });
});

describe("L02-B vacaciones — período adquirido", () => {
  it("VAC-06: un año exacto, compensación en efectivo", () => {
    const result = ok(input("2025-02-01", "2026-01-31", [period("2025-02-01", "2026-01-31")]));
    expect(result.acquired).toMatchObject({
      kind: "cash-compensation", serviceYear: 1,
      component: { state: "calculated", days: 14, amount: "17624.84", accrualPeriod: ["2025-02-01", "2026-01-31"] },
    });
    expect(result.proportional).toMatchObject({ state: "not-calculated", reason: "post-first-year-proportion" });
    expect(result).toMatchObject({ subtotalCalculated: "17624.84", complete: false, serviceYear: 1 });
  });

  it.each([
    ["VAC-07", "2021-03-01", period("2024-03-01", "2025-02-28"), 4, 14, "17624.84"],
    ["VAC-08", "2020-01-01", period("2025-01-01", "2025-12-31"), 6, 18, "22660.51"],
    ["VAC-08B", "2020-01-01", period("2023-01-01", "2023-12-31"), 4, 14, "17624.84"],
  ])("%s", (_id, startDate, outstanding, serviceYear, days, amount) => {
    const result = ok(input(startDate, "2026-01-31", [outstanding], { actualVacations: [{ from: "2024-07-01", to: "2024-07-14" }] }));
    expect(result.acquired).toMatchObject({ serviceYear, component: { days, amount } });
    expect(result.proportional).toMatchObject({ state: "not-calculated", reason: "post-first-year-proportion" });
  });

  it("VAC-10: tercer período disfrutado, sin período pendiente", () => {
    const result = ok(input("2023-01-01", "2026-02-28"));
    expect(result.acquired).toBeNull();
    expect(result.proportional).toMatchObject({ state: "not-calculated", reason: "post-first-year-proportion" });
    expect(result).toMatchObject({ subtotalCalculated: "0.00", complete: false });
  });

  it("VAC-14: dos períodos pendientes", () => {
    expect(status(input("2020-01-01", "2026-01-31", [period("2023-01-01", "2023-12-31"), period("2025-01-01", "2025-12-31")])))
      .toBe("multiple-pending-periods");
  });

  it("VAC-15 / VAC-23: disfrute en el mes y remuneración durante el empleo no añaden ingreso", () => {
    const during = input("2025-02-01", "2026-03-15", [period("2025-02-01", "2026-01-31")], {
      assessment: { kind: "during-employment", assessmentDate: "2026-03-15" },
      actualVacations: [{ from: "2026-03-02", to: "2026-03-13" }],
    });
    const result = ok(during);
    expect(result.acquired).toMatchObject({ kind: "vacation-remuneration", component: { days: 14, amount: "17624.84" } });
    expect(result.proportional).toBeNull();
    expect(result.ruleIds).toContain("LAB-VAC-PAGO");
    const withoutVacations = ok({ ...during, actualVacations: [] });
    expect(withoutVacations.subtotalCalculated).toBe(result.subtotalCalculated);
  });

  it("VAC-17/17B: historial desconocido y período sin fechas", () => {
    expect(status(input("2025-02-01", "2026-01-31", [period("2025-02-01", "2026-01-31")], { accrualHistory: { state: "unknown", outstanding: [period("2025-02-01", "2026-01-31")] } })))
      .toBe("vacation-history-incomplete");
    expect(status(input("2025-02-01", "2026-01-31", [period("2025-02-01", "2026-01-31")], { actualVacations: "unknown" })))
      .toBe("vacation-history-incomplete");
    expect(status(input("2025-02-01", "2026-01-31", [{ accrualStart: "2025-02-01", usage: { state: "wholly-unused" } }])))
      .toBe("invalid:missing-accrual-dates");
    expect(status(input("2025-02-01", "2026-01-31", [{ accrualEnd: "2026-01-31", usage: { state: "wholly-unused" } }])))
      .toBe("invalid:missing-accrual-dates");
  });

  it("VAC-18/18B: período no anclado y disfrutes fuera de rango", () => {
    expect(status(input("2025-02-01", "2026-03-31", [period("2025-03-01", "2026-02-28")]))).toBe("invalid:accrual-period-mismatch");
    expect(status(input("2025-02-01", "2026-01-31", [], { actualVacations: [{ from: "2025-01-20", to: "2025-01-25" }] })))
      .toBe("invalid:vacation-dates-out-of-range");
    expect(status(input("2025-02-01", "2026-01-31", [], { actualVacations: [{ from: "2026-01-30", to: "2026-02-03" }] })))
      .toBe("invalid:vacation-dates-out-of-range");
  });

  it("VAC-19/19B: período futuro anclado frente al período completado", () => {
    expect(status(input("2025-01-01", "2026-06-30", [period("2026-01-01", "2026-12-31")]))).toBe("invalid:accrual-not-completed");
    const result = ok(input("2025-01-01", "2026-06-30", [period("2025-01-01", "2025-12-31")]));
    expect(result.acquired).toMatchObject({ kind: "cash-compensation", component: { days: 14, amount: "17624.84" } });
    expect(result.proportional).toMatchObject({ state: "not-calculated" });
  });

  it("VAC-21/21B/21C: uso del período", () => {
    const partial = ok(input("2025-02-01", "2026-01-31", [period("2025-02-01", "2026-01-31", { state: "partially-used", verifiedRemainingDays: 5 })]));
    expect(partial.acquired).toMatchObject({ component: { days: 5, amount: "6294.59" } });
    for (const verifiedRemainingDays of [14, 0]) {
      expect(status(input("2025-02-01", "2026-01-31", [period("2025-02-01", "2026-01-31", { state: "partially-used", verifiedRemainingDays })])))
        .toBe("invalid:remaining-days-out-of-range");
    }
    expect(status(input("2025-02-01", "2026-01-31", [period("2025-02-01", "2026-01-31", { state: "unknown" })]))).toBe("vacation-history-incomplete");
  });

  it("VAC-22: regímenes doméstico y especiales", () => {
    expect(status(input("2025-02-01", "2026-01-31", [], { regime: "domestic" }))).toBe("vacation-regime");
    expect(status(input("2025-02-01", "2026-01-31", [], { regime: "other-special" }))).toBe("vacation-regime");
  });

  it("VAC-23B: período no completado durante el empleo", () => {
    expect(status(input("2025-02-01", "2026-03-15", [period("2026-02-01", "2027-01-31")], {
      assessment: { kind: "during-employment", assessmentDate: "2026-03-15" },
    }))).toBe("invalid:accrual-not-completed");
  });

  it("entradas inválidas: fechas invertidas, imposibles, montos y campos extra", () => {
    expect(status(input("2026-03-01", "2026-02-01"))).toBe("invalid:reference-before-hire");
    expect(status(input("2025-02-01", "2026-01-31", [period("2026-01-31", "2025-02-01")]))).toBe("invalid:accrual-dates-reversed");
    expect(status(input("2025-02-01", "2026-01-31", [], { actualVacations: [{ from: "2025-08-10", to: "2025-08-01" }] })))
      .toBe("invalid:vacation-dates-reversed");
    expect(status(input("2026-02-30", "2026-06-01"))).toBe("invalid:schema");
    expect(status({ ...input("2026-01-01", "2026-06-01"), extra: 1 })).toBe("invalid:unexpected-field");
    for (const monthly of ["0.00", "-1.00", "", "NaN", "Infinity", "100000000.01"]) {
      expect(status(input("2026-01-01", "2026-06-01", [], { habitualMonthlyRemuneration: { kind: "fixed-monthly", monthly, hasVariablePay: "no" } })))
        .toBe("invalid:schema");
    }
  });
});

describe("L02-OBS-02 — VAC-09 corregido: cierre en exactamente 5 años", () => {
  it("ingreso 2020-01-01 y período 2024-01-01 → 2024-12-31 queda bloqueado por D-02", () => {
    const vac09 = input("2020-01-01", "2026-01-31", [period("2024-01-01", "2024-12-31")]);
    expect(calculateVacation(vac09)).toEqual({ status: "blocked", decisionId: "D-02", ruleIds: ["LAB-VAC-DIAS"] });
    const during = { ...vac09, assessment: { kind: "during-employment" as const, assessmentDate: "2026-03-01" } };
    expect(status(during)).toBe("blocked:D-02");
  });

  it("los períodos vecinos (cuarto y sexto año) sí se calculan", () => {
    expect(ok(input("2020-01-01", "2026-01-31", [period("2023-01-01", "2023-12-31")])).acquired).toMatchObject({ serviceYear: 4, component: { days: 14 } });
    expect(ok(input("2020-01-01", "2026-01-31", [period("2025-01-01", "2025-12-31")])).acquired).toMatchObject({ serviceYear: 6, component: { days: 18 } });
  });

  it("el período de 5 años completo sigue bloqueado aunque el uso sea parcial válido", () => {
    expect(status(input("2020-01-01", "2026-01-31", [period("2024-01-01", "2024-12-31", { state: "partially-used", verifiedRemainingDays: 3 })])))
      .toBe("blocked:D-02");
  });

  it("la redacción anterior del fixture (2020-01-01 → 2024-12-31) no identifica un año de servicio", () => {
    expect(status(input("2020-01-01", "2026-01-31", [period("2020-01-01", "2024-12-31")]))).toBe("invalid:accrual-period-mismatch");
  });

  it("precedencia: inválido, cobertura y variantes no soportadas preceden al bloqueo", () => {
    const blocked = input("2020-01-01", "2026-01-31", [period("2024-01-01", "2024-12-31")]);
    expect(status({ ...blocked, regime: "domestic" })).toBe("vacation-regime");
    expect(status(input("2020-01-01", "2027-01-31", [period("2024-01-01", "2024-12-31")]))).toBe("coverage");
  });
});

describe("LAB-FECHA para períodos y ayuda de selección", () => {
  it("29 de febrero: identificación con ambas convenciones y ventana del cierre", () => {
    // Ingreso 2024-02-29: el segundo aniversario no existe en 2026.
    expect(ok(input("2024-02-29", "2026-02-26", [period("2024-02-29", "2025-02-27")])).acquired).toMatchObject({ serviceYear: 1 });
    expect(ok(input("2024-02-29", "2026-02-26", [period("2024-02-29", "2025-02-28")])).acquired).toMatchObject({ serviceYear: 1 });
    expect(status(input("2024-02-29", "2026-02-27", [period("2025-03-01", "2026-02-28")]))).toBe("invalid:accrual-not-completed");
    expect(status(input("2024-02-29", "2026-02-28", [period("2025-02-28", "2026-02-27")]))).toBe("date-convention-edge");
    expect(ok(input("2024-02-29", "2026-03-01", [period("2025-03-01", "2026-02-28")])).acquired).toMatchObject({ serviceYear: 2 });
  });

  it("L02-REV-M2: inicio y cierre deben usar la misma convención del 29 de febrero", () => {
    const during = (assessmentDate: string, accrualStart: string, accrualEnd: string) => input("2024-02-29", assessmentDate,
      [period(accrualStart, accrualEnd)], { assessment: { kind: "during-employment", assessmentDate } });
    // Contraejemplo del revisor: inicio ajustado (28 feb) con cierre por desbordamiento (28 feb) no es un año anclado.
    expect(status(during("2026-03-01", "2025-02-28", "2026-02-28"))).toBe("invalid:accrual-period-mismatch");
    // El caso inverso (inicio 1 mar, cierre 27 feb) tampoco coincide con ninguna convención.
    expect(status(during("2026-03-01", "2025-03-01", "2026-02-27"))).toBe("invalid:accrual-period-mismatch");
    // Vecinos válidos: cada convención aplicada a ambos extremos.
    expect(ok(during("2026-03-01", "2025-02-28", "2026-02-27")).acquired).toMatchObject({ serviceYear: 2, component: { days: 14 } });
    expect(ok(during("2026-03-01", "2025-03-01", "2026-02-28")).acquired).toMatchObject({ serviceYear: 2, component: { days: 14 } });
    // Año 1: el inicio existe; las dos convenciones del cierre siguen siendo válidas.
    expect(ok(during("2026-03-01", "2024-02-29", "2025-02-27")).acquired).toMatchObject({ serviceYear: 1 });
    expect(ok(during("2026-03-01", "2024-02-29", "2025-02-28")).acquired).toMatchObject({ serviceYear: 1 });
    // Un período que no es del 29 de febrero conserva su único par.
    expect(status(input("2023-03-01", "2026-03-01", [period("2025-03-01", "2026-02-27")],
      { assessment: { kind: "during-employment", assessmentDate: "2026-03-01" } }))).toBe("invalid:accrual-period-mismatch");
  });

  it("completedServicePeriods ofrece solo períodos completos, del más reciente al más antiguo", () => {
    expect(completedServicePeriods("2020-01-01", "2026-01-31", 3)).toEqual([
      { serviceYear: 6, accrualStart: "2025-01-01", accrualEnd: "2025-12-31" },
      { serviceYear: 5, accrualStart: "2024-01-01", accrualEnd: "2024-12-31" },
      { serviceYear: 4, accrualStart: "2023-01-01", accrualEnd: "2023-12-31" },
    ]);
    expect(completedServicePeriods("2026-01-01", "2026-06-01")).toEqual([]);
    expect(completedServicePeriods("2026-06-01", "2026-01-01")).toEqual([]);
    expect(completedServicePeriods("2026-02-30", "2026-06-01")).toEqual([]);
  });
});
