import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PartnerLocalNav } from '@/components/partner/partner-local-nav'
import { PartnerHero } from '@/components/partner/partner-hero'
import { PartnerBenefits } from '@/components/partner/partner-benefits'
import { PartnerSteps } from '@/components/partner/partner-steps'
import { PartnerStories } from '@/components/partner/partner-stories'
import { PartnerCta } from '@/components/partner/partner-cta'

export const metadata: Metadata = {
  title: 'Partner — CODA Global Payments',
  description:
    'Bermitra dengan CODA: akses audiens yang relevan di 33 negara, potensi pendapatan tambahan, dan dukungan tim kemitraan yang berdedikasi.',
}

export default function PartnerPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-12">
        <PartnerLocalNav />
        <PartnerHero />
        <PartnerBenefits />
        <PartnerSteps />
        <PartnerStories />
        <PartnerCta />
      </main>
      <SiteFooter />
    </>
  )
}
