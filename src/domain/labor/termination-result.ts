import type { LaborInvalid, LaborIssue, Trace } from "./contracts";
import type { ComponentKey } from "./termination-input";

export type GlobalReason =
  | "coverage" | "desahucio-without-effect" | "prohibition-or-dispute" | "eligibility-unknown"
  | "employment-type" | "contract-type" | "termination-cause" | "pre-1992-service"
  | "law-187-07" | "complex-history" | "continuity-unconfirmed" | "termination-unconfirmed" | "formality-unconfirmed";

export type ComponentReason =
  | "date-convention-edge" | "termination-base-unverified" | "notice-threshold-crossing" | "notice-terms-unverified"
  | "insufficient-notice-unverified" | "notice-unknown" | "christmas-earnings-unknown" | "unclassified-variable-pay"
  | "coverage" | "vacation-history-incomplete" | "vacation-remuneration-unknown" | "variable-pay"
  | "multiple-pending-periods" | "post-first-year-proportion" | "vacation-adapter-blocked";

export type ZeroReason =
  | "below-three-months" | "notice-satisfied" | "no-outstanding-acquired-period"
  | "not-more-than-five-months" | "confirmed-no-ordinary-earnings" | "rounded-to-cent-zero";

export type Boundary =
  | "initial-six-months" | "one-year" | "five-years" | "remainder-six-months" | "vacation-service-year-five";

export type PaymentReason = "history-unknown" | "receipt-outside-scope";

type UnresolvedEntitlement =
  | { state: "unavailable"; reason: ComponentReason }
  | { state: "blocked"; decisionId: "D-02"; boundary: Boundary }
  | { state: "invalid"; issues: LaborIssue[] };

type ZeroEntitlement = { state: "zero"; gross: "0.00"; zeroReason: ZeroReason };

type ComponentDetails = Trace & {
  days?: number | null;
  requiredDays?: number | null;
  verifiedDays?: number | null;
  compensableDays?: number | null;
  completedYears?: number;
  remainderBand?: "at-most-three" | "over-three-under-six" | "over-six";
  accrualPeriod?: [string, string];
  isrExempt?: boolean;
  tssContributory?: boolean;
  paymentDueDate?: string;
  certificateRequired?: boolean;
  warnings?: "art-219-textual-tension"[];
};

export type Entitlement = ComponentDetails & (UnresolvedEntitlement | ZeroEntitlement | { state: "valued"; gross: string });

export type ComponentResult = ComponentDetails & (
  | UnresolvedEntitlement
  | (ZeroEntitlement & { balance: "0.00" })
  | { state: "due"; gross: string; balance: string }
  | { state: "partially-paid"; gross: string; applied: string; balance: string }
  | { state: "already-paid"; gross: string; paid: string; evidence: "itemized"; balance: "0.00" }
  | { state: "already-paid"; gross: string; paid: null; evidence: "full-coverage-attestation"; balance: "0.00" }
  | { state: "balance-unknown"; gross: string; balance: null; reason: PaymentReason }
);

export type TerminationAggregate =
  | { kind: "complete"; totalPending: string }
  | { kind: "partial"; subtotalPending: string; includedKeys: ComponentKey[]; unresolvedKeys: ComponentKey[] }
  | { kind: "unavailable"; unresolvedKeys: ComponentKey[] };

export type TerminationResult =
  | LaborInvalid
  | (Trace & { status: "unsupported"; reason: GlobalReason })
  | (Trace & {
    status: "ok";
    eligibility: "eligible-on-declared-facts";
    asOf: string;
    components: Record<ComponentKey, ComponentResult>;
    aggregate: TerminationAggregate;
  });
