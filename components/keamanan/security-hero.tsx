import Image from 'next/image'

const BADGES = ['PCI DSS Level 1 · v4.0', 'ISO/IEC 27001', 'SOC 2 Type II']

export function SecurityHero() {
  return (
    <section aria-labelledby="keamanan-title" className="relative overflow-hidden pt-12">
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 pt-24 text-center md:pt-32">
        <p className="animate-rise text-base font-semibold text-link md:text-lg">Keamanan CODA</p>
        <h1
          id="keamanan-title"
          className="animate-rise font-display text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-7xl lg:text-8xl"
          style={{ animationDelay: '120ms' }}
        >
          <span className="block">Setiap transaksi.</span>
          <span className="text-chrome block">Dilindungi berlapis.</span>
        </h1>
        <p
          className="animate-rise max-w-2xl text-lg leading-relaxed text-silver text-pretty md:text-xl"
          style={{ animationDelay: '240ms' }}
        >
          Dari deposit pertama hingga penarikan terakhir, dana, data, dan identitas Anda dijaga dengan
          standar institusi keuangan terbesar di dunia.
        </p>
      </div>

      <div
        className="animate-rise relative mx-auto -mt-4 aspect-[16/10] w-full max-w-6xl md:-mt-12 md:aspect-[16/8]"
        style={{ animationDelay: '380ms' }}
      >
        <Image
          src="/images/keamanan-hero.png"
          alt="Gembok titanium yang dipahat presisi, simbol perlindungan sistem pembayaran CODA"
          fill
          priority
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="animate-float object-contain"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" aria-hidden="true" />
      </div>

      <ul
        className="animate-rise relative z-10 mx-auto -mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-2 px-6 pb-20"
        style={{ animationDelay: '520ms' }}
        aria-label="Sertifikasi keamanan"
      >
        {BADGES.map((badge) => (
          <li
            key={badge}
            className="rounded-full border border-border bg-graphite/60 px-4 py-1.5 text-sm font-medium text-foreground/90 backdrop-blur"
          >
            {badge}
          </li>
        ))}
      </ul>
    </section>
  )
}
