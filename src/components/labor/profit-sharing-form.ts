import { canonicalSalaryAmount } from "@/components/calculators/salary-form";
import { civilDate, money, type Tri } from "@/domain/labor/contracts";
import { known, unknownFact } from "@/domain/labor/l04-contracts";
import { profitSharingBasis } from "@/domain/labor/profit-sharing";
import { l04Rules } from "@/domain/regulations/l04-rules";

export type ProfitDraft = {
  hire: string; exit: string;
  contract: "indefinite" | "fixed-term" | "disputed" | "outside-scope" | "unknown";
  relationship: "ongoing-at-close" | "ended" | "unknown"; continuous: Tri;
  employerKind: "other-private" | "startup-sector" | "agricultural" | "free-zone" | "outside-scope" | "unknown";
  covered: Tri; infotep: Tri; operationsStart: string; contraryAgreement: Tri; solelyAgricultural: Tri; capital: string;
  wages: string; ordinaryFixed: Tri;
  profitMode: "unknown" | "confirmed"; profitAmount: string; profitRecord: string; profitFinal: Tri;
  aggregateMode: "unknown" | "confirmed"; sumOfCaps: string; subjectCap: string; count: string; aggregateRecord: string;
  censusComplete: Tri; sameEmployer: Tri; includedOnce: Tri; paymentDate: string;
};

export const emptyProfitDraft: ProfitDraft = {
  hire: "", exit: "", contract: "unknown", relationship: "unknown", continuous: "unknown",
  employerKind: "unknown", covered: "unknown", infotep: "unknown", operationsStart: "", contraryAgreement: "unknown",
  solelyAgricultural: "unknown", capital: "", wages: "", ordinaryFixed: "unknown",
  profitMode: "unknown", profitAmount: "", profitRecord: "", profitFinal: "unknown", aggregateMode: "unknown",
  sumOfCaps: "", subjectCap: "", count: "", aggregateRecord: "", censusComplete: "unknown", sameEmployer: "unknown",
  includedOnce: "unknown", paymentDate: "",
};

export function profitBasisForDraft(draft: ProfitDraft, today: string) {
  const { hire, exit, relationship } = draft;
  if (!civilDate.safeParse(hire).success || hire > l04Rules.fiscalClose || relationship === "unknown") return null;
  if (relationship === "ongoing-at-close") return today < l04Rules.fiscalClose ? null : profitSharingBasis(hire, null);
  return civilDate.safeParse(exit).success && exit >= hire && exit >= l04Rules.fiscalStart && exit <= today
    ? profitSharingBasis(hire, exit) : null;
}

