import type Decimal from "decimal.js";
import { FiscalDecimal, quantizeMoney } from "../money";
import type { IsrBracket } from "../regulations/payroll-rules";

export const MONTHS = 12;

export function findIsrBracket(annualBase: Decimal, brackets: readonly IsrBracket[]): IsrBracket {
  const bracket = brackets.find(
    ({ from, through }) => annualBase.gte(from) && (through === null || annualBase.lte(through)),
  );
  if (!bracket) throw new RangeError("Base anual fuera de la escala de ISR");
  return bracket;
}

export function annualIsr(annualBase: Decimal, bracket: IsrBracket): Decimal {
  const fixed = new FiscalDecimal(bracket.fixed);
  return bracket.excessOver === null
    ? fixed
    : fixed.plus(annualBase.minus(bracket.excessOver).times(bracket.rate));
}

export function monthlyIsr(monthlyBase: Decimal, bracket: IsrBracket): Decimal {
  return quantizeMoney(annualIsr(monthlyBase.times(MONTHS), bracket).div(MONTHS));
}
