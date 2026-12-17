import { DateInput } from "@/components/calculators/DateInput";
import { MoneyInput } from "@/components/calculators/MoneyInput";
import { Button } from "@/components/ui/Button";
import { InlineError } from "@/components/ui/InlineError";
import { terminationComponentKeys, type ComponentKey } from "@/domain/labor/termination-input";
import type { ComponentResult } from "@/domain/labor/termination-result";
import { TerminationSelect } from "./TerminationFields";
import { terminationLabels } from "./TerminationResults";
import { dateHandlers, newCredit, paymentField, type CreditDraft, type FormErrors, type PaymentDraft, type PaymentDrafts } from "./termination-form";

const paymentOptions = [
  ["unknown", "No sé o el pago no está desglosado"],
  ["none-paid", "No he recibido pagos de este derecho"],
  ["partially-paid", "Recibí un pago parcial"],
  ["fully-paid", "Confirmo que recibí el pago completo"],
] as const;
const unknownPayment: PaymentDraft = { state: "unknown", credits: [] };

export function TerminationPayments({ components, drafts, change, errors, reserveId }: {
  components: Record<ComponentKey, ComponentResult>; drafts: PaymentDrafts;
  change: (key: ComponentKey, update: (current: PaymentDraft) => PaymentDraft) => void;
  errors: FormErrors; reserveId: () => string;
}) {
  const payable = terminationComponentKeys.filter((key) => {
    const line = components[key];
    return "gross" in line && line.gross !== "0.00";
  });
  if (!payable.length) return null;

  return (
    <fieldset className="min-w-0 space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <legend className="px-1 text-base font-semibold text-ink">Pagos recibidos por componente</legend>
      <p className="text-sm leading-relaxed text-muted">Declara cada partida del comprobante una sola vez. Si el pago agrupa varios derechos
        o solo tienes el monto neto de vacaciones, elige «No sé».</p>
      {payable.map((key) => {
        const draft = drafts[key] ?? unknownPayment;
        const paymentClaim = draft.state === "partially-paid" || draft.state === "fully-paid";
        const updateCredit = (id: string, update: (line: CreditDraft) => CreditDraft) =>
          change(key, current => {
            const line = current.credits.find(credit => credit.id === id);
            if (!line) return current;
            const next = update(line);
            if (next === line) return current;
            return { ...current, credits: current.credits.map(credit => credit.id === id ? next : credit) };
          });

        return (
          <div key={key} className="space-y-3 rounded-xl border border-line p-3">
            <TerminationSelect id={`l03-payment-${key}`} label={terminationLabels[key]} value={draft.state}
              options={paymentOptions} error={errors[paymentField(key)]} onChange={state => {
                const line = state === "partially-paid" || state === "fully-paid" ? [newCredit(reserveId())] : [];
                change(key, () => ({ state, credits: line }));
              }} />
            {paymentClaim && <>
              {draft.credits.map((line, index) => {
                const id = `l03-credit-${key}-${index}`;
                const field = paymentField(key, line.id);
                const optionalGross = draft.state === "fully-paid" && draft.credits.length === 1;
                return (
                  <div key={line.id} className="min-w-0 space-y-2 border-t border-line pt-2">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <DateInput id={`${id}-date`} label={`Fecha de pago ${index + 1}`} error={errors[`${field}.receivedOn`]}
                        {...dateHandlers(line.receivedOn, update => updateCredit(line.id, current => {
                          const receivedOn = update(current.receivedOn);
                          return receivedOn === current.receivedOn ? current : { ...current, receivedOn, verified: false };
                        }))} />
                      <MoneyInput id={`${id}-amount`} label={`Importe bruto del pago ${index + 1}`} value={line.gross}
                        helperText={optionalGross ? "Déjalo vacío si confirmas el pago completo pero desconoces el monto." : undefined}
                        error={errors[`${field}.gross`]}
                        onValueChange={gross => updateCredit(line.id, current => ({ ...current, gross, verified: false }))} />
                    </div>
                    <label htmlFor={`${id}-verified`} className="flex min-h-11 items-center gap-2 text-sm">
                      <input type="checkbox" id={`${id}-verified`} checked={line.verified}
                        aria-invalid={errors[`${field}.verified`] ? true : undefined}
                        aria-describedby={errors[`${field}.verified`] ? `${id}-error` : undefined}
                        onChange={(event) => updateCredit(line.id, current => ({ ...current, verified: event.target.checked }))} />
                      Confirmo que recibí este pago, corresponde a este derecho y solo lo registré una vez.
                    </label>
                    <InlineError id={`${id}-error`} message={errors[`${field}.verified`]} />
                    {draft.credits.length > 1 && <Button size="sm" variant="ghost"
                      aria-label={`Quitar pago ${index + 1} de ${terminationLabels[key]}`}
                      onClick={() => change(key, current => ({ ...current, credits: current.credits.filter(({ id }) => id !== line.id) }))}>Quitar pago</Button>}
                  </div>
                );
              })}
              <Button size="sm" onClick={() => {
                const line = newCredit(reserveId());
                change(key, current => ({ ...current, credits: [...current.credits, line] }));
              }}>Añadir otro pago</Button>
            </>}
          </div>
        );
      })}
    </fieldset>
  );
}
