'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { Flag } from '@/components/flag'
import { cn } from '@/lib/utils'
import type { MarketPricing, PricingMethod } from '@/lib/pricing'
import { formatRange, formatRule } from '@/lib/pricing-format'

type Region = { id: string; name: string }

function ruleText(method: PricingMethod | undefined, currency: string) {
  if (!method) return '—'
  return method.tiers.map((t) => formatRule(t, currency)).join(' / ')
}

function rangeText(method: PricingMethod, currency: string) {
  if (method.tiers.length > 1) {
    return method.tiers.map((t) => `${formatRule(t, currency)}: ${formatRange(t.min, t.max, currency)}`).join(' · ')
  }
  return formatRange(method.tiers[0]?.min, method.tiers[0]?.max, currency)
}

export function FeeTable({ pricing, regions }: { pricing: MarketPricing[]; regions: Region[] }) {
  const [region, setRegion] = useState('all')
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const rows = pricing.filter(
    (m) =>
      (region === 'all' || m.regionId === region) &&
      (!q ||
        m.name.toLowerCase().includes(q) ||
        m.currency.toLowerCase().includes(q) ||
        m.methods.some((method) => method.name.toLowerCase().includes(q))),
  )

  const tabs = [{ id: 'all', name: 'Semua' }, ...regions]

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="tablist" aria-label="Filter wilayah" className="flex gap-1 overflow-x-auto rounded-full bg-card p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={region === tab.id}
              onClick={() => setRegion(tab.id)}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors',
                region === tab.id ? 'bg-foreground text-background' : 'text-silver hover:text-foreground',
              )}
            >
              {tab.name}
            </button>
          ))}
        </div>
        <label className="flex h-11 items-center gap-2 rounded-full border border-input px-4 md:w-64">
          <Search className="size-4 text-silver" aria-hidden="true" />
          <span className="sr-only">Cari market atau metode</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari market atau metode"
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-silver"
          />
        </label>
      </div>

      <div className="overflow-hidden rounded-3xl bg-card">
        <div
          className="hidden grid-cols-[1.2fr_1.6fr_1fr_1fr_1.4fr] gap-6 border-b border-border px-8 py-4 text-xs font-medium text-silver md:grid"
          aria-hidden="true"
        >
          <span>Market</span>
          <span>Metode</span>
          <span>Deposit</span>
          <span>Payout</span>
          <span>Batas transaksi</span>
        </div>

        {rows.length === 0 && (
          <p className="px-8 py-12 text-center text-silver">Tidak ada market yang cocok dengan pencarian Anda.</p>
        )}

        <ul className="divide-y divide-border">
          {rows.map((market) => (
            <li key={market.code} className="px-6 py-6 md:px-8">
              <MarketRows market={market} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function MarketRows({ market }: { market: MarketPricing }) {
  const names = Array.from(new Set(market.methods.map((m) => m.name)))

  return (
    <div className="flex flex-col gap-4 md:grid md:grid-cols-[1.2fr_1.6fr_1fr_1fr_1.4fr] md:gap-6">
      <div className="flex items-center gap-3 md:items-start">
        <Flag code={market.code} className="mt-0.5 w-6" />
        <div className="flex flex-col">
          <span className="font-semibold text-foreground">{market.name}</span>
          <span className="text-xs text-silver">{market.currency}</span>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:col-span-4">
        {names.map((name) => {
          const dep = market.methods.find((m) => m.name === name && m.type === 'deposit')
          const pay = market.methods.find((m) => m.name === name && m.type === 'payout')
          const ref = dep ?? pay
          if (!ref) return null
          return (
            <div
              key={name}
              className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-2xl bg-background/50 p-4 md:grid-cols-[1.6fr_1fr_1fr_1.4fr] md:gap-6 md:rounded-none md:bg-transparent md:p-0"
            >
              <div className="col-span-2 flex flex-col md:col-span-1">
                <span className="text-sm font-medium text-foreground">{name}</span>
                {ref.detail && <span className="text-xs text-silver">{ref.detail}</span>}
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-silver md:sr-only">Deposit</span>
                <span className="text-sm font-semibold text-foreground tabular-nums">
                  {ruleText(dep, market.currency)}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-silver md:sr-only">Payout</span>
                <span className="text-sm font-semibold text-foreground tabular-nums">
                  {ruleText(pay, market.currency)}
                </span>
              </div>
              <div className="col-span-2 flex flex-col md:col-span-1">
                <span className="text-xs text-silver md:sr-only">Batas transaksi</span>
                <span className="text-xs leading-relaxed text-silver">
                  {dep && <span className="block">{`Dep: ${rangeText(dep, market.currency)}`}</span>}
                  {pay && <span className="block">{`Pay: ${rangeText(pay, market.currency)}`}</span>}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
