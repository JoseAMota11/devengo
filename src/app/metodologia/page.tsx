import type { Metadata } from "next";
import Link from "next/link";
import { FiscalDecimal } from "@/domain/money";
import { MAX_PAYROLL_AMOUNT } from "@/domain/payroll/contracts";
import { payrollCoverage } from "@/domain/payroll/coverage";
import { contributionCaps, contributionRates, isr2026 } from "@/domain/regulations/payroll-rules";
import { payrollSources } from "@/domain/regulations/payroll-sources";
import { laborParameters } from "@/domain/regulations/labor-rules";
import { laborSources } from "@/domain/regulations/labor-sources";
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
        <p>La proyección suma meses de sueldo fijo con sus vigencias. Para un horizonte completo, el promedio semanal divide el neto acumulado entre 52. Si faltan reglas para algún mes, solo hay un subtotal de meses cubiertos. La proyección ordinaria excluye partidas adicionales y el ajuste o declaración anual del ISR. En el año calendario 2026 puedes agregar la regalía pascual en una línea separada, derivada del mismo sueldo; no cambia la base mensual del ISR.</p>
      </section>

      <section aria-labelledby="laboral" className="space-y-3">
        <h2 id="laboral" className="text-xl font-semibold">Regalía pascual y vacaciones</h2>
        <p>Cubren 2026 y el régimen ordinario del Código de Trabajo. Las fechas son civiles: el ingreso es el primer día y la salida o la fecha de referencia, el último. La antigüedad se cuenta por aniversarios desde el ingreso. Si un aniversario cae en un día inexistente (por ejemplo, el 31 de un mes de 30 días), las fechas entre el ajuste al fin de mes y el desbordado al mes siguiente se consideran ambiguas y no muestran importe.</p>
        <h3 className="font-semibold">Regalía pascual</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>Es la duodécima parte del salario ordinario devengado en el año: suma de salarios ÷ {laborParameters.christmasDivisor}. Incluye comisiones ordinarias confirmadas; excluye horas extra y participación en los beneficios.</li>
          <li>Se aplica la duodécima parte completa, conforme a la Suprema Corte de Justicia. El texto del art. 219 y el art. 36 del Reglamento 258-93 conservan un tope de cinco salarios mínimos; esa tensión queda documentada.</li>
          <li>Los salarios reales y los pronosticados se registran por separado. La regalía devengada usa solo los reales; la anual suma el pronóstico de meses completos si cubre el año. Un mes sin dato no equivale a cero: se debe confirmar.</li>
          <li>El saldo considera los pagos recibidos. Si no se conocen, queda N/D. Se paga a más tardar el 20 de diciembre, también si el contrato terminó antes; con salida, el empleador entrega una constancia.</li>
          <li>Es exenta de ISR y no cotizable hasta la duodécima parte: el neto coincide con el importe. Quedan fuera el trabajo doméstico, los contratos por tiempo determinado, por obra o a destajo, los sectores con régimen propio y los incentivos no clasificados.</li>
        </ul>
        <h3 className="font-semibold">Vacaciones</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>Valor = días × remuneración mensual habitual ÷ {laborParameters.dailySalaryDivisor}. Nunca se usa el último pago parcial.</li>
          <li>Un período anual completo da {laborParameters.vacationDays.fromOneYear} días hasta cinco años y {laborParameters.vacationDays.overFiveYears} días después. El período que cierra exactamente a los cinco años queda sin importe hasta una decisión jurídica.</li>
          <li>Durante el empleo, el pago sustituye el salario del período y no se suma como ingreso. En la terminación es una compensación por vacaciones no disfrutadas.</li>
          <li>La proporción del primer año aplica en contratos por tiempo indefinido terminados por desahucio del empleador, si el servicio supera cinco meses: de 6 a 12 días. La proporción posterior al primer año se reconoce, pero no se calcula.</li>
          <li>Son gravadas por ISR y cotizables. Se calcula un solo período pendiente. Quedan fuera los regímenes especiales, la remuneración variable y los historiales desconocidos.</li>
        </ul>
        <p>Cada componente se redondea al centavo, mitad hacia arriba, y los totales suman los componentes mostrados. La paridad con la calculadora del Ministerio de Trabajo no se pudo verificar en vivo. Estimación; no es una determinación oficial.</p>
        <ul className="list-disc space-y-2 pl-5">
          {Object.entries(laborSources).map(([id, source]) => (
            <li key={id}>
              <a className="font-medium text-brand-soft-ink underline underline-offset-4" href={source.url}>
                {source.authority} · {source.title}
              </a>
              <span className="block text-sm text-muted">{source.section} · consulta {source.consultedOn}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="prestaciones" className="space-y-3">
        <h2 id="prestaciones" className="text-xl font-semibold">Prestaciones por desahucio del empleador</h2>
        <p>La estimación cubre 2026, con contrato por tiempo indefinido del sector privado no sectorizado. Las protecciones al comunicar el desahucio, las disputas, los anticipos y los historiales especiales requieren revisión. La comunicación escrita y el aviso oportuno a la autoridad laboral se confirman según los datos declarados.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>El preaviso omitido y la cesantía se valoran con el salario ordinario mensual fijo del último año, o de la fracción trabajada, dividido entre {laborParameters.dailySalaryDivisor}. El preaviso parcial o un cambio de tramo durante el aviso quedan sin importe. El art. 79 reconoce la indemnización por preaviso insuficiente.</li>
          <li>El art. 80 superpone tramos en seis meses, un año, cinco años y una fracción de seis meses después de años completos. En esos límites no se estima la cesantía.</li>
          <li>La regalía usa devengos reales hasta la terminación. Las vacaciones distinguen los días que quedaban por compensar del dinero pagado por esos días.</li>
          <li>Cada derecho tiene su propio historial de pagos y se redondea al centavo. Si algún saldo queda indeterminado, se muestra solo el subtotal de los componentes calculados. La compensación de vacaciones se presenta en bruto.</li>
          <li>El art. 86 prevé diez días desde la terminación para pagar el auxilio de cesantía y la indemnización por omisión del preaviso. La estimación excluye el sueldo ordinario pendiente, las penalidades, la asistencia económica y la participación en los beneficios.</li>
        </ul>
      </section>

      <section aria-labelledby="horas-extra-metodologia" className="space-y-3">
        <h2 id="horas-extra-metodologia" className="text-xl font-semibold">Horas extra y jornada nocturna</h2>
        <p>La jornada diurna cubierta usa 8 horas ordinarias al día y 44 a la semana. La semana cierra el sábado al mediodía. El cálculo usa el tiempo efectivo, el descanso semanal y los feriados observados.</p>
        <p>La tarifa ordinaria de referencia es el salario fijo mensual dividido entre {laborParameters.dailySalaryDivisor} y entre 8. El recargo de la hora extraordinaria es 35 % hasta 68 horas efectivas y 100 % en el tramo posterior. Una semana con tiempo ordinario después de 68 horas queda N/D. La prima del turno ordinario íntegramente nocturno es 15 %.</p>
        <p>En bruto a neto se puede aplicar un pago documentado de horas extra al mes en que se recibió, con verificación del mismo empleador. La estimación de horas no entra en el cálculo fiscal.</p>
        <a className="font-medium underline underline-offset-4" href="https://bibliotecadelcongreso.gob.do/gaceta/Gaceta_oficial_1992.pdf#page=870">Código de Trabajo, artículos 203 a 205</a>
      </section>

      <section aria-labelledby="costo-empresarial-metodologia" className="space-y-3">
        <h2 id="costo-empresarial-metodologia" className="text-xl font-semibold">Costo empresarial</h2>
        <p>El costo mensual del sueldo fijo suma los aportes patronales de AFP, SFS, SRL e INFOTEP. Los topes contributivos cambian el 1 de febrero de 2026 y cada aporte se redondea por separado. El 1% de INFOTEP se aplica al sueldo ordinario en el alcance de empleadores privados con fines de lucro.</p>
        <p>El SRL usa la tasa total notificada para el empleador y el mes. Mayo se identifica como transición legal. De mayo a diciembre el mes de aplicación operativa en la facturación SUIR sigue sin verificarse. La provisión de regalía distribuye el importe anual de la proyección aprobada y se muestra aparte.</p>
        <p>Los meses reales verificados de la proyección y de las ofertas usan el pago en el mes de recibo y recomputan cada nómina una vez. Las horas extra estimadas y la bonificación no entran en esa vista.</p>
        <ul className="space-y-1 text-sm">
          <li><a className="underline" href="https://tss.gob.do/wp-content/uploads/2026/01/reso01-2025.pdf#page=5">Resolución TSS 01-2025, topes de cotización</a></li>
          <li>Ley 87-01 · <a className="underline" href="https://sb.gob.do/media/qd4piiir/ley_8701_y_sus_modificaciones_actualizado_julio_2020_2.pdf#page=83">Financiamiento y tope del SRL</a></li>
          <li><a className="underline" href="https://cnss.gob.do/wp-content/uploads/2023/06/Decreto-no.-287-26-que-modifica-el-Reglamento-de-Seguros-de-Riesgos-Laborables_1.pdf#page=16">Decreto 287-26, prima del empleador</a></li>
          <li><a className="underline" href="https://infotep.gob.do/wp-content/uploads/2026/03/Ley-116-80.pdf#page=9">Ley 116-80, aporte del empleador</a></li>
        </ul>
      </section>

      <section aria-labelledby="bonificacion-metodologia" className="space-y-3">
        <h2 id="bonificacion-metodologia" className="text-xl font-semibold">Bonificación por beneficios</h2>
        <p>El ejercicio cubierto va de enero a diciembre de 2026. El tipo de contrato, la antigüedad y el artículo 38 del reglamento determinan el tope individual. La distribución estimada usa el 10 % de los beneficios netos confirmados y la suma verificada de los topes individuales.</p>
        <p>La retención estimada a cargo del trabajador es 0.5 % para INFOTEP. El ISR y el neto del pago de 2027 quedan N/D. El redondeo individual puede producir diferencias en el total de la empresa.</p>
        <a className="font-medium underline underline-offset-4" href="https://mt.gob.do/transparencia/images/docs/base_legal/decretos/decreto-258-93-aplicacion-ct.pdf#page=8">Decreto 258-93, artículo 38</a>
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