export function parseCompanyAmount(raw: string, signed = false) {
  const text = raw.trim().replace(/^(?:RD\$|DOP|\$)\s*/i, "");
  if (!text) return { amount: null, error: raw.trim() ? "Ingresa el importe." : null } as const;
  const negative = text[0] === "-";
  const unsigned = negative ? text.slice(1) : text;
  if ((!signed && negative) || !/^(?:\d+|[1-9]\d{0,2}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(unsigned)) {
    return { amount: null, error: "Usa comas para miles y punto para hasta dos centavos." } as const;
  }
  const [integer = "0", fraction = ""] = unsigned.split(".");
  const digits = integer.replace(/,/g, "").replace(/^0+(?=\d)/, "");
  if (digits.length > 18) return { amount: null, error: "El importe admite hasta 18 dígitos enteros." } as const;
  const amount = `${digits}.${fraction.padEnd(2, "0")}`;
  return { amount: negative && amount !== "0.00" ? `-${amount}` : amount, error: null } as const;
}

export function deriveProfitSharing(draft: ProfitDraft, today: string) {
  const errors: Record<string, string> = {};
  const fiscal = { start: l04Rules.fiscalStart, end: l04Rules.fiscalClose };
  function date(key: "hire" | "exit" | "operationsStart" | "profitRecord" | "aggregateRecord" | "paymentDate", required = false) {
    const value = draft[key].trim();
    if ((value || required) && !civilDate.safeParse(value).success) errors[key] = "Ingresa una fecha válida.";
    return value;
  }
  const dateFact = (key: "hire" | "operationsStart" | "paymentDate") => {
    const value = date(key);
    return value ? known(value) : unknownFact;
  };
  const amount = (key: "profitAmount" | "sumOfCaps" | "subjectCap" | "capital", required = false) => {
    const parsed = parseCompanyAmount(draft[key], key === "profitAmount");
    if (parsed.error || (required && parsed.amount === null)) errors[key] = parsed.error ?? "Ingresa el importe confirmado.";
    return parsed.amount;
  };
  const { employerKind: kind, covered, infotep } = draft;
  const employer = (() => {
    switch (kind) {
      case "other-private": return { kind, covered, infotep };
      case "startup-sector": return { kind, covered, infotep, operationsStart: dateFact("operationsStart"), contraryAgreement: draft.contraryAgreement };
      case "agricultural": {
        const capital = amount("capital");
        return { kind, covered, infotep, operationsStart: dateFact("operationsStart"), contraryAgreement: draft.contraryAgreement,
          solelyAgricultural: draft.solelyAgricultural, capital: capital === null ? unknownFact : known(capital) };
      }
      default: return { kind };
    }
  })();
  const basis = profitBasisForDraft(draft, today);
  const earnings = (() => {
    if (!basis || !("rule" in basis)) return unknownFact;
    const parsed = canonicalSalaryAmount(draft.wages);
    if (parsed.error || (parsed.value !== null && !money.safeParse(parsed.value).success)) {
      errors.wages = parsed.error ?? "El importe está fuera del rango.";
    }
    return parsed.value === null ? unknownFact : known({ amount: parsed.value, basis: basis.basis,
      from: basis.from, through: basis.through, ordinaryFixed: draft.ordinaryFixed });
  })();
  const profitAmount = draft.profitMode === "confirmed" ? amount("profitAmount", true) : null;
  const profitRecord = profitAmount !== null ? date("profitRecord", true) : "";
  const aggregate = (() => {
    if (!profitAmount || profitAmount.startsWith("-") || profitAmount === "0.00" || draft.aggregateMode !== "confirmed") return unknownFact;
    const count = Number(draft.count);
    if (!/^\d+$/.test(draft.count) || !Number.isSafeInteger(count)) errors.count = "Ingresa un número entero de trabajadores.";
    return { state: "confirmed" as const, fiscal, count, recordedOn: date("aggregateRecord", true),
      sumOfCaps: amount("sumOfCaps", true), subjectCap: amount("subjectCap", true),
      censusComplete: draft.censusComplete, sameEmployer: draft.sameEmployer, includedOnce: draft.includedOnce };
  })();
  const profits = profitAmount === null ? unknownFact : {
    state: "confirmed" as const, amount: profitAmount, recordedOn: profitRecord, final: draft.profitFinal,
    ...(aggregate.state === "confirmed" ? { aggregate } : {}),
  };
  const input = { fiscal, asOf: today, employment: { kind: draft.contract, hire: dateFact("hire"), continuous: draft.continuous,
    relationship: draft.relationship === "ended" ? { kind: draft.relationship, last: date("exit", true) } : { kind: draft.relationship } },
    employer, earnings, profits, paymentDate: draft.profitMode === "confirmed" ? dateFact("paymentDate") : unknownFact };
  return { input: Object.keys(errors).length ? null : input, errors };
}

export function profitFieldForIssue(path: string) {
  if (path.startsWith("earnings.")) return "wages";
  const map: Record<string, string> = { "employment.kind": "contract", "employment.relationship": "relationship",
    "employment.relationship.last": "exit", "employer.kind": "employerKind", "profits.recordedOn": "profitRecord",
    "profits.aggregate.recordedOn": "aggregateRecord", "profits.aggregate": "aggregateMode",
    "profits.aggregate.fiscal": "sameEmployer" };
  return map[path] ?? path.split(".").at(-1) ?? "";
}
