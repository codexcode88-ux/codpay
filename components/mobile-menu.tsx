'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { LocaleLink as Link, useLocalePath } from '@/components/locale-link'
import { NAV } from '@/components/site-nav'
import { cn } from '@/lib/utils'

export function MobileMenu() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { rest: pathname } = useLocalePath()

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buka menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="-mr-1.5 flex size-8 items-center justify-center rounded-full text-foreground/80 transition-colors hover:text-foreground md:hidden"
      >
        <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
            <span className="h-px w-full rounded-full bg-current" />
            <span className="h-px w-full rounded-full bg-current" />
          </span>
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="fixed inset-0 z-50 flex flex-col bg-background md:hidden"
          >
            <div className="flex h-12 items-center justify-between border-b border-border px-6">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
                autoFocus
                className="-mr-1.5 flex size-8 items-center justify-center rounded-full text-foreground/80 transition-colors hover:text-foreground"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Navigasi seluler" className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="flex flex-col">
                {NAV.map((item, index) => {
                  const isActive = pathname === item.href
                  return (
                    <li
                      key={item.href}
                      className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both border-b border-border/60"
                      style={{ animationDelay: `${index * 40}ms` }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between py-4 text-2xl font-medium tracking-tight transition-colors',
                          isActive ? 'text-foreground' : 'text-foreground/70 hover:text-foreground',
                        )}
                      >
                        {item.label}
                        {isActive && (
                          <span className="size-1.5 rounded-full bg-foreground" aria-hidden="true" />
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="border-t border-border px-6 py-5">
              <a
                href="https://codanet.co"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-1.5 rounded-full bg-foreground px-4 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                Portal Merchant
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only"> (membuka tab baru)</span>
              </a>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
