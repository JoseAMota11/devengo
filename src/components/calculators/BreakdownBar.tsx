export interface BreakdownBarProps {
  items: readonly {
    id: string;
    label: string;
    amount: string;
    displayValue: string;
    colorToken: string;
  }[];
  caption: string;
}

export function BreakdownBar({ items, caption }: BreakdownBarProps) {
  return (
    <div className="space-y-4">
      <BreakdownSegments items={items} />

      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-hero-border text-xs text-hero-muted">
            <th scope="col" className="pb-2 font-medium">
              Partida
            </th>
            <th scope="col" className="pb-2 text-right font-medium">
              Importe
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-hero-border/60">
          {items.map((item) => (
            <tr key={item.id}>
              <th scope="row" className="py-2.5 pr-3 font-normal text-hero-ink">
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: item.colorToken }}
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                  />
                  <span className="font-medium">{item.label}</span>
                </span>
              </th>
              <td className="py-2.5 text-right font-mono text-sm font-medium text-hero-ink tabular-nums whitespace-nowrap">
                {item.displayValue}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BreakdownSegments({ items }: {
  items: readonly Pick<BreakdownBarProps["items"][number], "id" | "amount" | "colorToken">[];
}) {
  return (
    <div
      aria-hidden="true"
      className="flex h-3 w-full items-center overflow-hidden rounded-full bg-hero-surface ring-1 ring-hero-border"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="h-full basis-0"
          style={{ flexGrow: Number(item.amount), backgroundColor: item.colorToken }}
        />
      ))}
    </div>
  );
}
