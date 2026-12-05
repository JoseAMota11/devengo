# Design system — Devengo (propuesta inicial)

## Dirección de arte
Fintech editorial, sobria y cálida; confianza mediante claridad, no decoración. Inspiraciones: Linear (ritmo y microinteracciones), Stripe (jerarquía), Wealthsimple (simplicidad); no copiar assets/layouts. Evitar gradientes intensos, glassmorphism excesivo, dashboards con veinte tarjetas, sombras fuertes, emojis como iconografía funcional. Logo provisional tipográfico `devengo.`; símbolo original solo si aporta identidad. Nombre y marca pendientes de aprobación.

## Tokens base
| Token | Claro | Oscuro |
|---|---|---|
| background | #F7F8FA | #101715 |
| surface | #FFFFFF | #17231F |
| text | #14221E | #E9F2EE |
| muted-text | #52635D | #B0C0B9 |
| border | #DCE4DF | #35463F |
| primary | #087F65 | #6ED6AA |
| on-primary | #FFFFFF | #102E29 |
| hero | #102E29 | #102E29 |
| hero-text | #E9F7F1 | #E9F7F1 |
| chart-net | #087F65 | #6ED6AA |
| chart-afp | #3765B5 | #79A6E7 |
| chart-sfs | #8055B3 | #BAA3E7 |
| chart-isr | #A06421 | #E3AE65 |

Semánticos de éxito, error, warning e info con texto/iconos y contraste medido. Colores de gráfico no se reutilizan automáticamente como texto. Ajustar tokens si fallan AA; no afirmar contraste sin medir. Focus ring visible y no oculto. Variables CSS semánticas; no valores arbitrarios dispersos.

## Tipografía y geometría
Geist Sans; Geist Mono para cifras auxiliares/código (tabular-nums para dinero). Body 16px, auxiliar 13–14px, subtítulo 18–20px, H1 32–44px adaptable, resultado 36–56px adaptable; no recortar montos grandes, wrap y escalado razonable. Interlineado 1.45–1.6. Espaciado 4/8/12/16/24/32/48/64. Radios 8, 12, 16 y 24; contenedor max 1120–1200px, padding 16 móvil y 24–32 escritorio. Breakpoints orientativos 640, 768, 1024, 1280; probar 320px. Objetivo táctil 44x44px; mínimo WCAG según contexto. Una acción primaria por sección.

## Layout de inicio (entregable de etapa 01)
- Header compacto: marca, Calculadoras, Simuladores, Observatorio, Aprende, toggle tema; menú móvil accesible. Metodología y mis simulaciones visibles desde navegación secundaria/footer.
- Hero corto (no pantalla completa): «Entiende lo que ganas.» y subtítulo que indique RD. Inmediatamente calculadora.
- Desktop: formulario ~45%, resultado ~55%; móvil en columna, resultado inmediatamente después de inputs principales; advanced disclosure debajo. No sticky que oculte contenido/focus.
- Formulario: etiqueta permanente, campo moneda con prefijo, fecha de vigencia, frecuencia, control directo (slider opcional sincronizado, nunca único método); limpiar/restablecer; mensajes debajo del campo. Sin submit obligatorio para cálculo simple. No transformar vacío en cero silenciosamente.
- Resultados: panel oscuro, neto en tipografía dominante, barra apilada accesible y desglose AFP/SFS/ISR/otras; tasas, bases y fuente expandible. Proyección y tasa efectiva en una fila secundaria. Estado vacío antes de entrada; ejemplo claramente identificado si se prellena; sin resultados legales ficticios.
- Debajo: herramientas relacionadas, resumen de metodología/privacidad y footer discreto. No carrusel obligatorio, popups de marketing ni banners invasivos.

## Componentes compartidos
AppShell, Header, MobileNav, Footer, ThemeToggle, ToolCard, CalculatorLayout, MoneyInput, DateInput, FrequencySelector, AdvancedFields, ResultPanel, BreakdownBar, SourceNote, MethodologyDisclosure, InlineError, EmptyState, Notice, ComparisonTable, ChartWithTable, SaveScenarioDialog, ExportActions. Usar componentes simples; no crear abstracción hasta necesidad demostrada. Todos los controles tienen acción real y estado focus/hover/disabled/pressed/loading cuando aplique. Sin focus perdido al actualizar.

## Interacción y animación
- Hover/press 120–160ms, disclosure 180–240ms, barras y cifras 180–320ms; ease-out suave. No retrasar cálculo ni navegación; limitar a opacity/transform y cambios controlados. No animar todos los montos simultáneamente si distrae.
- Estado `prefers-reduced-motion`: cambios inmediatos o mínimos; sin conteos largos, parallax o animaciones de entrada forzosas. Actualizar aria-live polite con debounce razonable sin leer cada tecla. Gráficos con tabla equivalente y etiquetas, no solo color.
- Guardar/copy: feedback discreto accesible; eliminación confirmada. Evitar toasts para errores persistentes. Preservar selección/cursor en MoneyInput; admitir pegar, separadores válidos y centavos sin reinterpretar ambiguos.

## Evidencia de calidad
Capturar inicio y al menos una herramienta en 375x812 y 1440x900 en ambos temas, más 320px y 768px para overflow. Revisar navegación con teclado y zoom 200%, contraste, estados inválidos, textos largos y resultado extremo. El propietario aprueba dirección visual en 01; las siguientes fases reutilizan tokens, sin rediseñar arbitrariamente.
