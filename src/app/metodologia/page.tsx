import type { Metadata } from "next";
import Link from "next/link";
import { FiscalDecimal } from "@/domain/money";
import { MAX_PAYROLL_AMOUNT } from "@/domain/payroll/contracts";
import { payrollCoverage } from "@/domain/payroll/coverage";
import { contributionCaps, contributionRates, isr2026 } from "@/domain/regulations/payroll-rules";
import { payrollSources } from "@/domain/regulations/payroll-sources";
import { formatDopPreview } from "@/lib/format/money";

export const metadata: Metadata = {
  title: "Metodología de nómina",
  description: "Cobertura, supuestos, fórmulas y fuentes oficiales de la estimación de nómina de Devengo.",
};

const percent = new Intl.NumberFormat("es-DO", { style: "percent", maximumFractionDigits: 2 });
const monthName = new Intl.DateTimeFormat("es-DO", { month: "long", timeZone: "UTC" });
const cell = "border-b border-line px-2 py-2 text-left sm:px-3";
const annualExemption = isr2026.brackets[0].through;

function dop(amount: string) {
  return formatDopPreview(Number(amount));
}

export default function MetodologiaPage() {
  return (
    <article className="mx-auto max-w-[880px] space-y-8 px-4 py-8 text-ink sm:px-6 lg:px-8 lg:py-12">
      <header className="space-y-2">
        <h1 className="text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold tracking-[-0.03em]">Metodología de nómina</h1>
        <p className="text-muted">Estimaciones en pesos dominicanos para meses de enero a diciembre de 2026.</p>
      </header>

      <section aria-labelledby="alcance" className="space-y-3">
        <h2 id="alcance" className="text-xl font-semibold">Cobertura y supuestos</h2>
        <p>La estimación supone residencia o domicilio fiscal en República Dominicana, un empleador, un mes completo de trabajo, sueldo fijo monetario y afiliación al Régimen Contributivo.</p>
        <p>El modo estándar admite un mínimo sectorial desconocido. Si declaras un mínimo, se usa como piso del sueldo base y, en el inverso, como límite inferior de búsqueda. Devengo no verifica su validez ni calcula prorrateos, dispensas o ajustes del mínimo.</p>
        <p>La nómina integral de 2027 queda fuera de cobertura. Cero es un caso matemático de referencia. El límite técnico es {dop(MAX_PAYROLL_AMOUNT)} de bruto mensual.</p>
      </section>

      <section aria-labelledby="calculo" className="space-y-3">
        <h2 id="calculo" className="text-xl font-semibold">Bruto a neto y neto a bruto</h2>
        <p>La tasa del trabajador para pensiones (AFP) es {percent.format(Number(contributionRates.afp.rate))} y para el Seguro Familiar de Salud (SFS) es {percent.format(Number(contributionRates.sfs.rate))}. Cada aporte aplica su tasa a la menor cifra entre la base cotizable y su propio tope.</p>
        <table className="w-full border-collapse text-sm">
          <caption className="pb-2 text-left font-medium">Topes mensuales de cotización en 2026</caption>
          <thead className="bg-surface-subtle">
            <tr>
              <th scope="col" className={cell}>Vigencia cubierta</th>
              <th scope="col" className={cell}>AFP</th>
              <th scope="col" className={cell}>SFS</th>
            </tr>
          </thead>
          <tbody>
            {contributionCaps.map(({ id, period, afpCap, sfsCap }) => {
              const from = period.from < payrollCoverage.from ? payrollCoverage.from : period.from;
              const month = monthName.format(new Date(from));
              return (
                <tr key={id}>
                  <td className={cell}>{period.untilExclusive ? month : `${month} a diciembre`}</td>
                  <td className={cell}>{dop(afpCap)}</td>
                  <td className={cell}>{dop(sfsCap)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Suma el sueldo fijo y las comisiones salariales para obtener la base cotizable. Aplica cada tope y tasa. Redondea AFP y SFS por separado.</li>
          <li>Suma al sueldo las comisiones, las horas extra pagadas y los incentivos de desempeño admitidos. Resta los aportes de AFP y SFS ya redondeados para obtener la base mensual del ISR.</li>
          <li>Multiplica la base mensual por 12. En el tramo aplicable, suma el monto fijo y la tasa marginal sobre el excedente del ancla. Divide el impuesto entre 12 y redondea el ISR mensual.</li>
          <li>Resta AFP, SFS, ISR y, cuando aplique, la cuota sindical autorizada del total de ingresos brutos del mes.</li>
        </ol>
        <p>Devengo redondea cada aporte y el ISR mensual al centavo más cercano. Un empate de medio centavo se redondea hacia arriba. El cálculo conserva la precisión de los pasos intermedios del ISR. El volante de pago puede usar otra convención.</p>
        <p>El inverso usa sueldo fijo ordinario. Busca el bruto mínimo al centavo que alcanza el neto objetivo con la convención de Devengo. El neto resultante puede superar el objetivo por el redondeo y los límites de tramo.</p>
      </section>

      <section aria-labelledby="isr" className="space-y-3">
        <h2 id="isr" className="text-xl font-semibold">Escala ISR 2026</h2>
        <p>La exención es de {dop(annualExemption)} al año, equivalente a {dop(new FiscalDecimal(annualExemption).div(12).toFixed(2))} al mes de base imponible tras AFP y SFS. Los límites de cada tramo son inclusivos.</p>
        <table className="w-full border-collapse text-sm">
          <caption className="pb-2 text-left font-medium">Tramos de la base imponible anual</caption>
          <thead className="bg-surface-subtle">
            <tr>
              <th scope="col" className={cell}>Base anual</th>
              <th scope="col" className={cell}>Tasa</th>
              <th scope="col" className={cell}>Monto fijo</th>
              <th scope="col" className={cell}>Excedente sobre</th>
            </tr>
          </thead>
          <tbody>
            {isr2026.brackets.map(({ from, through, fixed, rate, excessOver }) => (
              <tr key={from} className="align-top">
                <th scope="row" className={`${cell} font-medium`}>
                  {excessOver === null ? `Hasta ${dop(through)}` : (
                    <>Desde {dop(from)}<br />{through === null ? "en adelante" : `hasta ${dop(through)}`}</>
                  )}
                </th>
                <td className={cell}>{percent.format(Number(rate))}</td>
                <td className={cell}>{dop(fixed)}</td>
                <td className={cell}>{excessOver === null ? "No aplica" : dop(excessOver)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3 className="font-semibold">Ejemplo con RD$ 50,000.00 de sueldo fijo en febrero</h3>
        <p>Con ese sueldo y sin partidas adicionales, AFP es RD$ 1,435.00 y SFS es RD$ 1,520.00. La base mensual queda en RD$ 47,045.00 y la anual en RD$ 564,540.00.</p>
        <p>El ISR mensual se obtiene con (RD$ 564,540.00 − {dop(isr2026.brackets[1].excessOver)}) × {percent.format(Number(isr2026.brackets[1].rate))} ÷ 12. Da RD$ 1,853.999875 antes de redondear y RD$ 1,854.00 al centavo. El neto es RD$ 45,191.00.</p>
      </section>

      <section aria-labelledby="partidas" className="space-y-3">
        <h2 id="partidas" className="text-xl font-semibold">Ingresos y descuentos adicionales</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Las comisiones salariales pagadas por el empleador en el mes integran las bases de AFP, SFS e ISR.</li>
          <li>Las horas extra efectivamente trabajadas, liquidadas y pagadas se suman al ingreso gravado por ISR y quedan fuera de las bases de AFP y SFS. El importe debe incluir el recargo calculado por el empleador.</li>
          <li>El incentivo monetario de desempeño pagado en el mes y declarado en Otras remuneraciones se suma al ingreso gravado por ISR. Las bases de AFP y SFS quedan igual. Si el pago forma parte del sueldo o de una comisión, aplica el tratamiento de esa partida.</li>
          <li>La cuota sindical autorizada por escrito se resta del líquido después de los aportes e ISR. Si supera ese líquido, el cálculo devuelve un error.</li>
        </ul>
        <p>Los pagos fijos que encubren sueldo ordinario no califican para la exclusión de AFP y SFS. La <a className="font-medium text-brand-soft-ink underline underline-offset-4" href={payrollSources.S21.url}>Resolución CNSS 390-01</a> confirmó un ajuste de la TSS en un caso de pagos que el empleador no pudo acreditar como horas extra efectivas.</p>
        <p>Quedan fuera los aportes voluntarios AFP, descuentos sin clasificación, dependientes adicionales, beneficios en especie, gastos educativos, bonos genéricos, vacaciones y ajustes por varios empleadores.</p>
      </section>

      <section aria-labelledby="frecuencias-proyeccion" className="space-y-3">
        <h2 id="frecuencias-proyeccion" className="text-xl font-semibold">Equivalencias y proyección anual</h2>
        <p>Las equivalencias usan el importe mensual: mensual ÷ 2 para la quincena y mensual × 12 ÷ 52 para la semana a ritmo constante. Los pagos y las retenciones reales por cheque pueden diferir.</p>
        <p>La proyección suma meses de sueldo fijo con sus vigencias. Para un horizonte completo, el promedio semanal divide el neto acumulado entre 52. Si faltan reglas para algún mes, solo hay un subtotal de meses cubiertos. La proyección excluye partidas adicionales, salario de Navidad (regalía pascual) y el ajuste o declaración anual del ISR.</p>
      </section>

      <section aria-labelledby="fuentes" className="space-y-3">
        <h2 id="fuentes" className="text-xl font-semibold">Fuentes oficiales</h2>
        <p>Jurisdicción: República Dominicana. Consulta y verificación documental: 5 de diciembre de 2026.</p>
        <ul className="list-disc space-y-2 pl-5">
          {Object.entries(payrollSources).filter(([id]) => id !== "S13" && id !== "S14").map(([id, source]) => (
            <li key={id}>
              <a className="font-medium text-brand-soft-ink underline underline-offset-4" href={source.url}>
                {source.authority} · {source.title}
              </a>
              <span className="block text-sm text-muted">{source.section}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="privacidad" className="space-y-3">
        <h2 id="privacidad" className="text-xl font-semibold">Privacidad</h2>
        <p>Los cálculos se hacen en el navegador. Las entradas del formulario son temporales y se borran al recargar. Si eliges guardar una simulación, se conservan en este navegador las entradas y los supuestos para volver a calcularla.</p>
        <p>Las simulaciones guardadas no se sincronizan y pueden ser accesibles para quien use el mismo perfil. Puedes borrarlas desde Mis simulaciones.</p>
        <Link href="/mis-simulaciones" className="mr-4 inline-flex min-h-11 items-center font-medium text-brand-soft-ink underline underline-offset-4">
          Mis simulaciones
        </Link>
        <Link href="/calculadoras" className="inline-flex min-h-11 items-center font-medium text-brand-soft-ink underline underline-offset-4">
          Ver calculadoras y herramientas
        </Link>
      </section>
    </article>
  );
}
