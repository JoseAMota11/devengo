import { z } from "zod";
import { validateCivilDate } from "@/lib/format/date";
import { l04Rules } from "../regulations/l04-rules";
import { tri } from "./contracts";

export const paidOvertimeFacts = z.strictObject({
  date: z.string(), sameEmployer: tri, completeMonth: tri, coveredOvertime: tri, separateFromSalary: tri,
});

type PaidOvertimeProblemField = keyof z.output<typeof paidOvertimeFacts> | "amount";

function problem(status: "unknown" | "invalid" | "unsupported", reason: string, path?: PaidOvertimeProblemField, message?: string) {
  return { status, reason, path, message } as const;
}

export function verifyPaidOvertimeEvidence(amount: string | null, source: z.output<typeof paidOvertimeFacts>, today: string) {
  const date = validateCivilDate(source.date);
  if (date.status === "invalid" || (date.status === "valid" && date.isoDate > today)) {
    return problem("invalid", "payment-conflict", "date", "Ingresa una fecha de pago válida que no esté en el futuro.");
  }
  if (amount === "0.00") return problem("invalid", "payment-conflict", "amount", "Un pago positivo requiere un importe mayor que cero.");
  if (date.status === "valid" && !date.isoDate.startsWith(`${l04Rules.year}-`)) {
    return problem("unsupported", "payment-coverage", "date");
  }
  if (source.sameEmployer === "no") return problem("invalid", "target-month-or-employment", "sameEmployer");
  const exclusions = (["completeMonth", "coveredOvertime", "separateFromSalary"] as const).find((key) => source[key] === "no");
  if (exclusions) return problem("unsupported", "payment-scope", exclusions);
  const missing = (["sameEmployer", "completeMonth", "coveredOvertime", "separateFromSalary"] as const).find((key) => source[key] !== "yes");
  if (!amount || date.status !== "valid" || missing) {
    return problem("unknown", "payment-unverified", !amount ? "amount" : date.status !== "valid" ? "date" : missing);
  }
  return { status: "verified", amount: amount, month: date.isoDate.slice(0, 7) } as const;
}
