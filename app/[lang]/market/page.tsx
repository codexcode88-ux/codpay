import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { MarketDirectory } from '@/components/market-directory'
import { DualCta } from '@/components/dual-cta'
import { PageLocalNav } from '@/components/page-local-nav'
import { PartnershipDialog } from '@/components/partnership-dialog'
import { MARKETS } from '@/lib/markets'

export const metadata: Metadata = {
  title: 'Market yang Didukung — CODA Global Payments',
  description:
    'Daftar market, metode pembayaran, biaya pay-in dan pay-out, limit transaksi, serta settlement T+0 USDT yang didukung CODA.',
}

const LINKS = [
  { href: '#direktori', label: 'Direktori' },
  { href: '#mulai', label: 'Mulai Integrasi' },
]

export default function MarketPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-12">
        <PageLocalNav
          title="Market"
          ariaLabel="Navigasi halaman market"
          links={LINKS}
          action={
            <PartnershipDialog
              label="Bermitra"
              triggerClassName="inline-flex items-center rounded-full bg-link px-3.5 py-1 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90"
            />
          }
        />
        <section aria-labelledby="market-title">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 pt-24 pb-16 text-center md:pt-32 md:pb-20">
            <p className="animate-rise text-base font-semibold text-silver md:text-lg">Market</p>
            <h1
              id="market-title"
              className="animate-rise font-display text-5xl font-semibold leading-[1.05] tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl"
              style={{ animationDelay: '120ms' }}
            >
              <span className="block">{`${MARKETS.length} market.`}</span>
              <span className="text-chrome block">Satu integrasi.</span>
            </h1>
            <p
              className="animate-rise max-w-2xl text-lg leading-relaxed text-silver text-pretty"
              style={{ animationDelay: '240ms' }}
            >
              Metode pembayaran lokal, biaya, dan limit transaksi untuk setiap market yang didukung
              CODA — dengan settlement T+0 dalam USDT dan dukungan traffic FTD maupun Trusted.
            </p>
          </div>
        </section>
        <MarketDirectory />
        <DualCta />
      </main>
      <SiteFooter />
    </>
  )
}
