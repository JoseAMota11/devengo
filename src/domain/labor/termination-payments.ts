import { FiscalDecimal } from "../money";
import { laborParameters } from "../regulations/labor-rules";
import { type LaborIssue, trace, ZERO } from "./contracts";
import { terminationComponentKeys, type ComponentKey, type Credit, type ParsedTermination } from "./termination-input";
import type { ComponentResult, Entitlement, TerminationAggregate } from "./termination-result";

export type CreditIndex = Map<string, { credit: Credit; index: number }>;

export function validateCreditReferences(data: ParsedTermination) {
  const indexed: CreditIndex = new Map();
  const issues: LaborIssue[] = [];
  for (const [index, credit] of data.credits.entries()) {
    if (indexed.has(credit.id)) issues.push({ code: "credit-id-duplicate", path: `credits.${index}.id` });
    else indexed.set(credit.id, { credit, index });
  }

  const referenced = new Set<string>();
  for (const key of terminationComponentKeys) {
    const history = data.paymentHistory[key];
    if (!("creditIds" in history)) continue;
    for (const [index, id] of history.creditIds.entries()) {
      const path = `paymentHistory.${key}.creditIds.${index}`;
      const line = indexed.get(id);
      if (referenced.has(id)) issues.push({ code: "credit-reference-duplicate", path });
      referenced.add(id);
      if (!line) issues.push({ code: "credit-reference-missing", path });
      else if (line.credit.target.key !== key || line.credit.target.employmentKey !== data.employmentKey) {
        issues.push({ code: "credit-target-mismatch", path: `credits.${line.index}.target` });
      }
    }
  }
  for (const [id, { index }] of indexed) {
    if (!referenced.has(id)) issues.push({ code: "credit-reference-orphan", path: `credits.${index}.id` });
  }
  return { indexed, issues };
}

export function paymentPeriod(key: ComponentKey, data: Pick<ParsedTermination, "startDate" | "endDate" | "vacation">):
  [string, string] | null {
  const { startDate, endDate, vacation } = data;
  if (key === "christmas") return [startDate < laborParameters.coverage.from ? laborParameters.coverage.from : startDate, endDate];
  if (key === "vacationProportional") return [startDate, endDate];
  if (key !== "vacationAcquired") return [endDate, endDate];

  if (vacation.state !== "provided" || vacation.accrualHistory.state !== "complete" ||
      vacation.accrualHistory.outstanding.length !== 1) return null;
  const period = vacation.accrualHistory.outstanding[0];
  return period?.accrualStart && period.accrualEnd ? [period.accrualStart, period.accrualEnd] : null;
}

export function reconcilePayment(
  key: ComponentKey, entitlement: Entitlement, data: ParsedTermination, indexed: CreditIndex,
): ComponentResult {
  const history = data.paymentHistory[key];
  const paymentTrace = trace([...entitlement.ruleIds, "LAB-TERM-PAYMENT"]);
  const invalid = (code: string, path = `paymentHistory.${key}`): ComponentResult => {
    // Retain trace only. Invalid lines cannot expose a previously calculated gross or balance.
    return { ...paymentTrace, state: "invalid", issues: [{ code, path }] };
  };
  const lines = "creditIds" in history ? history.creditIds.map((id) => indexed.get(id)!) : [];
  const expectedPeriod = paymentPeriod(key, data);
  const wrongPeriod = lines.find(({ credit }) => {
    const { from, to } = credit.target;
    return from > to || (expectedPeriod && (from !== expectedPeriod[0] || to !== expectedPeriod[1]));
  });
  if (wrongPeriod) return invalid("credit-period-mismatch", `credits.${wrongPeriod.index}.target`);
  const late = lines.find(({ credit }) => credit.receivedOn > data.asOf);
  if (late) return invalid("credit-after-assessment", `credits.${late.index}.receivedOn`);
  if (history.state !== "fully-paid" || lines.length !== 1) {
    const amountless = lines.find(({ credit }) => credit.gross === null);
    if (amountless) return invalid("credit-amount-required", `credits.${amountless.index}.gross`);
  }

  if (entitlement.state === "zero") {
    if (lines.length) return invalid("payment-against-zero");
    return { ...entitlement, ...paymentTrace, balance: "0.00" };
  }
  if (entitlement.state !== "valued") return { ...entitlement, ...paymentTrace };

  const valued = { ...entitlement, ...paymentTrace };
  if (history.state === "none-paid") return { ...valued, state: "due", balance: valued.gross };
  if (history.state === "unknown") return { ...valued, state: "balance-unknown", balance: null, reason: "history-unknown" };

  const amountless = lines[0]?.credit.gross === null;
  const paid = lines.reduce((total, { credit }) => credit.gross === null ? total : total.plus(credit.gross), ZERO);
  const gross = new FiscalDecimal(valued.gross);
  if (paid.gt(gross)) return invalid("payment-exceeds-entitlement");
  if (history.state === "partially-paid" && paid.eq(gross)) return invalid("partial-payment-not-below-entitlement");
  if (history.state === "fully-paid" && !amountless && !paid.eq(gross)) return invalid("full-payment-not-equal-entitlement");

  const earliestPayment = key === "christmas" ? expectedPeriod![0] : data.endDate;
  if (lines.some(({ credit }) => credit.receivedOn < earliestPayment)) {
    return { ...valued, state: "balance-unknown", balance: null, reason: "receipt-outside-scope" };
  }
  if (history.state === "partially-paid") {
    return { ...valued, state: "partially-paid", applied: paid.toFixed(2), balance: gross.minus(paid).toFixed(2) };
  }
  return amountless
    ? { ...valued, state: "already-paid", paid: null, evidence: "full-coverage-attestation", balance: "0.00" }
    : { ...valued, state: "already-paid", paid: paid.toFixed(2), evidence: "itemized", balance: "0.00" };
}

export function aggregateBalances(components: Record<ComponentKey, ComponentResult>): TerminationAggregate {
  const includedKeys: ComponentKey[] = [];
  const unresolvedKeys: ComponentKey[] = [];
  let total = ZERO;
  for (const key of terminationComponentKeys) {
    const line = components[key];
    if ("balance" in line && line.balance !== null) {
      total = total.plus(line.balance);
      includedKeys.push(key);
    } else unresolvedKeys.push(key);
  }
  if (includedKeys.length === 0) return { kind: "unavailable", unresolvedKeys };
  if (!unresolvedKeys.length) return { kind: "complete", totalPending: total.toFixed(2) };
  return { kind: "partial", subtotalPending: total.toFixed(2), includedKeys, unresolvedKeys };
}
