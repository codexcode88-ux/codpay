import { Reveal } from '@/components/reveal'
import { REGIONS, TOTAL_COUNTRIES } from '@/lib/coverage'

const FACTS = [
  { value: `${TOTAL_COUNTRIES}`, label: 'Negara dengan metode pembayaran lokal' },
  { value: `${REGIONS.length}`, label: 'Kawasan, dari Asia Tenggara hingga Amerika Latin' },
  { value: 'T+0', label: 'Settlement dalam USDT, tanpa biaya' },
  { value: '1', label: 'Integrasi API untuk semuanya' },
]

export function AboutNumbers() {
  return (
    <section id="pencapaian" aria-labelledby="angka-tentang-title" className="scroll-mt-28 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <p className="text-base font-semibold text-silver md:text-lg">CODA dalam angka</p>
          <h2
            id="angka-tentang-title"
            className="font-display text-4xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-6xl"
          >
            Skala yang dibangun dengan sengaja.
          </h2>
        </Reveal>
        <dl className="grid grid-cols-1 gap-x-12 gap-y-14 sm:grid-cols-2">
          {FACTS.map((f, i) => (
            <Reveal key={f.label} delay={i * 90} className="flex flex-col gap-3 border-t border-border pt-8">
              <dt className="sr-only">{f.label}</dt>
              <dd className="text-chrome font-display text-7xl font-semibold tabular-nums tracking-[-0.05em] md:text-8xl">
                {f.value}
              </dd>
              <dd className="max-w-xs text-lg leading-relaxed text-silver">{f.label}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
