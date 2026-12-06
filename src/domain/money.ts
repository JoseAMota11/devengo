import Decimal from "decimal.js";

// A private constructor keeps the rest of the application independent of fiscal precision.
export const FiscalDecimal = Decimal.clone({
  precision: 40,
  rounding: Decimal.ROUND_HALF_UP,
});

export const CENT = new FiscalDecimal("0.01");

export function quantizeMoney(amount: Decimal): Decimal {
  return amount.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
}
