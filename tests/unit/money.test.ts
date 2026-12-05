import { describe, expect, it } from "vitest";
import {
  formatDopPreview,
  formatMoneyInputOnBlur,
  MAX_PREVIEW_AMOUNT,
  parseMoneyInput,
} from "@/lib/format/money";

describe("formatDopPreview", () => {
  it("formats finite amounts with RD$ prefix and two decimals", () => {
    expect(formatDopPreview(0)).toMatch(/^RD\$\s0\.00$/);
    expect(formatDopPreview(65000)).toMatch(/^RD\$\s65,000\.00$/);
    expect(formatDopPreview(1234567.89)).toMatch(/^RD\$\s1,234,567\.89$/);
  });

  it("handles non-finite values safely without NaN or Infinity", () => {
    expect(formatDopPreview(Number.NaN)).toBe("RD$ —");
    expect(formatDopPreview(Number.POSITIVE_INFINITY)).toBe("RD$ —");
  });
});

describe("parseMoneyInput", () => {
  it("keeps empty strings as empty and never coerces to zero", () => {
    expect(parseMoneyInput("")).toEqual({ status: "empty" });
    expect(parseMoneyInput("   ")).toEqual({ status: "empty" });
    expect(parseMoneyInput("RD$ ")).toEqual({ status: "empty" });
  });

  it("parses valid amounts including zero, commas, decimals, and prefixes", () => {
    expect(parseMoneyInput("0")).toEqual({
      status: "valid",
      numericValue: 0,
      normalized: "0",
    });
    expect(parseMoneyInput("65,000.50")).toEqual({
      status: "valid",
      numericValue: 65000.5,
      normalized: "65000.50",
    });
    expect(parseMoneyInput("RD$ 125,000")).toEqual({
      status: "valid",
      numericValue: 125000,
      normalized: "125000",
    });
  });

  it("rejects negative, internal spaces, ambiguous grouping, non-numeric, or out-of-range inputs", () => {
    expect(parseMoneyInput("-500").status).toBe("invalid");
    expect(parseMoneyInput("65 00").status).toBe("invalid");
    expect(parseMoneyInput("65 000").status).toBe("invalid");
    expect(parseMoneyInput("1 2 3.5").status).toBe("invalid");
    expect(parseMoneyInput("65, 000").status).toBe("invalid");
    expect(parseMoneyInput("65 .50").status).toBe("invalid");
    expect(parseMoneyInput("65,00").status).toBe("invalid");
    expect(parseMoneyInput("0,000").status).toBe("invalid");
    expect(parseMoneyInput("1,23,456").status).toBe("invalid");
    expect(parseMoneyInput("12.34.56").status).toBe("invalid");
    expect(parseMoneyInput("100.123").status).toBe("invalid");
    expect(parseMoneyInput(".50").status).toBe("invalid");
    expect(parseMoneyInput("65000.").status).toBe("invalid");
    expect(parseMoneyInput("abc").status).toBe("invalid");
    expect(parseMoneyInput(String(MAX_PREVIEW_AMOUNT + 1)).status).toBe(
      "invalid"
    );
  });
});

describe("formatMoneyInputOnBlur", () => {
  it("formats valid inputs with thousands separators and two decimals", () => {
    expect(formatMoneyInputOnBlur("65000")).toBe("65,000.00");
    expect(formatMoneyInputOnBlur("65000.5")).toBe("65,000.50");
    expect(formatMoneyInputOnBlur("RD$ 85,000")).toBe("85,000.00");
    expect(formatMoneyInputOnBlur("0")).toBe("0.00");
  });

  it("preserves empty and invalid inputs untouched", () => {
    expect(formatMoneyInputOnBlur("")).toBe("");
    expect(formatMoneyInputOnBlur("   ")).toBe("   ");
    expect(formatMoneyInputOnBlur("65 00")).toBe("65 00");
    expect(formatMoneyInputOnBlur("1 2 3.5")).toBe("1 2 3.5");
    expect(formatMoneyInputOnBlur("65,00")).toBe("65,00");
    expect(formatMoneyInputOnBlur("abc")).toBe("abc");
  });
});
