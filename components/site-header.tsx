import Image from 'next/image'
import { LocaleLink as Link } from '@/components/locale-link'
import { SiteNav } from '@/components/site-nav'
import { LanguageSwitcher } from '@/components/language-switcher'
import { MobileMenu } from '@/components/mobile-menu'

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-background/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between gap-6 px-6 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label="CODA — beranda"
          className="flex items-center justify-self-start opacity-90 transition-opacity hover:opacity-100"
        >
          <Image
            src="/images/coda-logo.png"
            alt="CODA"
            width={640}
            height={130}
            priority
            className="h-4 w-auto"
          />
        </Link>
        <SiteNav />
        <div className="flex items-center gap-3 justify-self-end">
          <LanguageSwitcher id="header-language-switcher" compact />
          <a
            href="https://codanet.co"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap rounded-full bg-foreground px-3.5 py-1 text-xs font-medium text-background transition-opacity hover:opacity-85 md:inline-block"
          >
            Portal Merchant
            <span className="sr-only"> (membuka tab baru)</span>
          </a>
          <MobileMenu />
        </div>
      </div>
      <div className="h-px w-full bg-border" aria-hidden="true" />
    </header>
  )
}
