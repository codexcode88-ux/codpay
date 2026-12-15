'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const LINKS = [
  { id: 'sertifikasi', label: 'Sertifikasi' },
  { id: 'dana', label: 'Deposit & Withdraw' },
  { id: 'akun', label: 'Akun & MFA' },
  { id: 'api', label: 'API Payin' },
  { id: 'fds', label: 'Fraud Detection' },
  { id: 'kartu', label: 'Data Kartu' },
  { id: 'alur', label: 'Cara Kerja' },
]

export function LocalNav() {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const link of LINKS) {
      const node = document.getElementById(link.id)
      if (node) observer.observe(node)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      aria-label="Bagian halaman keamanan"
      className="sticky top-12 z-30 border-b border-border bg-background/75 backdrop-blur-xl backdrop-saturate-150"
    >
      <div className="mx-auto flex h-12 max-w-5xl items-center gap-8 px-6">
        <p className="hidden shrink-0 font-display text-lg font-semibold tracking-[-0.02em] md:block">Keamanan</p>
        <ul className="-mx-2 flex flex-1 items-center gap-1 overflow-x-auto md:justify-end [scrollbar-width:none]">
          {LINKS.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id} className="shrink-0">
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'block rounded-full px-3 py-1 text-xs transition-colors duration-300',
                    isActive ? 'bg-foreground text-background' : 'text-silver hover:text-foreground',
                  )}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
