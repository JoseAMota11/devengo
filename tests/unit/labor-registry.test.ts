import { describe, expect, it } from "vitest";
import { approvedOwnerDecisions, laborParameters, laborRules } from "@/domain/regulations/labor-rules";
import { laborSources } from "@/domain/regulations/labor-sources";
import { addDays, anniversary, daysInMonth, monthEnd, thresholdPosition } from "@/domain/labor/dates";

describe("Registro laboral L02", () => {
  it("cada regla cita fuentes existentes y decisiones aprobadas", () => {
    for (const [id, rule] of Object.entries(laborRules)) {
      for (const sourceId of rule.sourceIds) expect(laborSources, `${id} → ${sourceId}`).toHaveProperty(sourceId);
      for (const decisionId of "decisionIds" in rule ? rule.decisionIds : []) expect(approvedOwnerDecisions).toHaveProperty(decisionId);
      if (rule.status !== "CONVENTION") expect(rule.sourceIds.length, id).toBeGreaterThan(0);
    }
  });

  it("las fuentes son oficiales en HTTPS y consultadas en la fecha de L01", () => {
    for (const source of Object.values(laborSources)) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source).toMatchObject({ jurisdiction: "DO", consultedOn: "2026-12-07" });
    }
  });

  it("parámetros: cobertura 2026, divisores y escala estrictamente creciente", () => {
    expect(laborParameters.coverage).toEqual({ from: "2026-01-01", untilExclusive: "2027-01-01" });
    expect([laborParameters.christmasDivisor, laborParameters.dailySalaryDivisor]).toEqual(["12", "23.83"]);
    const scale = laborParameters.proportionalScale;
    for (const step of scale) expect(step.days).toBe(step.moreThanMonths + 1);
    expect(laborParameters.vacationDays).toEqual({ fromOneYear: 14, overFiveYears: 18, blockedServiceYear: 5 });
  });
});

describe("Aritmética de fechas civiles (LAB-FECHA)", () => {
  it("suma días y meses sin desplazamiento horario", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2024-03-01", -1)).toBe("2024-02-29");
    expect(addDays("1900-03-01", -1)).toBe("1900-02-28");
    expect([daysInMonth(2000, 2), daysInMonth(1900, 2), daysInMonth(2026, 2), daysInMonth(2026, 12)]).toEqual([29, 28, 28, 31]);
    expect(monthEnd("2026-02-10")).toBe("2026-02-28");
  });

  it("DATE-01 a DATE-04: aniversarios ajustados y desbordados", () => {
    expect(anniversary("2026-03-31", 3)).toEqual({ adjusted: "2026-06-30", overflow: "2026-07-01", ambiguous: true });
    expect(anniversary("2024-02-29", 24)).toEqual({ adjusted: "2026-02-28", overflow: "2026-03-01", ambiguous: true });
    expect(anniversary("2025-11-30", 3)).toEqual({ adjusted: "2026-02-28", overflow: "2026-03-02", ambiguous: true });
    expect(anniversary("2026-01-15", 3)).toEqual({ adjusted: "2026-04-15", overflow: "2026-04-15", ambiguous: false });
    expect(["2026-02-26", "2026-02-27", "2026-03-01", "2026-03-02"].map((end) => thresholdPosition("2025-11-30", end, 3)))
      .toEqual(["before", "ambiguous", "ambiguous", "after"]);
    expect(["2026-04-13", "2026-04-14", "2026-04-15"].map((end) => thresholdPosition("2026-01-15", end, 3)))
      .toEqual(["before", "exact", "after"]);
  });
});
