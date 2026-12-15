import Image from 'next/image'
import { Check, X } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ScrollLitText } from '@/components/scroll-lit-text'

const MISSION =
  'Kami percaya setiap bisnis yang sah berhak menerima pembayaran. Di mana pun pelanggannya berada. Apa pun sektornya. Dengan cara yang mereka pilih.'

const OLD_WAY = [
  'Sektor yang dianggap berisiko langsung ditolak',
  'Settlement tertahan berhari-hari',
  'Pelanggan dipaksa memakai metode asing',
]

const CODA_WAY = [
  'Satu integrasi untuk e-wallet, bank, QR, dan kanal lokal',
  'Settlement T+0 langsung dalam USDT',
  'Tata kelola dan kepatuhan setara enterprise',
]

export function AboutManifesto() {
  return (
    <section id="misi" aria-labelledby="misi-title" className="scroll-mt-28 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-28 md:gap-24 md:py-44">
        <div className="mx-auto flex max-w-4xl flex-col gap-10">
          <Reveal>
            <h2 id="misi-title" className="text-base font-semibold text-silver md:text-lg">
              Misi kami
            </h2>
          </Reveal>
          <ScrollLitText
            text={MISSION}
            className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-6xl md:leading-[1.05]"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-5">
          <Reveal className="flex flex-col gap-8 rounded-3xl bg-card p-8 md:col-span-2 md:p-10">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-silver">Dulu</p>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-balance md:text-3xl">
                Dibangun untuk dunia yang lebih kecil.
              </h3>
            </div>
            <ul className="flex flex-col gap-4">
              {OLD_WAY.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-relaxed text-silver">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-foreground/10">
                    <X className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="line-through decoration-foreground/30">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="flex md:col-span-3">
            <div className="relative isolate flex min-h-[28rem] w-full flex-col justify-end overflow-hidden rounded-3xl bg-card p-8 ring-1 ring-border md:p-10">
            <Image
              src="/images/mission-flow.png"
              alt=""
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="-z-20 object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-card via-card/70 to-transparent"
            />
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-accent">Bersama CODA</p>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-balance md:text-4xl">
                  Kami membalik semuanya.
                </h3>
              </div>
              <ul className="flex flex-col gap-4">
                {CODA_WAY.map((item) => (
                  <li key={item} className="flex items-start gap-3 leading-relaxed">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
