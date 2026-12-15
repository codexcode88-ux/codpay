import { Flag } from '@/components/flag'
import { REGIONS, TOTAL_COUNTRIES } from '@/lib/coverage'

const COUNTRIES = REGIONS.flatMap((r) => r.countries)

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 gap-3 pr-3" aria-hidden={hidden || undefined}>
      {COUNTRIES.map((c) => (
        <li
          key={c.code}
          className="flex items-center gap-2.5 rounded-full bg-graphite py-2 pr-4 pl-2.5 text-sm font-medium whitespace-nowrap"
        >
          <Flag code={c.code} className="h-4 w-auto rounded-full ring-0" />
          {c.name}
        </li>
      ))}
    </ul>
  )
}

export function FlagMarquee() {
  return (
    <section aria-label={`Aktif di ${TOTAL_COUNTRIES} negara`} className="flex flex-col gap-6 py-10">
      <p className="text-center text-sm font-medium text-silver">
        Aktif di <span className="text-foreground">{TOTAL_COUNTRIES} negara</span> di 5 benua
      </p>
      <div className="marquee-mask group flex overflow-hidden">
        <div className="animate-marquee flex group-hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  )
}
