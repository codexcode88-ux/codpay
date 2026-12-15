import Image from 'next/image'
import { Eye, Globe2, Timer, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const PRINCIPLES: { icon: LucideIcon; label: string; image: string; title: string; body: string }[] = [
  {
    icon: Globe2,
    label: 'Lokal',
    image: '/images/principle-local.png',
    title: 'Lokal di setiap tempat.',
    body: 'Kami tidak memaksa satu cara membayar untuk semua orang. Setiap market hadir dengan metode yang benar-benar dipakai penduduknya.',
  },
  {
    icon: Timer,
    label: 'Kecepatan',
    image: '/images/principle-speed.png',
    title: 'Kecepatan sebagai standar.',
    body: 'Settlement T+0 dalam USDT bukan fitur premium. Itu titik awal. Modal Anda tidak seharusnya tertahan.',
  },
  {
    icon: Eye,
    label: 'Transparansi',
    image: '/images/principle-transparent.png',
    title: 'Transparan sepenuhnya.',
    body: 'Biaya, limit, dan rekonsiliasi terbuka sejak hari pertama. Tidak ada biaya tersembunyi, tidak ada kejutan di akhir bulan.',
  },
]

export function AboutPrinciples() {
  return (
    <section id="prinsip" aria-labelledby="prinsip-title" className="scroll-mt-28 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <p className="text-base font-semibold text-silver md:text-lg">Prinsip</p>
          <h2
            id="prinsip-title"
            className="font-display text-4xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-6xl"
          >
            Sederhana di permukaan.
            <br className="hidden md:block" />{' '}
            <span className="text-silver">Presisi di dalamnya.</span>
          </h2>
        </Reveal>
        <ul className="grid gap-4 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 110}
              className="relative flex min-h-[32rem] flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-graphite p-8 md:p-10"
            >
              <Image
                src={p.image || '/placeholder.svg'}
                alt=""
                fill
                sizes="(min-width: 768px) 330px, 100vw"
                className="object-cover opacity-80"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/70 to-graphite/10"
                aria-hidden="true"
              />
              <p className="relative flex items-center gap-2 text-sm font-semibold text-silver">
                <span className="flex size-8 items-center justify-center rounded-full bg-foreground/10 text-foreground backdrop-blur">
                  <p.icon className="size-4" aria-hidden="true" />
                </span>
                {p.label}
              </p>
              <div className="relative flex flex-col gap-3">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance">
                  {p.title}
                </h3>
                <p className="leading-relaxed text-silver">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
