"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { CalculatorLayout } from "@/components/calculators/CalculatorLayout";
import { Button } from "@/components/ui/Button";
import { calculateProfitSharing } from "@/domain/labor/profit-sharing";
import { getCurrentRdCivilDate } from "@/lib/format/date";
import { formatDopPreview } from "@/lib/format/money";
import { focusL04Field, L04Field, L04Select, L04Tri } from "./L04Fields";
import { deriveProfitSharing, emptyProfitDraft, parseCompanyAmount, profitBasisForDraft, profitFieldForIssue, type ProfitDraft } from "./profit-sharing-form";

const relationshipChoices = [["unknown", "Sin confirmar"], ["ended", "Terminó"], ["ongoing-at-close", "Vigente al 31 de diciembre de 2026"]] as const;
const employerChoices = [
  ["unknown", "Sin confirmar"], ["other-private", "Otra empresa privada con fines de lucro"],
  ["agricultural", "Empresa agrícola"], ["startup-sector", "Agroindustrial, industrial, forestal o minera"],
  ["free-zone", "Zona franca"], ["outside-scope", "Régimen público, especial o sin fines de lucro"],
] as const;
const knowledgeChoices = [["unknown", "No tengo los datos"], ["confirmed", "Tengo datos confirmados"]] as const;
const messages: Record<string, string> = {
  "fiscal-close-unconfirmed": "El ejercicio todavía no está confirmado como cerrado para este cálculo.",
  "eligibility-unknown": "Faltan datos para verificar la elegibilidad.",
  "continuity-scope": "El historial discontinuo queda fuera de cobertura.",
  "employer-scope": "El tipo de empresa, su período de operaciones o su régimen queda fuera de cobertura.",
  "contract-scope": "La estimación cubre contratos por tiempo indefinido confirmados.",
  "exempt-free-zone": "Las zonas francas están exceptuadas por el artículo 226.",
  "exempt-agricultural-capital": "La empresa agrícola está exceptuada por el límite de capital del artículo 226.",
  "exempt-startup": "La empresa está exceptuada durante sus primeros tres años de operaciones.",
  "agreement-scope": "La participación pactada por convenio requiere otra evaluación.",
  "date-convention-edge": "La antigüedad cruza una fecha de aniversario ambigua.",
  "partial-exercise-38b": "El tope para una salida parcial con 1 a menos de 3 años queda N/D.",
  "earnings-scope": "La remuneración indicada queda fuera del tipo cubierto.",
  "earnings-unknown": "Falta el importe ordinario confirmado del período.",
  "no-positive-ordinary-earnings": "La base ordinaria confirmada no es positiva.",
  "profits-unknown": "Faltan los beneficios netos confirmados de la empresa.",
  "aggregate-unverified": "Faltan datos verificados del conjunto de trabajadores elegibles.",
  "payment-year-coverage": "N/D para el año de pago.",
};
const errorsByCode: Record<string, string> = {
  "no-fiscal-year-overlap": "El servicio debe coincidir con al menos un día del ejercicio 2026.",
  "date-order": "La fecha final precede a la inicial.",
  "actual-after-assessment": "La fecha confirmada está en el futuro.",
  "aggregate-subject-mismatch": "El tope de la empresa difiere del tope calculado.",
  "aggregate-below-individual": "La suma de topes es inferior al tope individual.",
  "aggregate-count-mismatch": "La cantidad de trabajadores contradice la suma de topes.",
  "aggregate-period-or-unit": "El registro debe incluirte una sola vez en la misma empresa y ejercicio.",
  "payment-date-with-no-profit": "Una fecha de pago contradice la ausencia confirmada de beneficio distribuible.",
  "payment-date-invalid": "El pago efectivo debe ser posterior al cierre y hasta hoy.",
  "profit-record-date": "El registro debe ser del cierre o posterior, sin superar la fecha de hoy.",
  "aggregate-record-date": "El registro debe ser del cierre o posterior, sin superar la fecha de hoy.",
};
const subscribe = () => () => {};
const serverDate = () => "";
const aggregateFields = new Set(["sumOfCaps", "subjectCap", "count", "aggregateRecord"]);
type ProfitResult = ReturnType<typeof calculateProfitSharing>;
type Success = Extract<ProfitResult, { status: "ok" }>;
type MoneyLine = Success["gross"];
type DisplayResult = ProfitResult | { status: "invalid-aggregate"; cap: Success["cap"] };

function financialAmount(line: MoneyLine | undefined) {
  if (!line || !("amount" in line)) return "N/D";
  return formatDopPreview(Number(line.amount));
}

function detail(line: MoneyLine) {
  if (line.state === "confirmed-zero") return "Cero confirmado. La empresa no tuvo beneficio distribuible.";
  if (line.state === "calculated") return line.roundedToZero ? "Importe redondeado a cero." : "";
  return messages[line.reason] ?? "Importe pendiente de verificar.";
}

