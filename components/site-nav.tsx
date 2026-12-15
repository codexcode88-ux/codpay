'use client'

import { LocaleLink as Link, useLocalePath } from '@/components/locale-link'
import { cn } from '@/lib/utils'

export const NAV = [
  { href: '/market', label: 'Market' },
  { href: '/harga', label: 'Harga' },
  { href: '/keamanan', label: 'Keamanan' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/partner', label: 'Partner' },
  { href: '/kontak', label: 'Kontak' },
]

export function SiteNav() {
  const { rest: pathname } = useLocalePath()

  return (
    <nav aria-label="Navigasi utama" className="hidden md:block">
      <ul className="flex items-center gap-8 lg:gap-11">
        {NAV.map((item) => {
          const isActive = pathname === item.href
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'whitespace-nowrap text-xs tracking-[-0.01em] transition-colors',
                  isActive ? 'text-foreground' : 'text-foreground/70 hover:text-foreground',
                )}
              >
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
