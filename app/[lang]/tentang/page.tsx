import type { Metadata } from 'next'
import { LocaleLink as Link } from '@/components/locale-link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { DualCta } from '@/components/dual-cta'
import { PageLocalNav } from '@/components/page-local-nav'
import { AboutHero } from '@/components/about/about-hero'
import { AboutManifesto } from '@/components/about/about-manifesto'
import { AboutPrinciples } from '@/components/about/about-principles'
import { AboutNumbers } from '@/components/about/about-numbers'

export const metadata: Metadata = {
  title: 'Tentang — CODA Global Payments',
  description:
    'CODA adalah infrastruktur pembayaran global yang menghubungkan bisnis digital dengan pelanggan di seluruh dunia melalui metode pembayaran lokal dan settlement T+0 USDT.',
}

const LINKS = [
  { href: '#misi', label: 'Misi' },
  { href: '#prinsip', label: 'Prinsip' },
  { href: '#pencapaian', label: 'Pencapaian' },
]

export default function TentangPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-12">
        <PageLocalNav
          title="Tentang"
          ariaLabel="Navigasi halaman tentang"
          links={LINKS}
          action={
            <Link
              href="/kontak"
              className="inline-flex items-center rounded-full bg-link px-3.5 py-1 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Hubungi kami
            </Link>
          }
        />
        <AboutHero />
        <AboutManifesto />
        <AboutPrinciples />
        <AboutNumbers />
        <DualCta />
      </main>
      <SiteFooter />
    </>
  )
}
