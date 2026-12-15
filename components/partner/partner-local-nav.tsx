import { PartnershipDialog } from '@/components/partnership-dialog'

const LINKS = [
  { href: '#manfaat', label: 'Manfaat' },
  { href: '#cara-bergabung', label: 'Cara Bergabung' },
  { href: '#cerita', label: 'Cerita Mitra' },
]

export function PartnerLocalNav() {
  return (
    <nav
      aria-label="Navigasi halaman kemitraan"
      className="sticky top-[49px] z-30 border-b border-border bg-background/80 backdrop-blur-xl backdrop-saturate-150"
    >
      <div className="mx-auto flex h-13 max-w-5xl items-center justify-between gap-6 px-6">
        <span className="font-display text-lg font-semibold tracking-[-0.02em] md:text-xl">Kemitraan</span>
        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-xs text-silver md:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <PartnershipDialog
            label="Bermitra"
            triggerClassName="inline-flex items-center rounded-full bg-link px-3.5 py-1 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90"
          />
        </div>
      </div>
    </nav>
  )
}
