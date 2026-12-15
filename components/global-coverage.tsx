'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'
import { Flag } from '@/components/flag'
import { REGIONS, TOTAL_COUNTRIES } from '@/lib/coverage'

const ALL = 'semua'

export function GlobalCoverage() {
  const [active, setActive] = useState<string>(ALL)
  const visible = active === ALL ? REGIONS : REGIONS.filter((r) => r.id === active)

  const tabs = [{ id: ALL, name: 'Semua', count: TOTAL_COUNTRIES }].concat(
    REGIONS.map((r) => ({ id: r.id, name: r.name, count: r.countries.length })),
  )

  return (
    <section id="jangkauan" className="scroll-mt-12 border-t border-border" aria-labelledby="jangkauan-title">
      <div className="mx-auto flex max-w-5xl flex-col gap-14 px-6 py-28 md:py-40">
        <Reveal className="flex flex-col items-center gap-5 text-center">
          <h2
            id="jangkauan-title"
            className="font-display text-4xl font-semibold tracking-[-0.03em] text-balance md:text-6xl"
          >
            Dari Jakarta hingga São Paulo.
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-silver text-pretty">
            Terima pembayaran di pasar dengan pertumbuhan digital tercepat di dunia — Nairobi,
            Riyadh, Mumbai, Seoul, dan seterusnya.
          </p>
        </Reveal>

        <Reveal delay={100} className="flex justify-center">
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
                  id={`tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls="coverage-panel"
                  onClick={() => setActive(tab.id)}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors',
                    selected
                      ? 'bg-foreground text-background'
                      : 'text-silver hover:text-foreground',
                  )}
                >
                  {tab.name}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div
          id="coverage-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((region) => (
            <div key={region.id} className="flex flex-col gap-6 rounded-3xl bg-graphite p-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center" aria-hidden="true">
                  {region.countries.slice(0, 5).map((c) => (
                    <Flag
                      key={c.code}
                      code={c.code}
                      className="-ml-2 size-8 rounded-full ring-2 ring-graphite first:ml-0"
                    />
                  ))}
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight">{region.name}</h3>
                  <span className="rounded-full bg-link/15 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-link">
                    {region.countries.length} negara
                  </span>
                </div>
              </div>
              <ul className="flex flex-col">
                {region.countries.map((c) => (
                  <li
                    key={c.code}
                    className="flex items-center justify-between gap-3 border-t border-border py-3 text-base transition-colors hover:text-link"
                  >
                    <span className="flex items-center gap-3">
                      <Flag code={c.code} className="h-5 w-auto" />
                      {c.name}
                    </span>
                    <span className="text-xs font-medium tracking-widest text-silver" aria-hidden="true">
                      {c.code}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
