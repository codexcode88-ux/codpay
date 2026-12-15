import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import { PartnershipDialog } from '@/components/partnership-dialog'

const FACTS = [
  { value: 'Rp0', label: 'Biaya pendaftaran' },
  { value: '2 hari', label: 'Waktu respons tim' },
  { value: '33', label: 'Negara siap dijangkau' },
]

export function PartnerHero() {
  return (
    <section aria-labelledby="partner-title" className="overflow-hidden">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 pt-20 text-center md:pt-28">
        <p className="animate-rise text-lg font-semibold text-silver md:text-2xl">Program Kemitraan CODA</p>
        <h1
          id="partner-title"
          className="animate-rise font-display text-6xl font-semibold leading-[0.98] tracking-[-0.045em] text-balance sm:text-8xl"
          style={{ animationDelay: '100ms' }}
        >
          <span className="text-chrome">Tumbuh bersama.</span>
        </h1>
        <p
          className="animate-rise max-w-xl text-lg leading-relaxed text-silver text-pretty md:text-xl"
          style={{ animationDelay: '200ms' }}
        >
          Bawa bisnis Anda ke jutaan pelanggan baru di 33 negara — dengan tim yang mendampingi setiap langkah.
        </p>
        <div
          className="animate-rise flex flex-col items-center gap-5 pt-2 sm:flex-row sm:gap-8"
          style={{ animationDelay: '300ms' }}
        >
          <PartnershipDialog
            label="Hubungi Kami untuk Bermitra"
            triggerClassName="inline-flex items-center rounded-full bg-link px-6 py-3 text-base font-medium text-accent-foreground transition-opacity hover:opacity-90"
          />
          <a href="#manfaat" className="group inline-flex items-center gap-0.5 text-base text-link hover:underline">
            Lihat manfaatnya
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div
        className="animate-rise relative mx-auto mt-4 aspect-[16/9] w-full max-w-6xl"
        style={{ animationDelay: '450ms', animationDuration: '1.6s' }}
      >
        <Image
          src="/images/partner-hero.png"
          alt="Dua cincin krom yang saling terkait, simbol kemitraan"
          fill
          priority
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="object-contain [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
        />
      </div>

      <dl className="mx-auto grid max-w-5xl grid-cols-3 px-6 pb-24 md:pb-32">
        {FACTS.map((fact, i) => (
          <div
            key={fact.label}
            className={`flex flex-col items-center gap-1 text-center ${i > 0 ? 'border-l border-border' : ''}`}
          >
            <dt className="order-2 text-xs text-silver md:text-sm">{fact.label}</dt>
            <dd className="order-1 font-display text-3xl font-semibold tracking-[-0.03em] md:text-5xl">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
