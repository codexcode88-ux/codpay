import Image from 'next/image'
import { Flag as FlagIcon, Globe2, MapPin, type LucideIcon } from 'lucide-react'
import { Flag } from '@/components/flag'
import { Reveal } from '@/components/reveal'
import { REGIONS, TOTAL_COUNTRIES, TOTAL_TERRITORIES } from '@/lib/coverage'

const STATS: { value: number; label: string; note: string; icon: LucideIcon }[] = [
  { value: TOTAL_COUNTRIES, label: 'negara aktif', note: 'dengan metode pembayaran lokal', icon: FlagIcon },
  { value: TOTAL_TERRITORIES, label: 'wilayah', note: 'dalam satu kontrak kemitraan', icon: MapPin },
  { value: REGIONS.length, label: 'kawasan', note: 'dari Asia Tenggara hingga Amerika Latin', icon: Globe2 },
]

const PREVIEW = ['ID', 'BR', 'IN', 'SA', 'KE', 'TR', 'KR', 'MX']

export function ScaleStats() {
  return (
    <section id="angka" className="scroll-mt-12 border-t border-border" aria-labelledby="angka-title">
      <div className="mx-auto flex max-w-5xl flex-col gap-20 px-6 py-28 md:py-40">
        <Reveal className="flex flex-col items-center gap-8 text-center">
          <div className="animate-float relative size-40 md:size-52">
            <Image
              src="/images/globe-chrome.png"
              alt="Globe krom perak"
              fill
              sizes="208px"
              className="mask-soft object-contain"
            />
          </div>
          <h2
            id="angka-title"
            className="font-display text-4xl font-semibold tracking-[-0.03em] text-balance md:text-6xl"
          >
            Skala global. <span className="text-silver">Satu integrasi.</span>
          </h2>
          <div className="flex items-center" aria-hidden="true">
            {PREVIEW.map((code) => (
              <Flag
                key={code}
                code={code}
                className="-ml-2 size-9 rounded-full ring-2 ring-background first:ml-0"
              />
            ))}
            <span className="-ml-2 flex size-9 items-center justify-center rounded-full bg-graphite text-xs font-semibold ring-2 ring-background">
              +{TOTAL_COUNTRIES - PREVIEW.length}
            </span>
          </div>
        </Reveal>
        <dl className="grid gap-4 md:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 120}
              className="flex flex-col items-center gap-2 rounded-3xl bg-graphite px-6 py-10 text-center"
            >
              <span className="mb-2 flex size-11 items-center justify-center rounded-full bg-link/15 text-link">
                <s.icon className="size-5" aria-hidden="true" />
              </span>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-chrome font-display text-7xl font-semibold tabular-nums tracking-[-0.05em] md:text-8xl">
                {s.value}
              </dd>
              <dd className="text-xl font-semibold">{s.label}</dd>
              <dd className="text-sm text-silver">{s.note}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
