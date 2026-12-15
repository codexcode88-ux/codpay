'use client'

import { useEffect, useId, useState } from 'react'
import useSWR from 'swr'
import { ChevronDown, Info, Loader2 } from 'lucide-react'
import { Flag } from '@/components/flag'
import { cn } from '@/lib/utils'
import type { FeeError, FeeQuote, MarketOption, TxType } from '@/lib/pricing'
import {
  decimalsFor,
  formatAmountInput,
  formatMoney,
  formatPercent,
  formatRange,
  parseAmountInput,
} from '@/lib/pricing-format'

type Region = { id: string; name: string }

const TYPE_LABEL: Record<TxType, { title: string; hint: string }> = {
  deposit: { title: 'Deposit', hint: 'Pelanggan membayar ke Anda' },
  payout: { title: 'Payout', hint: 'Anda mengirim dana ke penerima' },
}

function useDebouncedValue<T>(value: T, delay: number) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}

const fetcher = (url: string): Promise<FeeQuote | FeeError> => fetch(url).then((r) => r.json())

export function FeeCalculator({ markets, regions }: { markets: MarketOption[]; regions: Region[] }) {
  const fieldId = useId()
  const initialMarket = markets.find((m) => m.code === 'ID') ?? markets[0]

  const [marketCode, setMarketCode] = useState(initialMarket.code)
  const [type, setType] = useState<TxType>('deposit')
  const [methodId, setMethodId] = useState(
    initialMarket.methods.find((m) => m.type === 'deposit')?.id ?? '',
  )
  const [amountText, setAmountText] = useState(initialMarket.currency === 'IDR' ? '500.000' : '')

  const market = markets.find((m) => m.code === marketCode) ?? initialMarket
  const methods = market.methods.filter((m) => m.type === type)
  const method = methods.find((m) => m.id === methodId) ?? methods[0]
  const amount = parseAmountInput(amountText)

  const query = useDebouncedValue(
    method && Number.isFinite(amount) && amount > 0
      ? `/api/fee?${new URLSearchParams({
          market: market.code,
          type,
          method: method.id,
          amount: amount.toFixed(decimalsFor(market.currency)).replace(/\.0+$/, ''),
        })}`
      : null,
    300,
  )

  const { data, isValidating } = useSWR(query, fetcher, { keepPreviousData: true, revalidateOnFocus: false })

  function changeMarket(code: string) {
    const next = markets.find((m) => m.code === code)
    if (!next) return
    const nextType = next.methods.some((m) => m.type === type) ? type : (next.methods[0]?.type ?? 'deposit')
    setMarketCode(code)
    setType(nextType)
    setMethodId(next.methods.find((m) => m.type === nextType)?.id ?? '')
    setAmountText('')
  }

  function changeType(nextType: TxType) {
    setType(nextType)
    setMethodId(market.methods.find((m) => m.type === nextType)?.id ?? '')
  }

  const hasAmount = Number.isFinite(amount) && amount > 0
  const quote = hasAmount && data?.ok && data.market === market.code && data.type === type ? data : null
  const error = hasAmount && data && !data.ok ? data : null

  return (
    <div className="grid overflow-hidden rounded-4xl bg-card lg:grid-cols-[1.1fr_1fr]">
      <form
        className="flex flex-col gap-8 p-6 md:p-10"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Kalkulator fee"
      >
        <div className="flex flex-col gap-3">
          <label htmlFor={`${fieldId}-market`} className="text-sm font-medium text-silver">
            1. Pilih market
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2">
              <Flag code={market.code} className="w-6" />
            </span>
            <select
              id={`${fieldId}-market`}
              value={market.code}
              onChange={(e) => changeMarket(e.target.value)}
              className="h-14 w-full cursor-pointer appearance-none rounded-2xl border border-input bg-background pr-12 pl-14 text-base font-medium text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
            >
              {regions.map((region) => (
                <optgroup key={region.id} label={region.name}>
                  {markets
                    .filter((m) => m.regionId === region.id)
                    .map((m) => (
                      <option key={m.code} value={m.code}>
                        {`${m.name} (${m.currency})`}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-silver"
              aria-hidden="true"
            />
          </div>
        </div>

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 text-sm font-medium text-silver">2. Jenis transaksi</legend>
          <div className="grid grid-cols-2 gap-1 rounded-2xl bg-background p-1">
            {(['deposit', 'payout'] as const).map((t) => {
              const available = market.methods.some((m) => m.type === t)
              return (
                <label
                  key={t}
                  className={cn(
                    'flex cursor-pointer flex-col items-center gap-0.5 rounded-xl px-3 py-3 text-center transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40',
                    type === t ? 'bg-foreground text-background' : 'text-silver hover:text-foreground',
                    !available && 'cursor-not-allowed opacity-40',
                  )}
                >
                  <input
                    type="radio"
                    name="type"
                    value={t}
                    checked={type === t}
                    disabled={!available}
                    onChange={() => changeType(t)}
                    className="sr-only"
                  />
                  <span className="text-base font-semibold">{TYPE_LABEL[t].title}</span>
                  <span className={cn('text-xs', type === t ? 'text-background/70' : 'text-silver')}>
                    {TYPE_LABEL[t].hint}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        {methods.length > 1 && (
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-sm font-medium text-silver">3. Metode pembayaran</legend>
            <div className="flex flex-wrap gap-2">
              {methods.map((m) => (
                <label
                  key={m.id}
                  className={cn(
                    'cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40',
                    method?.id === m.id
                      ? 'border-link bg-link/15 text-foreground'
                      : 'border-border text-silver hover:border-foreground/40 hover:text-foreground',
                  )}
                >
                  <input
                    type="radio"
                    name="method"
                    value={m.id}
                    checked={method?.id === m.id}
                    onChange={() => setMethodId(m.id)}
                    className="sr-only"
                  />
                  {m.name}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <div className="flex flex-col gap-3">
          <label htmlFor={`${fieldId}-amount`} className="text-sm font-medium text-silver">
            {`${methods.length > 1 ? '4' : '3'}. Masukkan nominal`}
          </label>
          <div className="flex h-16 items-center gap-3 rounded-2xl border border-input bg-background px-5 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/40">
            <span className="text-lg font-medium text-silver">{market.currency}</span>
            <input
              id={`${fieldId}-amount`}
              inputMode={decimalsFor(market.currency) ? 'decimal' : 'numeric'}
              autoComplete="off"
              placeholder="0"
              value={amountText}
              onChange={(e) => setAmountText(formatAmountInput(e.target.value, market.currency))}
              aria-describedby={`${fieldId}-range`}
              aria-invalid={error?.code === 'OUT_OF_RANGE' || undefined}
              className="h-full w-full min-w-0 bg-transparent font-display text-2xl font-semibold tracking-[-0.02em] text-foreground outline-none placeholder:text-silver/50"
            />
          </div>
          <p id={`${fieldId}-range`} className="text-sm text-silver">
            {method
              ? `Batas transaksi ${method.name}: ${formatRange(method.min, method.max, market.currency)}`
              : 'Belum ada metode untuk jenis transaksi ini.'}
          </p>
        </div>
      </form>

      <FeeResult
        quote={quote}
        error={error}
        loading={isValidating}
        hasAmount={hasAmount}
        currency={market.currency}
        type={type}
      />
    </div>
  )
}

function FeeResult({
  quote,
  error,
  loading,
  hasAmount,
  currency,
  type,
}: {
  quote: FeeQuote | null
  error: FeeError | null
  loading: boolean
  hasAmount: boolean
  currency: string
  type: TxType
}) {
  const settlementLabel = type === 'deposit' ? 'Dana yang Anda terima' : 'Total dipotong dari saldo'

  return (
    <section
      aria-label="Hasil perhitungan"
      aria-live="polite"
      aria-busy={loading}
      className="flex flex-col justify-between gap-10 border-t border-border bg-background/40 p-6 md:p-10 lg:border-t-0 lg:border-l"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-silver">Estimasi fee</p>
          {loading && hasAmount && (
            <span className="flex items-center gap-1.5 text-xs text-silver">
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
              Menghitung
            </span>
          )}
        </div>

        {!hasAmount && (
          <p className="font-display text-5xl font-semibold leading-none tracking-[-0.04em] text-silver/40 md:text-6xl">
            {formatMoney(0, currency)}
          </p>
        )}

        {hasAmount && error && (
          <div className="flex flex-col gap-2 rounded-2xl border border-destructive/40 bg-destructive/10 p-4">
            <p className="font-medium text-foreground">{error.error}</p>
            {(error.min !== undefined || error.max !== undefined) && (
              <p className="text-sm text-silver">{`Gunakan nominal ${formatRange(error.min, error.max, currency)}.`}</p>
            )}
          </div>
        )}

        {quote && (
          <p
            className={cn(
              'text-chrome font-display text-5xl font-semibold leading-none tracking-[-0.04em] break-all transition-opacity md:text-6xl',
              loading && 'opacity-60',
            )}
          >
            {formatMoney(quote.fee, currency)}
          </p>
        )}

        {quote && (
          <p className="text-sm text-silver">{`Setara ${formatPercent(quote.effectiveRate)} dari nominal transaksi`}</p>
        )}
      </div>

      {quote ? (
        <dl className={cn('flex flex-col gap-4 text-sm transition-opacity', loading && 'opacity-60')}>
          <Row label="Nominal transaksi" value={formatMoney(quote.amount, currency)} />
          <Row label={`Fee ${formatPercent(quote.percent)}`} value={formatMoney(quote.percentFee, currency)} />
          {quote.fixed > 0 && <Row label="Biaya tetap" value={formatMoney(quote.fixed, currency)} />}
          {quote.minFeeApplied && <Row label="Fee minimum berlaku" value={formatMoney(quote.fee, currency)} />}
          <div className="h-px bg-border" aria-hidden="true" />
          <div className="flex items-baseline justify-between gap-4">
            <dt className="font-medium text-foreground">{settlementLabel}</dt>
            <dd className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
              {formatMoney(quote.settlementAmount, currency)}
            </dd>
          </div>
          {quote.note && (
            <p className="flex gap-2 text-xs leading-relaxed text-silver">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              {quote.note}
            </p>
          )}
        </dl>
      ) : (
        <p className="text-sm leading-relaxed text-silver text-pretty">
          {hasAmount
            ? 'Sesuaikan nominal agar berada dalam batas transaksi metode yang dipilih.'
            : 'Masukkan nominal untuk melihat rincian fee secara langsung. Hasil dihitung oleh server kami berdasarkan tarif terbaru.'}
        </p>
      )}
    </section>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-silver">{label}</dt>
      <dd className="font-medium text-foreground tabular-nums">{value}</dd>
    </div>
  )
}
