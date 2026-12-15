import { ChevronDown } from 'lucide-react'
import { FooterBreadcrumb } from '@/components/footer-breadcrumb'
import { LanguageSwitcher } from '@/components/language-switcher'
import { LocaleLink as Link } from '@/components/locale-link'
import { MESSAGING_CONTACTS } from '@/lib/contacts'

type FooterLink = { label: string; href: string; external?: boolean }

const GROUPS: { heading: string; items: FooterLink[] }[] = [
  {
    heading: 'Jelajahi',
    items: [
      { label: 'Beranda', href: '/' },
      { label: 'Market', href: '/market' },
      { label: 'Harga', href: '/harga' },
      { label: 'Kalkulator Fee', href: '/harga#kalkulator' },
    ],
  },
  {
    heading: 'Merchant',
    items: [
      { label: 'Portal Merchant', href: 'https://codanet.co', external: true },
      { label: 'Integrasi Indonesia', href: '/#mulai' },
      { label: 'Ekspansi Internasional', href: '/#mulai' },
      { label: 'Tarif per Market', href: '/harga#tarif' },
    ],
  },
  {
    heading: 'Keamanan',
    items: [
      { label: 'Sertifikasi', href: '/keamanan#sertifikasi' },
      { label: 'Deposit & Withdraw', href: '/keamanan#dana' },
      { label: 'Fraud Detection', href: '/keamanan#fds' },
      { label: 'Lapor Penyalahgunaan', href: 'mailto:abuse@codanet.co' },
    ],
  },
  {
    heading: 'Perusahaan',
    items: [
      { label: 'Tentang CODA', href: '/tentang' },
      { label: 'Program Partner', href: '/partner' },
      { label: 'Kantor', href: '/kontak#kantor' },
      { label: 'Kontak', href: '/kontak' },
    ],
  },
  {
    heading: 'Bantuan',
    items: [
      { label: 'Support', href: 'mailto:support@codanet.co' },
      { label: 'Sales', href: 'mailto:sales@codanet.co' },
      ...MESSAGING_CONTACTS.map((c) => ({ label: c.label, href: c.href, external: true })),
    ],
  },
]

const LEGAL: FooterLink[] = [
  { label: 'Kebijakan Biaya', href: '/harga#kebijakan' },
  { label: 'Keamanan Data', href: '/keamanan#kartu' },
  { label: 'Lapor Penyalahgunaan', href: 'mailto:abuse@codanet.co' },
  { label: 'Kontak', href: '/kontak' },
]

function FooterAnchor({ link, className }: { link: FooterLink; className?: string }) {
  const isInternal = link.href.startsWith('/')
  if (isInternal) {
    return (
      <Link href={link.href} className={className}>
        {link.label}
      </Link>
    )
  }
  return (
    <a
      href={link.href}
      className={className}
      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {link.label}
      {link.external ? <span className="sr-only"> (membuka tab baru)</span> : null}
    </a>
  )
}

const linkClass = 'text-silver transition-colors hover:text-foreground hover:underline underline-offset-2'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-graphite/40 text-xs leading-relaxed">
      <div className="mx-auto flex max-w-5xl flex-col px-6">
        <section aria-label="Catatan" className="flex flex-col gap-3 border-b border-border py-6 text-silver/80">
          <p className="text-pretty">
            Settlement T+0 dalam USDT berlaku untuk merchant terverifikasi dan bergantung pada kebijakan
            kepatuhan serta ketersediaan kanal di masing-masing market.
          </p>
          <p className="text-pretty">
            Fee hanya dikenakan pada transaksi yang berhasil. Tarif, metode pembayaran, dan limit transaksi
            dapat berbeda per market dan dapat berubah sewaktu-waktu. Lihat rincian terbaru di halaman{' '}
            <Link href="/harga" className="text-link hover:underline underline-offset-2">
              Harga
            </Link>
            .
          </p>
        </section>

        <div className="pt-4 pb-2">
          <FooterBreadcrumb />
        </div>

        <nav aria-label="Direktori situs" className="hidden grid-cols-5 gap-8 pt-5 pb-8 md:grid">
          {GROUPS.map((group) => (
            <div key={group.heading} className="flex flex-col gap-3">
              <h2 className="font-semibold text-foreground/90">{group.heading}</h2>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <FooterAnchor link={item} className={linkClass} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <nav aria-label="Direktori situs" className="flex flex-col pt-2 pb-4 md:hidden">
          {GROUPS.map((group) => (
            <details key={group.heading} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-sm text-foreground/90 [&::-webkit-details-marker]:hidden">
                {group.heading}
                <ChevronDown
                  className="size-4 text-silver transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <ul className="flex flex-col gap-3 pb-4 pl-3 text-sm">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <FooterAnchor link={item} className={linkClass} />
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>

        <p className="text-silver md:pt-1">
          {'Cara lain untuk terhubung: '}
          <Link href="/kontak#formulir" className="text-link hover:underline underline-offset-2">
            kirim pesan ke tim kami
          </Link>
          {' atau '}
          <Link href="/kontak#kantor" className="text-link hover:underline underline-offset-2">
            temukan kantor CODA
          </Link>
          {'. Atau email '}
          <a href="mailto:sales@codanet.co" className="text-link hover:underline underline-offset-2">
            sales@codanet.co
          </a>
          .
        </p>

        <div className="mt-4 flex flex-col gap-3 border-t border-border py-5 text-silver md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
            <p>{`Hak Cipta © ${year} CODA. Seluruh hak dilindungi.`}</p>
            <ul className="flex flex-wrap items-center">
              {LEGAL.map((item, i) => (
                <li key={item.label} className="flex items-center">
                  {i > 0 ? (
                    <span className="mx-2.5 h-3 w-px bg-border" aria-hidden="true" />
                  ) : null}
                  <FooterAnchor
                    link={item}
                    className="text-foreground/80 transition-colors hover:text-foreground hover:underline underline-offset-2"
                  />
                </li>
              ))}
            </ul>
          </div>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  )
}
