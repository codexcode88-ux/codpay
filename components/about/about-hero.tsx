import Image from 'next/image'

export function AboutHero() {
  return (
    <section aria-labelledby="tentang-title" className="relative overflow-hidden">
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 pt-24 pb-8 text-center md:pt-36 md:pb-12">
        <p className="animate-rise text-base font-semibold text-silver md:text-lg">Tentang CODA</p>
        <h1
          id="tentang-title"
          className="animate-rise font-display text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-7xl lg:text-8xl"
          style={{ animationDelay: '120ms' }}
        >
          <span className="block">Uang bergerak.</span>
          <span className="text-chrome block">Tanpa batas.</span>
        </h1>
        <p
          className="animate-rise max-w-2xl text-lg leading-relaxed text-silver text-pretty md:text-xl"
          style={{ animationDelay: '240ms' }}
        >
          CODA adalah infrastruktur pembayaran global yang menghubungkan bisnis digital dengan
          pelanggan di seluruh dunia — melalui metode pembayaran yang mereka kenal dan percayai.
        </p>
      </div>

      <div
        className="animate-rise relative mx-auto -mt-4 aspect-[16/10] w-full max-w-7xl md:-mt-10 md:aspect-[16/8]"
        style={{ animationDelay: '360ms' }}
      >
        <Image
          src="/images/about-earth.png"
          alt="Bumi di malam hari dilihat dari orbit, dengan cahaya kota di Asia dan Timur Tengah"
          fill
          priority
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover object-bottom"
        />
        <div
          className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-background to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background to-transparent"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
