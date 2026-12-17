import Decimal from "decimal.js";
import { z } from "zod";
import { invalid } from "./contracts";

export const LaborDecimal = Decimal.clone({ precision: 60, rounding: Decimal.ROUND_HALF_UP });

export function fact<T extends z.ZodType>(value: T) {
  return z.discriminatedUnion("state", [
    z.strictObject({ state: z.literal("known"), value }),
    z.strictObject({ state: z.literal("unknown") }),
  ]);
}

export function known<T>(value: T) {
  return { state: "known", value } as const;
}

export const unknownFact = { state: "unknown" } as const;

export function valueOf<T>(input: ReturnType<typeof known<T>> | typeof unknownFact) {
  return input.state === "known" ? input.value : null;
}

export function issue(code: string, path: string) {
  return { code, path };
}

export function invalidL04(issues: ReturnType<typeof issue>[]) {
  return invalid(issues.sort((a, b) => a.path.localeCompare(b.path) || a.code.localeCompare(b.code)));
}

export function unavailable(status: "unknown" | "unsupported", reason: string, path?: string, secondary: string[] = []) {
  return { status, reason, path, secondary } as const;
}

export function calculated(amount: string, roundedToZero = false) {
  return { state: "calculated", amount, roundedToZero } as const;
}

export function confirmedZero(reason: string) {
  return { state: "confirmed-zero", amount: "0.00", reason } as const;
}