export function ProfitSharingCalculator() {
  const today = useSyncExternalStore(subscribe, getCurrentRdCivilDate, serverDate);
  const [draft, setDraft] = useState(emptyProfitDraft);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<DisplayResult | null>(null);
  const [attempted, setAttempted] = useState(false);
  const basis = profitBasisForDraft(draft, today);
  const parsedProfit = draft.profitMode === "confirmed" ? parseCompanyAmount(draft.profitAmount, true).amount : null;
  const needsAggregate = parsedProfit !== null && parsedProfit !== "0.00" && !parsedProfit.startsWith("-");
  const industrial = draft.employerKind === "startup-sector" || draft.employerKind === "agricultural";

  function change(values: Partial<ProfitDraft>) {
    setDraft((previous) => ({ ...previous, ...values }));
    setErrors({});
    setResult(null);
    setAttempted(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const asOf = getCurrentRdCivilDate();
    const prepared = deriveProfitSharing(draft, asOf);
    const next = prepared.input && calculateProfitSharing(prepared.input);
    const nextErrors = { ...prepared.errors };
    if (next?.status === "invalid") {
      for (const issue of next.issues) {
        const field = profitFieldForIssue(issue.path ?? "");
        if (field) nextErrors[field] = errorsByCode[issue.code] ?? "Revisa este dato.";
      }
    } else if (next?.status === "unknown" && next.path) {
      nextErrors[profitFieldForIssue(next.path)] = messages[next.reason] ?? "Confirma este dato.";
    }
    const hasOnlyAggregateErrors = !prepared.input && Object.keys(nextErrors).length > 0
      && Object.keys(nextErrors).every((key) => aggregateFields.has(key));
    // An invalid company aggregate cannot authorize a distribution. The cap has its own evidence.
    const capInput = hasOnlyAggregateErrors && deriveProfitSharing({ ...draft, aggregateMode: "unknown" }, asOf).input;
    const capOnly = capInput && calculateProfitSharing(capInput);
    setErrors(nextErrors);
    setResult(capOnly && capOnly.status === "ok"
      ? { status: "invalid-aggregate", cap: capOnly.cap }
      : next);
    setAttempted(true);
    requestAnimationFrame(() => focusL04Field(Object.keys(nextErrors)[0]));
  }

  function text(key: "hire" | "exit" | "operationsStart" | "capital" | "wages" | "profitAmount" | "profitRecord" | "sumOfCaps" | "subjectCap" | "count" | "aggregateRecord" | "paymentDate",
    label: string, options: { type?: "date"; help?: string } = {}) {
    return <L04Field name={key} label={label} value={draft[key]} error={errors[key]} {...options}
      onChange={(event) => change({
        [key]: event.target.value,
        ...(key === "hire" || key === "exit" ? { wages: "", ordinaryFixed: "unknown" } : {}),
        ...(key === "profitAmount" ? { profitFinal: "unknown", aggregateMode: "unknown", censusComplete: "unknown", sameEmployer: "unknown", includedOnce: "unknown" } : {}),
        ...(key === "sumOfCaps" || key === "subjectCap" || key === "count" || key === "aggregateRecord" ? { censusComplete: "unknown" } : {}),
      })} />;
  }

  function tri(key: "continuous" | "covered" | "infotep" | "solelyAgricultural" | "contraryAgreement" | "ordinaryFixed" | "profitFinal" | "censusComplete" | "sameEmployer" | "includedOnce", label: string) {
    return <L04Tri name={key} label={label} value={draft[key]} onChange={(value) => change({ [key]: value })} error={errors[key]} />;
  }

  const cap = result && "cap" in result ? result.cap : undefined;

  return <CalculatorLayout form={
    <form onSubmit={submit} noValidate className="min-w-0 space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-6">
      <h2 className="text-lg font-semibold">Tope legal máximo individual</h2>
      <p className="text-sm text-muted">Puedes calcular el tope sin datos de utilidades de la empresa.</p>
      <L04Select name="contract" label="Tipo de empleo" value={draft.contract} choices={[
        ["unknown", "Sin confirmar"], ["indefinite", "Por tiempo indefinido"], ["fixed-term", "Por tiempo fijo o por obra"],
        ["disputed", "En disputa"], ["outside-scope", "Régimen especial o público"],
      ]} onChange={(contract) => change({ contract })} error={errors.contract} />
      {text("hire", "Primer día de servicio", { type: "date" })}
      <L04Select name="relationship" label="Situación laboral para el ejercicio" value={draft.relationship} choices={relationshipChoices}
        onChange={(relationship) => change({ relationship, wages: "", ordinaryFixed: "unknown" })} error={errors.relationship} />
      {draft.relationship === "ended" && text("exit", "Último día de servicio", { type: "date" })}
      {tri("continuous", "¿El servicio fue continuo?")}
      <L04Select name="employerKind" label="Tipo de empresa" value={draft.employerKind} choices={employerChoices}
        onChange={(employerKind) => change({ employerKind, covered: "unknown", infotep: "unknown", solelyAgricultural: "unknown", contraryAgreement: "unknown" })} error={errors.employerKind} />
      {(industrial || draft.employerKind === "other-private") && <>
        {tri("covered", "¿Confirmas que aplica el Código de Trabajo y que no hay otro régimen especial?")}
        {tri("infotep", "¿El trabajador está cubierto por la retención de INFOTEP sobre bonificaciones?")}
      </>}
      {industrial && <>
        {text("operationsStart", "Fecha de inicio de operaciones", { type: "date" })}
        {tri("contraryAgreement", "¿La empresa pactó participación durante sus primeros tres años?")}
      </>}
      {draft.employerKind === "agricultural" && <>
        {tri("solelyAgricultural", "¿La empresa se dedica exclusivamente a la agricultura?")}
        {text("capital", "Capital de la empresa según el ejercicio (RD$)")}
      </>}
      {basis && "rule" in basis && <>
        {text("wages", basis.basis === "december" ? "Salario ordinario devengado en diciembre completo (RD$)" : "Total de salarios ordinarios del período (RD$)",
          { help: `${basis.from} al ${basis.through}. Excluye bonificación y horas extra.` })}
        {tri("ordinaryFixed", "¿Confirmas que corresponden a salario ordinario fijo devengado en todo el período indicado?")}
      </>}
      <div className="space-y-3 border-t border-line pt-3">
        <L04Select name="profitMode" label="Beneficios netos del ejercicio" value={draft.profitMode} choices={knowledgeChoices}
          onChange={(profitMode) => change({ profitMode, profitFinal: "unknown", aggregateMode: "unknown", censusComplete: "unknown", paymentDate: "" })} />
        {draft.profitMode === "confirmed" && <>
          {text("profitAmount", "Beneficios netos según el artículo 227 (RD$)", { help: "Usa 0 para ausencia confirmada de beneficios y un valor negativo para pérdida confirmada." })}
          {text("profitRecord", "Fecha del registro de beneficios", { type: "date" })}
          {tri("profitFinal", "¿El registro es definitivo y corresponde a esta misma empresa y al ejercicio 2026?")}
          {needsAggregate && <L04Select name="aggregateMode" label="Datos de distribución de la empresa"
            value={draft.aggregateMode} choices={knowledgeChoices} onChange={(aggregateMode) => change({ aggregateMode, censusComplete: "unknown", sameEmployer: "unknown", includedOnce: "unknown" })} error={errors.aggregateMode} />}
          {needsAggregate && draft.aggregateMode === "confirmed" && <>
            {text("aggregateRecord", "Fecha del registro de topes", { type: "date" })}
            {text("subjectCap", "Tu tope según el registro de la empresa (RD$)")}
            {text("sumOfCaps", "Suma de topes individuales (RD$)")}
            {text("count", "Cantidad de trabajadores con tope positivo")}
            {tri("censusComplete", "¿El registro incluye a todos los trabajadores elegibles, incluidas las salidas, con topes al centavo?")}
            {tri("sameEmployer", "¿Los topes corresponden a esta empresa y al mismo ejercicio 2026?")}
            {tri("includedOnce", "¿Tu tope se incluyó exactamente una vez?")}
          </>}
          {text("paymentDate", "Fecha de pago efectivo, si la conoces", { type: "date" })}
        </>}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="submit">Estimar bonificación</Button>
        <Button variant="secondary" type="button" onClick={() => change(emptyProfitDraft)}>Restablecer</Button>
      </div>
    </form>
  } result={
    <section role="status" className="min-w-0 space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-6" aria-label="Resultado de bonificación">
      <h2 className="text-lg font-semibold">Participación en los beneficios de 2026</h2>
      {result?.status === "ok" ? <>
        <dl className="grid gap-3 text-sm">
          {([["Tope legal máximo individual", result.cap], ["Bonificación bruta estimada", result.gross],
            ["Retención estimada INFOTEP · 0.5 %", result.infotep], ["ISR", result.isr], ["Monto neto", result.net]] as const).map(([label, line]) => (
            <div key={label}><dt className="font-medium">{label}</dt>
              <dd className="break-words text-lg font-semibold tabular-nums">{financialAmount(line)}</dd>
              <dd className="text-muted">{detail(line)}</dd></div>
          ))}
        </dl>
        <p className="text-sm text-muted">Ventana legal de pago del 31 de marzo al 30 de abril de 2027.{result.paymentOutsideWindow ? " La fecha de pago indicada queda fuera de esa ventana." : ""}</p>
        <p className="text-sm text-muted">El tope limita la participación. La distribución individual se redondea al centavo y puede dejar diferencias en la suma de toda la empresa.</p>
      </> : <>
        {cap && <p>Tope legal máximo individual <strong>{financialAmount(cap)}</strong></p>}
        <p className="text-muted">{result && "reason" in result ? messages[result.reason] ?? "El importe queda N/D."
          : attempted ? "Hay datos por corregir." : "Completa los datos de empleo y empresa para estimar el tope."}</p>
      </>}
    </section>
  } />;
}
