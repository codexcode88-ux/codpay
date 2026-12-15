import type { ReactNode } from 'react'

type PageLocalNavProps = {
  title: string
  ariaLabel: string
  links: { href: string; label: string }[]
  action: ReactNode
}

export function PageLocalNav({ title, ariaLabel, links, action }: PageLocalNavProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className="sticky top-[49px] z-30 border-b border-border bg-background/80 backdrop-blur-xl backdrop-saturate-150"
    >
      <div className="mx-auto flex h-13 max-w-5xl items-center justify-between gap-6 px-6">
        <span className="font-display text-lg font-semibold tracking-[-0.02em] md:text-xl">{title}</span>
        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-xs text-silver md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {action}
        </div>
      </div>
    </nav>
  )
}
