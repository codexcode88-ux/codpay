import Image from 'next/image'
import { ChevronRight, Landmark, QrCode, Wallet } from 'lucide-react'
import { Flag } from '@/components/flag'
import { PartnershipDialog } from '@/components/partnership-dialog'
import { Reveal } from '@/components/reveal'

export function DualCta() {
  return (
    <section id="mulai" className="scroll-mt-28 border-t border-border" aria-labelledby="mulai-title">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <Reveal className="flex flex-col items-center text-center">
          <h2
            id="mulai-title"
            className="font-display text-4xl font-semibold tracking-[-0.03em] text-balance md:text-6xl"
          >
            Pilih jalur Anda.
          </h2>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal
            as="article"
            className="flex min-h-[28rem] flex-col items-center justify-between gap-12 rounded-3xl bg-foreground px-8 py-14 text-center text-background"
          >
            <div className="flex flex-col items-center gap-4">
              <Flag code="ID" className="mb-2 h-14 w-auto rounded-lg shadow-lg ring-0" />
              <p className="text-sm font-semibold text-background/60">Pasar Indonesia</p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
                Integrasi langsung untuk merchant domestik.
              </h3>
              <p className="max-w-sm leading-relaxed text-background/70">
                Daftarkan bisnis, aktifkan metode pembayaran lokal, dan mulai bertransaksi.
              </p>
              <ul className="flex flex-wrap justify-center gap-2 pt-2 text-sm">
                {[
                  { icon: Wallet, label: 'E-wallet' },
                  { icon: QrCode, label: 'QRIS' },
                  { icon: Landmark, label: 'Virtual account' },
                ].map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full bg-background/10 px-3 py-1.5 font-medium"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="https://codanet.co"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 rounded-full bg-background px-6 py-3 text-base font-medium text-foreground transition-opacity hover:opacity-85"
            >
              Akses Portal Merchant
              <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              <span className="sr-only">(membuka tab baru)</span>
            </a>
          </Reveal>

          <Reveal
            as="article"
            delay={120}
            className="flex min-h-[28rem] flex-col items-center justify-between gap-12 rounded-3xl bg-graphite px-8 py-14 text-center"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="relative mb-2 size-20">
                <Image src="/images/globe-chrome.png" alt="" fill sizes="80px" className="mask-soft object-contain" />
              </div>
              <p className="text-sm font-semibold text-silver">Pasar Internasional</p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
                Kemitraan strategis lintas negara.
              </h3>
              <p className="max-w-sm leading-relaxed text-silver">
                Rancang solusi khusus bersama tim kemitraan global kami untuk 32 pasar internasional.
              </p>
              <div className="flex items-center pt-2" aria-hidden="true">
                {['BR', 'IN', 'SA', 'TR', 'KE', 'MX', 'KR'].map((code) => (
                  <Flag key={code} code={code} className="-ml-2 size-8 rounded-full ring-2 ring-graphite first:ml-0" />
                ))}
              </div>
            </div>
            <PartnershipDialog triggerClassName="inline-flex items-center rounded-full bg-link px-6 py-3 text-base font-medium text-accent-foreground transition-opacity hover:opacity-90" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
