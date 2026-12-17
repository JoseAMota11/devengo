"use client";

import { useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { invalid } from "@/domain/labor/contracts";
import { calculateTermination } from "@/domain/labor/termination";
import type { ComponentKey } from "@/domain/labor/termination-input";
import type { TerminationResult } from "@/domain/labor/termination-result";
import { laborParameters } from "@/domain/regulations/labor-rules";
import { getCurrentRdCivilDate } from "@/lib/format/date";
import { readDate, retainDrafts, type DateDraft } from "./christmas-form";
import {
  TerminationChristmasFields, TerminationEligibilityFields, TerminationNoticeFields, TerminationVacationFields,
} from "./TerminationFields";
import { TerminationPayments } from "./TerminationPayments";
import { TerminationResults, terminationIssueText } from "./TerminationResults";
import {
  attachPayments, deriveTerminationInput, initialTerminationDraft, terminationEarningsTemplate, terminationIssueFields,
  type AccrualDraft, type DateKey, type FormErrors, type PaymentDraft, type PaymentDrafts, type TerminationDraft,
} from "./termination-form";

type State = {
  draft: TerminationDraft;
  payments: PaymentDrafts;
  result: TerminationResult | null;
  preview: Extract<TerminationResult, { status: "ok" }> | null;
  errors: FormErrors;
  edited: boolean;
};

const initialState: State = { draft: initialTerminationDraft, payments: {}, result: null, preview: null, errors: {}, edited: false };

export function TerminationCalculator() {
  const [state, setState] = useState(initialState);
  const [fill, setFill] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const sequence = useRef(0);
  const reserveId = () => `line-${++sequence.current}`;

  useLayoutEffect(() => {
    if (!Object.keys(state.errors).length) return;
    form.current?.querySelectorAll("details").forEach(section => {
      if (section.querySelector('[aria-invalid="true"]')) section.open = true;
    });
  }, [state.errors]);

  function edit(update: (draft: TerminationDraft) => TerminationDraft) {
    setState(current => {
      const draft = update(current.draft);
      if (draft === current.draft) return current;
      return { ...initialState, draft, edited: current.edited || current.result !== null };
    });
  }

  function updateDate(key: DateKey, update: (value: DateDraft) => DateDraft) {
    edit(draft => {
      const value = update(draft.dates[key]);
      if (value === draft.dates[key]) return draft;
      const dates = { ...draft.dates, [key]: value };
      if (key === "startDate" && !value.incomplete && value.raw !== draft.dates.startDate.raw) {
        return { ...draft, dates, rows: {}, accruals: [], historical: "unknown" };
      }
      if (key === "endDate" && readDate(value).state !== "invalid") {
        return { ...draft, dates, rows: retainDrafts(draft.rows, terminationEarningsTemplate(dates)) };
      }
      return { ...draft, dates };
    });
  }

  function updatePeriod(group: "ranges" | "accruals", id: string, field: "from" | "to", update: (value: DateDraft) => DateDraft) {
    edit(draft => {
      const period = draft[group].find(period => period.id === id);
      if (!period) return draft;
      const value = update(period[field]);
      if (value === period[field]) return draft;
      return { ...draft, [group]: draft[group].map(period => period.id === id ? { ...period, [field]: value } : period) };
    });
  }

  function updateAccrual(id: string, patch: Partial<AccrualDraft>) {
    edit(draft => ({ ...draft, accruals: draft.accruals.map(period => period.id === id ? { ...period, ...patch } : period) }));
  }

  function updatePayment(key: ComponentKey, update: (current: PaymentDraft) => PaymentDraft) {
    setState(current => {
      const previous = current.payments[key] ?? { state: "unknown", credits: [] };
      const next = update(previous);
      if (next === previous) return current;
      return {
        ...current, payments: { ...current.payments, [key]: next }, result: null, edited: true, errors: {},
      };
    });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors: FormErrors = {};
    const input = deriveTerminationInput(state.draft, errors);
    const today = getCurrentRdCivilDate();
    const preview = input ? calculateTermination(input, today) : null;
    let submitted = input;
    let result: TerminationResult | null = preview;
    if (input && preview?.status === "ok" && Object.keys(state.payments).length) {
      const paymentErrors: FormErrors = {};
      submitted = attachPayments(input, state.payments, paymentErrors);
      Object.assign(errors, paymentErrors);
      result = submitted ? calculateTermination(submitted, today) : null;
    }

    if (submitted && result) {
      const issues = result.status === "invalid" ? result.issues : result.status === "ok"
        ? Object.values(result.components).flatMap(line => line.state === "invalid" ? line.issues : []) : [];
      for (const issue of issues) {
        for (const field of terminationIssueFields(issue, submitted)) errors[field] ??= terminationIssueText(issue);
      }
    }
    result ??= invalid(Object.entries(errors).map(([path, message]) => ({ code: "form-input", path, message })));
    setState({ ...state, result, preview: preview?.status === "ok" ? preview : null, errors, edited: false });
    // Keep keyboard focus in the form so the next correction or payment entry is reachable.
  }

  const fields = { draft: state.draft, errors: state.errors,
    change: (patch: Partial<TerminationDraft>) => edit(draft => ({ ...draft, ...patch })) };

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] lg:items-start lg:gap-8">
      <form ref={form} className="min-w-0 space-y-4" onSubmit={submit} noValidate>
        <TerminationEligibilityFields {...fields} updateDate={updateDate} historicCutoff={laborParameters.historicalSettlementCutoff} />
        <TerminationNoticeFields {...fields} />
        <TerminationVacationFields {...fields} reserveId={reserveId} updatePeriod={updatePeriod} updateAccrual={updateAccrual} />
        <TerminationChristmasFields {...fields} fill={fill} setFill={setFill} />
        {state.preview && <TerminationPayments components={state.preview.components} drafts={state.payments}
          errors={state.errors} change={updatePayment} reserveId={reserveId} />}
        <div className="flex flex-wrap gap-2">
          <Button type="submit" variant="primary">Calcular prestaciones</Button>
          <Button onClick={() => { setState(initialState); setFill(""); }}>Limpiar datos</Button>
        </div>
        {state.edited && <p className="text-xs text-muted">Vuelve a calcular después de cambiar los datos.</p>}
      </form>
      <TerminationResults result={state.result} edited={state.edited} hasFieldErrors={Object.keys(state.errors).length > 0} />
    </div>
  );
}
