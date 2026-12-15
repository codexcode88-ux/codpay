import { Flag } from '@/components/flag'
import type { Market } from '@/lib/markets'

function FeeCell({ rate, range }: { rate: string; range?: string }) {
  return (
    <span className="flex flex-col">
      <span className="font-semibold tabular-nums text-foreground">{rate}</span>
      {range ? <span className="text-xs tabular-nums text-silver">{range}</span> : null}
    </span>
  )
}

export function MarketCard({ market }: { market: Market }) {
  const facts = [
    market.limits ? { label: 'Limit', value: market.limits } : null,
    { label: 'Settlement', value: market.settlement },
    { label: 'Traffic', value: market.traffic },
    market.conversion ? { label: 'Konversi', value: market.conversion } : null,
  ].filter((f): f is { label: string; value: string } => f !== null)

  return (
    <article
      id={`market-${market.code.toLowerCase()}`}
      className="flex scroll-mt-20 flex-col gap-6 rounded-3xl bg-graphite p-6 md:p-8"
      aria-labelledby={`market-${market.code}-title`}
    >
      <header className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <Flag code={market.code} className="size-10 rounded-full ring-2 ring-border" />
          <div className="flex flex-col">
            <h3 id={`market-${market.code}-title`} className="text-xl font-semibold tracking-tight">
              {market.name}
            </h3>
            <span className="text-xs font-medium tracking-widest text-silver">{market.currency}</span>
          </div>
        </div>
        <ul className="flex flex-wrap justify-end gap-1.5" aria-label="Tipe integrasi">
          {market.integration.map((type) => (
            <li
              key={type}
              className="rounded-full bg-link/15 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-link"
            >
              {type}
            </li>
          ))}
        </ul>
      </header>

      <table className="w-full text-left text-sm">
        <caption className="sr-only">{`Metode pembayaran dan biaya di ${market.name}`}</caption>
        <thead>
          <tr className="text-xs text-silver">
            <th scope="col" className="pb-2 font-medium">
              Metode
            </th>
            <th scope="col" className="pb-2 font-medium">
              Pay-in
            </th>
            <th scope="col" className="pb-2 text-right font-medium">
              Pay-out
            </th>
          </tr>
        </thead>
        <tbody>
          {market.methods.map((method) => (
            <tr key={method.name} className="border-t border-border align-top">
              <th scope="row" className="py-3 pr-4 font-normal">
                <span className="flex flex-col">
                  <span className="font-medium text-foreground">{method.name}</span>
                  {method.detail ? (
                    <span className="text-xs leading-relaxed text-silver">{method.detail}</span>
                  ) : null}
                </span>
              </th>
              <td className="py-3 pr-4">
                {method.payIn ? (
                  <span className="flex flex-col gap-2">
                    {method.payIn.map((fee) => (
                      <FeeCell key={`${fee.rate}-${fee.range ?? ''}`} {...fee} />
                    ))}
                  </span>
                ) : (
                  <span className="text-silver">—</span>
                )}
              </td>
              <td className="py-3 text-right">
                {method.payOut ? (
                  <span className="inline-flex justify-end text-right">
                    <FeeCell {...method.payOut} />
                  </span>
                ) : (
                  <span className="text-silver">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="mt-auto grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-5 text-sm">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-0.5">
            <dt className="text-xs text-silver">{fact.label}</dt>
            <dd className="font-medium tabular-nums">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
