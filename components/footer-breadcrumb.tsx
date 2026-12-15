'use client'

import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import { LocaleLink as Link, useLocalePath } from '@/components/locale-link'

const PAGE_LABELS: Record<string, string> = {
  '/market': 'Market',
  '/harga': 'Harga',
  '/keamanan': 'Keamanan',
  '/tentang': 'Tentang',
  '/partner': 'Partner',
  '/kontak': 'Kontak',
}

export function FooterBreadcrumb() {
  const { rest: pathname } = useLocalePath()
  const current = PAGE_LABELS[pathname]

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-2.5">
        <li className="flex items-center">
          <Link href="/" aria-label="CODA — beranda" className="opacity-80 transition-opacity hover:opacity-100">
            <Image src="/images/coda-logo.png" alt="" width={640} height={130} className="h-3 w-auto" />
          </Link>
        </li>
        {current ? (
          <li className="flex items-center gap-2.5">
            <ChevronRight className="size-3 text-silver/60" aria-hidden="true" />
            <span aria-current="page" className="text-foreground/90">
              {current}
            </span>
          </li>
        ) : null}
      </ol>
    </nav>
  )
}
