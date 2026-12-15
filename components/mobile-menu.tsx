'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight } from 'lucide-react'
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
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="-mr-1.5 flex size-8 items-center justify-center rounded-full text-foreground/80 transition-colors hover:text-foreground md:hidden"
      >
        <span aria-hidden="true" className="relative block h-2 w-5">
          <span
            className={cn(
              'absolute inset-x-0 top-0 h-px rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none',
              open && 'translate-y-[3.5px] rotate-45',
            )}
          />
          <span
            className={cn(
              'absolute inset-x-0 bottom-0 h-px rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none',
              open && '-translate-y-[3.5px] -rotate-45',
            )}
          />
        </span>
      </button>

      {mounted &&
        createPortal(
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            aria-hidden={!open}
            inert={!open}
            className={cn(
              'fixed inset-x-0 bottom-0 top-12 z-30 flex flex-col bg-background transition-[transform,opacity,visibility] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none md:hidden',
              open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-full opacity-0',
            )}
          >
            <nav data-lenis-prevent aria-label="Navigasi seluler" className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="flex flex-col">
                {NAV.map((item, index) => {
                  const isActive = pathname === item.href
                  return (
                    <li
                      key={item.href}
                      className={cn(
                        'border-b border-border/60 transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none',
                        open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0',
                      )}
                      style={{ transitionDelay: open ? `${150 + index * 40}ms` : '0ms' }}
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
