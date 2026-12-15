'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const TRANSACTIONS = [
  { id: 'TRX-20981', method: 'QRIS', amount: 'Rp 150.000', score: 8, decision: 'Disetujui' },
  { id: 'TRX-20982', method: 'Kartu Kredit', amount: 'Rp 4.750.000', score: 54, decision: 'Ditinjau' },
  { id: 'TRX-20983', method: 'Virtual Account', amount: 'Rp 320.000', score: 12, decision: 'Disetujui' },
  { id: 'TRX-20984', method: 'Kartu Debit', amount: 'Rp 9.900.000', score: 93, decision: 'Diblokir' },
  { id: 'TRX-20985', method: 'E-Wallet', amount: 'Rp 85.000', score: 5, decision: 'Disetujui' },
] as const

const TONE = {
  Disetujui: 'bg-foreground text-background',
  Ditinjau: 'bg-link text-background',
  Diblokir: 'bg-destructive text-foreground',
} as const

const BAR = {
  Disetujui: 'bg-foreground',
  Ditinjau: 'bg-link',
  Diblokir: 'bg-destructive',
} as const

export function RiskMeter({ className }: { className?: string }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % TRANSACTIONS.length), 2600)
    return () => window.clearInterval(timer)
  }, [])

  const trx = TRANSACTIONS[index]

  return (
    <div
      aria-hidden="true"
      className={cn(
        'flex w-full max-w-sm flex-col gap-5 rounded-3xl border border-border bg-background/70 p-6 backdrop-blur-xl',
        className,
      )}
    >
      <div className="flex items-center justify-between text-xs text-silver">
        <span className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-link opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-link" />
          </span>
          Penilaian langsung
        </span>
        <span className="font-mono">{'< 50 ms'}</span>
      </div>
      <div key={trx.id} className="animate-rise flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="font-mono text-xs text-silver">{trx.id}</p>
            <p className="font-semibold">{trx.method}</p>
            <p className="text-sm text-silver">{trx.amount}</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <p className="font-display text-5xl font-semibold leading-none tracking-[-0.04em]">{trx.score}</p>
            <p className="text-xs text-silver">Skor risiko</p>
          </div>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
          <div
            className={cn('h-full rounded-full transition-[width] duration-1000 ease-out', BAR[trx.decision])}
            style={{ width: `${trx.score}%` }}
          />
        </div>
        <span className={cn('self-start rounded-full px-3 py-1 text-xs font-semibold', TONE[trx.decision])}>
          {trx.decision}
        </span>
      </div>
    </div>
  )
}
