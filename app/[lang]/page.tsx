import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { FlagMarquee } from '@/components/flag-marquee'
import { ValueProps } from '@/components/value-props'
import { ScaleStats } from '@/components/scale-stats'
import { GlobalCoverage } from '@/components/global-coverage'
import { DualCta } from '@/components/dual-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <FlagMarquee />
        <ValueProps />
        <ScaleStats />
        <GlobalCoverage />
        <DualCta />
      </main>
      <SiteFooter />
    </>
  )
}
