import Link from "next/link";
import type { ReactNode } from "react";
import type { OfferComparison } from "@/domain/simulations/compare-offers";
import { cn } from "@/lib/cn";
import { formatDopPreview } from "@/lib/format/money";
import { christmasWarningMessages, unsupportedMessages } from "@/components/labor/labor-messages";
import type { UnsupportedReason } from "@/domain/labor/contracts";
import type { ChristmasWarning } from "@/domain/labor/annual-christmas";

const months = new Intl.DateTimeFormat("es-DO", { month: "long", year: "numeric", timeZone: "UTC" });
const amounts = new Intl.NumberFormat("es-DO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function monthLabel(month: string) {
  return months.format(new Date(`${month}-01T00:00:00Z`));
}

function displayAmount(amount: string | null) {
  return amount === null ? "N/D" : amounts.format(Number(amount));
}

type Row = { label: string; a: string; b: string; highlight?: boolean };

function ComparisonTable({ title, rows, id }: { title: string; rows: Row[]; id: string }) {
  return (
    <div role="region" aria-label={title} aria-describedby={id}
      tabIndex={0} className="mt-3 overflow-x-auto rounded-lg border border-line">
      <table className="w-full border-collapse text-left text-sm text-ink">
        <caption className="sr-only">{title}</caption>
        <thead className="bg-surface-subtle text-muted">
          <tr>
            <th scope="col" className="px-2 py-2 font-medium sm:px-3">Concepto</th>
            <th scope="col" className="px-2 py-2 text-right font-medium whitespace-nowrap sm:px-3">Oferta A</th>
            <th scope="col" className="px-2 py-2 text-right font-medium whitespace-nowrap sm:px-3">Oferta B</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(({ label, a, b, highlight }) => (
            <tr key={label} className={cn(highlight && "bg-brand-soft text-brand-soft-ink")}>
              <th scope="row" className={cn("px-2 py-2.5 font-medium sm:px-3", highlight && "font-semibold")}>{label}</th>
              <td className="px-2 py-2.5 text-right tabular-nums whitespace-nowrap sm:px-3">{a}</td>
              <td className="px-2 py-2.5 text-right tabular-nums whitespace-nowrap sm:px-3">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const cashRows = [
  { key: "gross", label: "Sueldo bruto ordinario" },
  { key: "net", label: "Sueldo neto ordinario" },
  { key: "netCashBenefit", label: "Beneficios netos en efectivo declarados" },
  { key: "expenses", label: "Gastos declarados" },
  { key: "available", label: "Efectivo disponible", highlight: true },
  { key: "nonCashBenefit", label: "Beneficios en especie" },
] as const;

function flowRows(a: OfferComparison["a"]["monthly"], b: OfferComparison["b"]["monthly"]): Row[] {
  return cashRows.map((row) => ({ ...row, a: displayAmount(a[row.key]), b: displayAmount(b[row.key]) }));
}

function AvailableCash({ title, period, a, b, delta, partial = false }: {
  title: string;
  period: string;
  a: string;
  b: string;
  delta: OfferComparison["deltas"]["monthly"];
  partial?: boolean;
}) {
  const amount = Number(delta.amount);
  const difference = `${amount > 0 ? "+" : ""}${formatDopPreview(amount)}`;
  const percent = delta.percent === null ? "N/D" : `${Number(delta.percent) > 0 ? "+" : ""}${delta.percent} %`;

  return (
    <div className="min-w-0 space-y-3 rounded-xl border border-line bg-surface-subtle p-3 sm:p-4">
      <div>
        <h4 className="font-semibold text-ink">{title}</h4>
        <p className="text-xs text-muted">{period}</p>
      </div>
      <dl className="grid grid-cols-2 gap-2 sm:gap-4">
        {[["Oferta A", a], ["Oferta B", b]].map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-0.5 font-semibold text-ink tabular-nums wrap-anywhere sm:text-lg">
              {formatDopPreview(Number(value))}
            </dd>
          </div>
        ))}
      </dl>
      <div className="space-y-1 border-t border-line pt-2 text-sm">
        <p className="text-muted">{partial ? "Diferencia del subtotal B − A" : "Diferencia B − A"}</p>
        <p className="font-semibold text-ink tabular-nums wrap-anywhere">{difference} ({percent})</p>
        {partial ? <p className="text-muted">Total de 12 meses y diferencia anual N/D.</p> : null}
      </div>
    </div>
  );
}

// L02-REV-M4: the D-01 warning accompanies every regalía amount; shared warnings are shown once.
function christmasWarnings(a: OfferComparison["a"], b: OfferComparison["b"]) {
  const byWarning = new Map<ChristmasWarning, string[]>();
  for (const [label, offer] of [["A", a], ["B", b]] as const) {
    if (offer.christmas.status !== "complete") continue;
    for (const warning of offer.christmas.warnings) byWarning.set(warning, [...(byWarning.get(warning) ?? []), label]);
  }
  return [...byWarning].map(([warning, offers]) => ({
    warning, offers: offers.length === 1 ? `oferta ${offers[0]}` : "ofertas A y B",
  }));
}

function christmasNote(offer: OfferComparison["a"], uiNote: string | null) {
  if (uiNote) return uiNote;
  if (offer.christmas.status !== "unavailable") return null;
  return unsupportedMessages[offer.christmas.reason as UnsupportedReason] ?? "La regalía no está disponible para esta oferta.";
}

export function OfferResults({ result, modalities, referenceMonth, feedback, action, christmasNotes = [null, null] }: {
  result: OfferComparison | null;
  christmasNotes?: [string | null, string | null];
  modalities: [string, string];
  referenceMonth: string;
  feedback: string;
  action: ReactNode;
}) {
  const partial = result ? result.a.coveredMonths.length < 12 : false;
  const firstMonth = result ? monthLabel(result.a.coveredMonths[0] ?? result.a.period.from) : "";
  const lastMonth = result ? monthLabel(result.a.coveredMonths.at(-1) ?? result.a.period.from) : "";
  const coveredRange = firstMonth === lastMonth ? firstMonth : `${firstMonth} a ${lastMonth}`;

  return (
    <section aria-labelledby="ofertas-resultados" className={result ? "space-y-5" : "rounded-2xl border border-line bg-surface p-4 sm:p-5"}>
      <h2 id="ofertas-resultados" className={cn("font-semibold text-ink", result ? "text-xl" : "text-lg")}>Resultados</h2>
      <div role={result ? "region" : undefined} aria-labelledby={result ? "ofertas-efectivo" : undefined}
        className={result ? "space-y-3 rounded-2xl border border-line bg-surface p-4 sm:p-5" : undefined}>
        {result ? (
          <>
            <h3 id="ofertas-efectivo" className="text-lg font-semibold text-ink">Efectivo disponible</h3>
            <div className="grid gap-3 md:grid-cols-2">
              <AvailableCash title="Mes seleccionado" period={monthLabel(referenceMonth)}
                a={result.a.monthly.available} b={result.b.monthly.available} delta={result.deltas.monthly} />
              <AvailableCash title={partial ? "Subtotal cubierto" : "Total anual"}
                period={partial ? `${coveredRange} · ${result.a.coveredMonths.length} de 12 meses` : coveredRange}
                a={result.a.horizonCash.available} b={result.b.horizonCash.available} delta={result.deltas.horizon} partial={partial} />
            </div>
            <p className="text-xs text-muted">N/D significa no disponible. El porcentaje requiere que el efectivo de A sea positivo.</p>
          </>
        ) : <p className="mt-2 text-sm text-muted">{feedback}</p>}
        {action}
      </div>
      {result ? <OfferBreakdown result={result} modalities={modalities} partial={partial} firstMonth={firstMonth} lastMonth={lastMonth}
        christmasNotes={[christmasNote(result.a, christmasNotes[0]), christmasNote(result.b, christmasNotes[1])]} /> : null}
    </section>
  );
}

function OfferBreakdown({ result: { a, b }, modalities, partial, firstMonth, lastMonth, christmasNotes }: {
  result: OfferComparison;
  christmasNotes: [string | null, string | null];
  modalities: [string, string];
  partial: boolean;
  firstMonth: string;
  lastMonth: string;
}) {
  const horizonTitle = partial ? "Subtotal de meses cubiertos" : "Comparación anual";
  const hasBonus = a.possibleNetBonus !== "0.00" || b.possibleNetBonus !== "0.00";
  const christmasRequested = a.christmas.status !== "not-requested" || b.christmas.status !== "not-requested";

  return (
    <>
      <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <h3 className="text-lg font-semibold text-ink">Comparación mensual</h3>
        <p id="ofertas-mes-nota" className="mt-1 text-sm text-muted">
          Importes en pesos dominicanos (RD$). Desliza la tabla si hace falta para ver ambas ofertas.
        </p>
        <ComparisonTable title="Importes mensuales por oferta" id="ofertas-mes-nota" rows={[
          { label: "Modalidad", a: modalities[0], b: modalities[1] },
          ...flowRows(a.monthly, b.monthly),
          { label: "Efectivo por hora de trabajo", a: displayAmount(a.hourly.work), b: displayAmount(b.hourly.work) },
          { label: "Efectivo por hora con traslado", a: displayAmount(a.hourly.withCommute), b: displayAmount(b.hourly.withCommute) },
        ]} />
        <p className="mt-3 text-sm text-muted">
          Las horas semanales se convierten a un promedio mensual de 52 ÷ 12 semanas. El traslado solo se incorpora en su propia fila si declaras sus horas.
        </p>
      </div>
      <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <h3 className="text-lg font-semibold text-ink">{horizonTitle}</h3>
        <p id="ofertas-anual-nota" className="mt-1 text-sm text-muted">
          {monthLabel(a.period.from)} a {monthLabel(a.period.through)} · {a.coveredMonths.length} de 12 meses cubiertos · Importes en RD$.
        </p>
        {partial ? (
          <p className="mt-2 text-sm text-ink">
            {firstMonth === lastMonth
              ? `Solo se incluyen importes de ${firstMonth}.`
              : `Se incluyen importes de ${firstMonth} a ${lastMonth}.`}
          </p>
        ) : null}
        <ComparisonTable title={horizonTitle} id="ofertas-anual-nota" rows={[
          ...flowRows(a.horizonCash, b.horizonCash),
          { label: "Regalía pascual", a: displayAmount(a.christmasPay), b: displayAmount(b.christmasPay) },
          ...(christmasRequested ? [{
            label: "Efectivo disponible con regalía", a: displayAmount(a.availableWithChristmas), b: displayAmount(b.availableWithChristmas),
          }] : []),
        ]} />
        <p className="mt-3 text-sm text-muted">
          El efectivo disponible suma el sueldo neto y los beneficios netos en efectivo declarados, y resta los gastos una vez.
          La regalía se muestra solo si la confirmas en los detalles de cada oferta, para el año calendario 2026. Se calcula con el sueldo de esa oferta, es exenta de ISR y no cambia el neto mensual.
        </p>
        {christmasWarnings(a, b).map(({ warning, offers }) => (
          <p key={warning} className="mt-2 rounded-lg border border-line p-3 text-sm text-ink">
            <span className="font-medium">Advertencia sobre la regalía ({offers}): </span>{christmasWarningMessages[warning]}
          </p>
        ))}
        {christmasNotes.some(Boolean) ? (
          <ul className="mt-2 space-y-1 text-sm text-ink">
            {christmasNotes.map((note, index) => note ? <li key={index}>Regalía de la oferta {index === 0 ? "A" : "B"} N/D: {note}</li> : null)}
          </ul>
        ) : null}
      </div>
      {hasBonus ? (
        <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
          <h3 className="text-lg font-semibold text-ink">Escenario con bono</h3>
          <p id="ofertas-bono-nota" className="mt-1 text-sm text-muted">
            El bono es un posible pago único. El escenario suma su monto neto al efectivo disponible solo para un horizonte completo.
            Importes en RD$.
          </p>
          <ComparisonTable title="Escenario con bono" id="ofertas-bono-nota" rows={[
            { label: "Bono neto posible declarado", a: displayAmount(a.possibleNetBonus), b: displayAmount(b.possibleNetBonus) },
            { label: "Efectivo si cobras el bono", a: displayAmount(a.withPossibleBonus), b: displayAmount(b.withPossibleBonus) },
          ]} />
        </div>
      ) : null}
      <p className="text-sm text-muted">
        La estimación ordinaria aplica las reglas de cada mes. Consulta la{" "}
        <Link href="/metodologia" className="font-medium text-brand underline underline-offset-2">metodología y las fuentes de nómina</Link>.
      </p>
    </>
  );
}
