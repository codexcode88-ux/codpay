import { ChevronRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12" aria-labelledby="hero-title">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 pt-24 pb-24 text-center md:pt-32 md:pb-32">
        <p
          className="animate-rise text-base font-semibold text-silver md:text-lg"
          style={{ animationDelay: '0ms' }}
        >
          CODA Global Payments
        </p>
        <h1
          id="hero-title"
          className="animate-rise font-display text-5xl font-semibold leading-[1.05] tracking-[-0.035em] text-balance sm:text-7xl lg:text-8xl"
          style={{ animationDelay: '120ms' }}
        >
          <span className="block">Saat pintu lain tertutup.</span>
          <span className="text-chrome block">CODA membukanya.</span>
        </h1>
        <p
          className="animate-rise max-w-2xl text-lg leading-relaxed text-silver text-pretty md:text-xl"
          style={{ animationDelay: '240ms' }}
        >
          Solusi pembayaran tanpa batas untuk platform hiburan digital dan e-commerce lintas negara
          — dibangun untuk sektor yang selama ini ditolak.
        </p>
        <div
          className="animate-rise flex flex-col items-center gap-5 pt-2 sm:flex-row sm:gap-8"
          style={{ animationDelay: '360ms' }}
        >
          <a
            href="#mulai"
            className="rounded-full bg-link px-6 py-3 text-base font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Mulai Ekspansi
          </a>
          <a
            href="#jangkauan"
            className="group inline-flex items-center gap-1 text-base text-link hover:underline"
          >
            Lihat jangkauan global
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
