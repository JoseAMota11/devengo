import { z } from "zod";
import { FiscalDecimal } from "../money";
import { money } from "../payroll/contracts";
import { laborSourceIds, type LaborRuleId } from "../regulations/labor-rules";

export { money };

export const civilDate = z.iso.date("Usa una fecha civil válida AAAA-MM-DD.")
  .refine((date) => date >= "1900-01-01" && date <= "9998-12-31", "Usa una fecha entre 1900 y 9998.");

export const tri = z.enum(["yes", "no", "unknown"]);
export type Tri = z.output<typeof tri>;

export type UnsupportedReason =
  | "coverage"
  | "date-convention-edge"
  | "employment-type"
  | "unclassified-variable-pay"
  | "forecast-requires-closed-month"
  | "variable-pay"
  | "vacation-regime"
  | "vacation-history-incomplete"
  | "multiple-pending-periods"
  | "termination-cause"
  | "horizon-not-calendar-2026"
  | "employment-not-full-year"
  | "non-uniform-earnings"
  | "commissions-not-in-projection"
  | "context-outside-coverage"
  | "below-sector-minimum";

export type LaborIssue = { code: string; path?: string; interval?: [string, string]; message?: string };
export type LaborInvalid = { status: "invalid"; issues: LaborIssue[] };
export type LaborUnsupported = { status: "unsupported"; reason: UnsupportedReason; ruleIds: LaborRuleId[] };
export type LaborBlocked = { status: "blocked"; decisionId: "D-02"; ruleIds: LaborRuleId[] };

export type Trace = {
  ruleIds: LaborRuleId[];
  sourceIds: ReturnType<typeof laborSourceIds>;
  conventions: ("LAB-FECHA" | "LAB-REDONDEO")[];
};

export function trace(ruleIds: LaborRuleId[]): Trace {
  const unique = [...new Set(ruleIds)];
  return { ruleIds: unique, sourceIds: laborSourceIds(unique), conventions: ["LAB-FECHA", "LAB-REDONDEO"] };
}

export function invalid(issues: LaborIssue[]): LaborInvalid {
  return { status: "invalid", issues };
}

export function unsupported(reason: UnsupportedReason, ruleIds: LaborRuleId[] = []): LaborUnsupported {
  return { status: "unsupported", reason, ruleIds };
}

// Schema errors keep their path. Unknown keys become `unexpected-field` (INT-04B).
export function schemaInvalid(error: z.ZodError): LaborInvalid {
  return invalid(error.issues.flatMap((issue) => {
    const path = issue.path.map(String).join(".");
    if (issue.code === "unrecognized_keys") {
      return issue.keys.map((key) => ({ code: "unexpected-field", path: path ? `${path}.${key}` : key, message: issue.message }));
    }
    return [{ code: "schema", path, message: issue.message }];
  }));
}

export const ZERO = new FiscalDecimal(0);
