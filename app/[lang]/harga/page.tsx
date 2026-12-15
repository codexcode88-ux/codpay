import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Reveal } from '@/components/reveal'
import { FeeCalculator } from '@/components/harga/fee-calculator'
import { FeeTable } from '@/components/harga/fee-table'
import { FeePolicy, HargaCta, HargaHero, HargaLocalNav, MarketBand } from '@/components/harga/harga-sections'
import { MARKET_REGIONS } from '@/lib/markets'
import { PRICING, getMarketOptions } from '@/lib/pricing'

export const metadata: Metadata = {
  title: 'Harga — CODA Global Payments',
  description:
    'Tarif transparan untuk deposit dan payout di 18 market. Hitung fee transaksi Anda secara langsung dengan kalkulator CODA.',
}

export default function HargaPage() {
  const regions = MARKET_REGIONS.filter((r) => PRICING.some((m) => m.regionId === r.id))

  return (
    <>
      <SiteHeader />
      <main className="pt-12">
        <HargaLocalNav />
        <HargaHero />

        <section id="kalkulator" aria-labelledby="kalkulator-title" className="scroll-mt-28">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-24 md:pb-32">
            <h2 id="kalkulator-title" className="sr-only">
              Kalkulator fee
            </h2>
            <Reveal>
              <FeeCalculator markets={getMarketOptions()} regions={regions} />
            </Reveal>
          </div>
        </section>

        <section id="tarif" aria-labelledby="tarif-title" className="scroll-mt-28 border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24 md:py-32">
            <Reveal className="flex flex-col gap-4 md:max-w-2xl">
              <h2
                id="tarif-title"
                className="font-display text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-balance md:text-6xl"
              >
                Tarif di setiap market.
              </h2>
              <p className="text-lg leading-relaxed text-silver text-pretty">
                Rincian fee deposit dan payout per metode pembayaran, lengkap dengan batas transaksinya.
              </p>
            </Reveal>
            <FeeTable pricing={PRICING} regions={regions} />
          </div>
        </section>

        <MarketBand />

        <FeePolicy />
        <HargaCta />
      </main>
      <SiteFooter />
    </>
  )
}
