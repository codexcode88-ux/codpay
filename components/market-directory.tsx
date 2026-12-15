'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { MarketCard } from '@/components/market-card'
import { MARKETS, MARKET_REGIONS } from '@/lib/markets'

const ALL = 'semua'

export function MarketDirectory() {
  const [active, setActive] = useState<string>(ALL)

  const tabs = [{ id: ALL, name: 'Semua', count: MARKETS.length }].concat(
    MARKET_REGIONS.map((r) => ({
      id: r.id,
      name: r.name,
      count: MARKETS.filter((m) => m.regionId === r.id).length,
    })),
  )

  const groups = MARKET_REGIONS.filter((r) => active === ALL || r.id === active).map((region) => ({
    region,
    markets: MARKETS.filter((m) => m.regionId === region.id),
  }))

  return (
    <section id="direktori" aria-label="Daftar market" className="mx-auto scroll-mt-28 flex max-w-6xl flex-col gap-12 px-6 pb-28 md:pb-40">
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Filter kawasan"
          className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-graphite p-1"
        >
          {tabs.map((tab) => {
            const selected = active === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`market-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls="market-panel"
                onClick={() => setActive(tab.id)}
                className={cn(
                  'flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors',
                  selected ? 'bg-foreground text-background' : 'text-silver hover:text-foreground',
                )}
              >
                {tab.name}
                <span className={cn('tabular-nums text-xs', selected ? 'opacity-60' : 'opacity-70')}>
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div
        id="market-panel"
        role="tabpanel"
        aria-labelledby={`market-tab-${active}`}
        className="flex flex-col gap-16"
      >
        {groups.map(({ region, markets }) => (
          <div key={region.id} className="flex flex-col gap-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{region.name}</h2>
              <span className="text-sm tabular-nums text-silver">{`${markets.length} market`}</span>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {markets.map((market) => (
                <MarketCard key={market.code} market={market} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
