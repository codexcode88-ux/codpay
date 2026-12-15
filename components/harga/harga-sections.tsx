import Image from 'next/image'
import { Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { PartnershipDialog } from '@/components/partnership-dialog'

const LINKS = [
  { href: '#kalkulator', label: 'Kalkulator' },
  { href: '#tarif', label: 'Tarif' },
  { href: '#kebijakan', label: 'Kebijakan' },
]

export function HargaLocalNav() {
  return (
    <nav
      aria-label="Navigasi halaman harga"
      className="sticky top-[49px] z-30 border-b border-border bg-background/80 backdrop-blur-xl backdrop-saturate-150"
    >
      <div className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-6 px-6">
        <span className="font-display text-lg font-semibold tracking-[-0.02em] md:text-xl">Harga</span>
        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-xs text-silver md:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#kalkulator"
            className="inline-flex items-center rounded-full bg-link px-3.5 py-1 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Hitung fee
          </a>
        </div>
      </div>
    </nav>
  )
}

const HIGHLIGHTS = ['Tanpa biaya pendaftaran', 'Tanpa biaya bulanan', 'Bayar hanya saat transaksi berhasil']

export function HargaHero() {
  return (
    <section aria-labelledby="harga-title" className="flex flex-col items-center overflow-hidden">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 pt-24 text-center md:pt-32">
      <p className="animate-rise text-lg font-semibold text-silver md:text-xl">Harga</p>
      <h1
        id="harga-title"
        className="animate-rise text-chrome font-display text-6xl font-semibold leading-[0.95] tracking-[-0.05em] text-balance md:text-8xl"
        style={{ animationDelay: '80ms' }}
      >
        Jelas di depan. Tanpa kejutan.
      </h1>
      <p
        className="animate-rise max-w-xl text-lg leading-relaxed text-silver text-pretty md:text-xl"
        style={{ animationDelay: '160ms' }}
      >
        Lihat berapa fee setiap transaksi sebelum Anda memulai. Pilih market, jenis transaksi, dan nominal — kami hitung sisanya.
      </p>
      <ul
        className="animate-rise flex flex-wrap justify-center gap-x-6 gap-y-2 pt-2 text-sm text-silver"
        style={{ animationDelay: '240ms' }}
      >
        {HIGHLIGHTS.map((item) => (
          <li key={item} className="flex items-center gap-1.5">
            <Check className="size-4 text-link" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <a
        href="#kalkulator"
        className="animate-rise mt-2 inline-flex h-12 items-center rounded-full bg-link px-7 text-base font-medium text-accent-foreground transition-opacity hover:opacity-90"
        style={{ animationDelay: '320ms' }}
      >
        Hitung fee Anda
      </a>
      </div>
      <div
        className="animate-rise relative mt-8 aspect-[16/9] w-full max-w-6xl md:mt-4"
        style={{ animationDelay: '400ms' }}
      >
        <Image
          src="/images/harga-hero.png"
          alt="Kalkulator titanium dan tumpukan koin krom"
          fill
          priority
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="object-contain [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
        />
      </div>
    </section>
  )
}

export function MarketBand() {
  return (
    <section
      aria-labelledby="market-band-title"
      className="flex flex-col items-center overflow-hidden border-t border-border pt-24 pb-4 md:pt-32 md:pb-0"
    >
      <Reveal className="relative z-10 flex max-w-2xl flex-col items-center gap-5 px-6 text-center">
        <p className="text-lg font-semibold text-silver">Satu tarif, banyak market</p>
        <h2
          id="market-band-title"
          className="text-chrome font-display text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-balance md:text-7xl"
        >
          Harga lokal. Jangkauan global.
        </h2>
        <p className="max-w-lg text-lg leading-relaxed text-silver text-pretty">
          Setiap market memakai metode pembayaran yang paling dikenal pelanggan setempat, dengan tarif yang dirancang
          agar tetap kompetitif.
        </p>
      </Reveal>
      <Reveal delay={120} className="relative -mt-6 aspect-[16/9] w-full max-w-[1440px] md:-mt-20">
        <Image
          src="/images/about-earth.png"
          alt="Bumi di malam hari dengan lampu kota menyala di Timur Tengah dan Asia"
          fill
          sizes="(min-width: 1440px) 1440px, 100vw"
          className="object-cover"
          style={{
            maskImage:
              'linear-gradient(to bottom, black 55%, transparent), linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 55%, transparent), linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
        />
      </Reveal>
      <Reveal delay={200} className="relative z-10 -mt-10 flex justify-center gap-16 px-6 md:-mt-20 md:gap-24">
        <div className="flex flex-col items-center gap-1">
          <span className="font-display text-5xl font-semibold tracking-[-0.04em] md:text-6xl">18</span>
          <span className="text-sm text-silver">market aktif</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="font-display text-5xl font-semibold tracking-[-0.04em] md:text-6xl">0</span>
          <span className="text-sm text-silver">biaya tersembunyi</span>
        </div>
      </Reveal>
    </section>
  )
}

const POLICIES = [
  {
    eyebrow: 'Bayar saat berhasil',
    title: 'Fee per transaksi berhasil.',
    body: 'Fee hanya dikenakan pada transaksi yang sukses. Transaksi gagal atau dibatalkan tidak dikenai biaya.',
    image: '/images/harga-success.png',
    wide: false,
  },
  {
    eyebrow: 'Arah dana',
    title: 'Deposit dipotong. Payout ditambahkan.',
    body: 'Untuk deposit, fee dipotong dari dana masuk. Untuk payout, fee ditambahkan ke nominal yang dikirim.',
    image: '/images/harga-flow.png',
    wide: false,
  },
  {
    eyebrow: 'Volume besar',
    title: 'Semakin besar, semakin hemat.',
    body: 'Bisnis dengan volume tinggi mendapat tarif yang lebih kompetitif, plus settlement T+0 dalam USDT.',
    image: '/images/harga-volume.png',
    wide: true,
  },
]

export function FeePolicy() {
  return (
    <section id="kebijakan" aria-labelledby="kebijakan-title" className="scroll-mt-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6 py-24 md:py-32">
        <Reveal className="flex flex-col gap-4 md:max-w-2xl">
          <h2
            id="kebijakan-title"
            className="font-display text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-balance md:text-6xl"
          >
            Cara fee bekerja.
          </h2>
          <p className="text-lg leading-relaxed text-silver text-pretty">
            Prinsip sederhana yang berlaku di semua market kami.
          </p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {POLICIES.map((p, i) => (
            <Reveal
              key={p.title}
              as="article"
              delay={(i % 2) * 110}
              className={`relative flex flex-col overflow-hidden rounded-[2rem] bg-background after:pointer-events-none after:absolute after:inset-0 after:z-20 after:rounded-[2rem] after:ring-1 after:ring-inset after:ring-border ${
                p.wide ? 'md:col-span-2 md:aspect-[2/1] md:justify-center' : ''
              }`}
            >
              <div className="relative z-10 flex max-w-md flex-col gap-3 p-8 md:p-12">
                <p className="text-sm font-semibold text-silver">{p.eyebrow}</p>
                <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-4xl">
                  {p.title}
                </h3>
                <p className="max-w-xs pt-1 leading-relaxed text-silver text-pretty">{p.body}</p>
              </div>
              <div
                className={
                  p.wide
                    ? 'relative aspect-[16/9] w-full md:absolute md:inset-0 md:aspect-auto'
                    : 'relative mt-auto aspect-[4/3] w-full'
                }
              >
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes={p.wide ? '(min-width: 1152px) 1152px, 100vw' : '(min-width: 768px) 560px, 100vw'}
                  className={
                    p.wide
                      ? 'object-cover object-right'
                      : 'object-cover object-[50%_75%] [mask-image:linear-gradient(to_bottom,transparent,black_45%)]'
                  }
                />
              </div>
            </Reveal>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-silver text-pretty">
          Seluruh angka bersifat estimasi dan dapat berubah sesuai ketentuan penyedia lokal. Tarif final tercantum dalam perjanjian kerja sama.
        </p>
      </div>
    </section>
  )
}

export function HargaCta() {
  return (
    <section
      aria-labelledby="harga-cta-title"
      className="flex flex-col items-center overflow-hidden border-t border-border"
    >
      <Reveal className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 pt-28 text-center md:pt-40">
        <h2
          id="harga-cta-title"
          className="text-chrome font-display text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-balance md:text-7xl"
        >
          Butuh tarif khusus?
        </h2>
        <p className="max-w-lg text-lg leading-relaxed text-silver text-pretty">
          Ceritakan volume dan market Anda. Tim kami akan menyiapkan penawaran yang sesuai dalam 2 hari kerja.
        </p>
        <PartnershipDialog
          label="Dapatkan Penawaran"
          triggerClassName="inline-flex h-12 items-center rounded-full bg-link px-7 text-base font-medium text-accent-foreground transition-opacity hover:opacity-90"
        />
      </Reveal>
      <Reveal delay={150} className="relative -mt-4 aspect-[4/3] w-full max-w-xl md:-mt-8">
        <Image
          src="/images/globe-chrome.png"
          alt="Globe krom dengan peta benua"
          fill
          sizes="(min-width: 640px) 576px, 100vw"
          className="object-cover"
          style={{
            maskImage:
              'linear-gradient(to bottom, black 55%, transparent 92%), linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 55%, transparent 92%), linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
        />
      </Reveal>
    </section>
  )
}
