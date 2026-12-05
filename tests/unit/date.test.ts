import { describe, expect, it } from "vitest";
import {
  formatCivilDateEsDo,
  getCurrentRdCivilDate,
  validateCivilDate,
} from "@/lib/format/date";

describe("formatCivilDateEsDo", () => {
  it("formats valid ISO civil dates in es-DO with exact day, month, and year without UTC drift", () => {
    const formatted = formatCivilDateEsDo("2026-12-05");
    expect(formatted).not.toBeNull();
    expect(formatted).toMatch(/^05\s+(?:de\s+)?dic\.?(?:\s+de)?\s+2026$/i);

    const janFirst = formatCivilDateEsDo("2026-01-01");
    expect(janFirst).not.toBeNull();
    expect(janFirst).toMatch(/^01\s+(?:de\s+)?ene\.?(?:\s+de)?\s+2026$/i);
  });

  it("handles leap year dates accurately with exact day, month, and year", () => {
    const formatted = formatCivilDateEsDo("2028-02-29");
    expect(formatted).not.toBeNull();
    expect(formatted).toMatch(/^29\s+(?:de\s+)?feb\.?(?:\s+de)?\s+2028$/i);
  });

  it("returns null for empty, malformed, or impossible calendar dates", () => {
    expect(formatCivilDateEsDo("")).toBeNull();
    expect(formatCivilDateEsDo("2026-02-29")).toBeNull();
    expect(formatCivilDateEsDo("2026-02-30")).toBeNull();
    expect(formatCivilDateEsDo("2026-13-01")).toBeNull();
    expect(formatCivilDateEsDo("05/12/2026")).toBeNull();
  });
});

describe("getCurrentRdCivilDate", () => {
  it("resolves Dominican Republic civil date (America/Santo_Domingo, UTC-4) without UTC day drift", () => {
    // 2026-12-06 03:30 UTC is still 2026-12-05 23:30 in Santo Domingo
    expect(getCurrentRdCivilDate(new Date("2026-12-06T03:30:00.000Z"))).toBe(
      "2026-12-05"
    );
    // 2026-12-06 04:00 UTC is 2026-12-06 00:00 in Santo Domingo
    expect(getCurrentRdCivilDate(new Date("2026-12-06T04:00:00.000Z"))).toBe(
      "2026-12-06"
    );
  });
});

describe("validateCivilDate", () => {
  it("distinguishes empty, invalid, and valid civil dates", () => {
    expect(validateCivilDate("").status).toBe("empty");
    expect(validateCivilDate("   ").status).toBe("empty");
    expect(validateCivilDate("2026-02-30").status).toBe("invalid");
    expect(validateCivilDate("05/12/2026").status).toBe("invalid");

    const valid = validateCivilDate("2026-12-05");
    expect(valid.status).toBe("valid");
    if (valid.status === "valid") {
      expect(valid.isoDate).toBe("2026-12-05");
      expect(valid.formattedEsDo).toMatch(
        /^05\s+(?:de\s+)?dic\.?(?:\s+de)?\s+2026$/i
      );
    }
  });
});
