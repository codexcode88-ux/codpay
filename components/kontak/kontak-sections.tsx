import Image from 'next/image'
import { ArrowUpRight, Briefcase, LifeBuoy, MapPin, MessageCircle, Send, ShieldAlert, TrendingUp } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ContactForm } from '@/components/kontak/contact-form'
import {
  EMAIL_CONTACTS,
  MESSAGING_CONTACTS,
  OFFICE_ADDRESS_LINES,
  OFFICE_MAPS_URL,
  type DepartmentId,
} from '@/lib/contacts'

const LINKS = [
  { href: '#langsung', label: 'Kontak langsung' },
  { href: '#formulir', label: 'Formulir' },
  { href: '#kantor', label: 'Kantor' },
]

const DEPARTMENT_ICONS: Record<DepartmentId, typeof Briefcase> = {
  abuse: ShieldAlert,
  sales: TrendingUp,
  business: Briefcase,
  support: LifeBuoy,
}

const MESSAGING_ICONS = { telegram: Send, whatsapp: MessageCircle } as const

const CARD_CLASS =
  'relative flex w-full overflow-hidden rounded-[1.75rem] bg-background transition-colors after:pointer-events-none after:absolute after:inset-0 after:rounded-[1.75rem] after:ring-1 after:ring-inset after:ring-border hover:after:ring-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export function KontakLocalNav() {
  return (
    <nav
      aria-label="Navigasi halaman kontak"
      className="sticky top-[49px] z-30 border-b border-border bg-background/80 backdrop-blur-xl backdrop-saturate-150"
    >
      <div className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-6 px-6">
        <span className="font-display text-lg font-semibold tracking-[-0.02em] md:text-xl">Kontak</span>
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
          <a
            href="#formulir"
            className="inline-flex items-center rounded-full bg-link px-3.5 py-1 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Kirim pesan
          </a>
        </div>
      </div>
    </nav>
  )
}

export function KontakHero() {
  return (
    <section aria-labelledby="kontak-title" className="flex flex-col items-center overflow-hidden">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 pt-24 text-center md:pt-32">
        <p className="animate-rise text-lg font-semibold text-silver md:text-xl">Hubungi Kami</p>
        <h1
          id="kontak-title"
          className="animate-rise text-chrome font-display text-6xl font-semibold leading-[0.95] tracking-[-0.05em] text-balance md:text-8xl"
          style={{ animationDelay: '80ms' }}
        >
          Mari bicara.
        </h1>
        <p
          className="animate-rise max-w-xl text-lg leading-relaxed text-silver text-pretty md:text-xl"
          style={{ animationDelay: '160ms' }}
        >
          Pertanyaan soal tarif, integrasi, atau akun Anda? Pilih jalur yang paling cepat — tim kami siap membantu.
        </p>
      </div>
      <div
        className="animate-rise relative -mt-4 aspect-[16/9] w-full max-w-5xl md:-mt-16"
        style={{ animationDelay: '240ms' }}
      >
        <Image
          src="/images/kontak-hero.png"
          alt="Pesawat kertas titanium melayang di atas gelembung percakapan krom"
          fill
          priority
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent, black 25%, black 70%, transparent), linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent, black 25%, black 70%, transparent), linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
        />
      </div>
    </section>
  )
}

export function DirectContacts() {
  return (
    <section id="langsung" aria-labelledby="langsung-title" className="scroll-mt-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24 md:pb-32">
        <Reveal className="flex flex-col gap-4 md:max-w-2xl">
          <h2
            id="langsung-title"
            className="font-display text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-balance md:text-6xl"
          >
            Kontak langsung.
          </h2>
          <p className="text-lg leading-relaxed text-silver text-pretty">
            Kirim email ke tim yang tepat, atau chat dengan kami lewat Telegram dan WhatsApp.
          </p>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EMAIL_CONTACTS.map((contact, i) => {
            const Icon = DEPARTMENT_ICONS[contact.id]
            return (
              <Reveal as="li" key={contact.id} delay={i * 80} className="flex">
                <a href={`mailto:${contact.email}`} className={`group ${CARD_CLASS} flex-col`}>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={contact.image}
                      alt={contact.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                      className="object-contain p-6 transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-6 px-7 pb-7">
                    <div className="flex flex-1 flex-col gap-2">
                      <p className="flex items-center gap-2 text-sm font-semibold text-silver">
                        <Icon className="size-4" aria-hidden="true" />
                        {contact.label}
                      </p>
                      <p className="text-base leading-relaxed text-foreground/90 text-pretty">{contact.description}</p>
                    </div>
                    <p className="flex items-center justify-between gap-3 border-t border-border pt-5 text-sm font-medium text-link">
                      <span className="break-all">
                        <span className="sr-only">{`${contact.label}: `}</span>
                        {contact.email}
                      </span>
                      <ArrowUpRight
                        className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </p>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </ul>

        <ul className="grid gap-4 md:grid-cols-2">
          {MESSAGING_CONTACTS.map((contact, i) => {
            const Icon = MESSAGING_ICONS[contact.id]
            return (
              <Reveal as="li" key={contact.id} delay={i * 100} className="flex">
                <a
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group ${CARD_CLASS} items-center`}
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-2 py-7 pl-7 md:py-9 md:pl-9">
                    <p className="flex items-center gap-2 text-sm font-semibold text-silver">
                      <Icon className="size-4" aria-hidden="true" />
                      {contact.label}
                    </p>
                    <p className="font-display text-2xl font-semibold tracking-[-0.03em] whitespace-nowrap lg:text-3xl">
                      {contact.value}
                    </p>
                    <p className="text-sm leading-relaxed text-silver">{contact.description}</p>
                    <p className="flex items-center gap-1 pt-2 text-sm font-medium text-link">
                      {`Buka ${contact.label}`}
                      <ArrowUpRight
                        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span className="sr-only">(membuka tab baru)</span>
                    </p>
                  </div>
                  <div className="relative aspect-square w-32 shrink-0 sm:w-44 lg:w-52">
                    <Image
                      src={contact.image}
                      alt=""
                      fill
                      sizes="208px"
                      className={`object-contain transition-transform duration-700 ease-out ${
                        contact.id === 'whatsapp' ? 'scale-125 group-hover:scale-[1.3]' : 'group-hover:scale-105'
                      }`}
                    />
                  </div>
                </a>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function ContactFormSection() {
  return (
    <section id="formulir" aria-labelledby="formulir-title" className="scroll-mt-28 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24 md:py-32 lg:flex-row lg:gap-16">
        <Reveal className="flex flex-col gap-4 lg:w-2/5 lg:pt-4">
          <h2
            id="formulir-title"
            className="font-display text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-balance md:text-6xl"
          >
            Kirim pesan.
          </h2>
          <p className="text-lg leading-relaxed text-silver text-pretty">
            Ceritakan kebutuhan Anda. Pilih topik, dan pesan akan diarahkan ke tim yang tepat — biasanya kami
            membalas dalam 1 hari kerja.
          </p>
        </Reveal>
        <Reveal delay={120} className="rounded-[2rem] bg-graphite p-7 md:p-10 lg:flex-1">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}

export function OfficeSection() {
  return (
    <section id="kantor" aria-labelledby="kantor-title" className="scroll-mt-28 px-6 pb-24 md:pb-32">
      <Reveal className="relative mx-auto flex max-w-6xl flex-col overflow-hidden rounded-[2rem] bg-graphite md:aspect-[21/9] md:justify-center">
        <div className="relative aspect-[16/9] w-full md:absolute md:inset-0 md:aspect-auto">
          <Image
            src="/images/kontak-office.png"
            alt="Kota Ipoh saat senja dengan perbukitan kapur di latar belakang"
            fill
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover object-right"
          />
          <div
            className="absolute inset-0 hidden bg-gradient-to-r from-graphite via-graphite/75 to-transparent md:block"
            aria-hidden="true"
          />
        </div>
        <div className="relative z-10 flex max-w-md flex-col gap-5 p-8 md:p-14">
          <p className="flex items-center gap-2 text-sm font-semibold text-silver">
            <MapPin className="size-4" aria-hidden="true" />
            Kantor kami
          </p>
          <h2
            id="kantor-title"
            className="font-display text-4xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-5xl"
          >
            Ipoh, Malaysia.
          </h2>
          <address className="text-lg not-italic leading-relaxed text-foreground/90">
            {OFFICE_ADDRESS_LINES.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a
            href={OFFICE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 self-start text-base text-link transition-opacity hover:opacity-80"
          >
            Lihat di Google Maps
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">(membuka tab baru)</span>
          </a>
        </div>
      </Reveal>
    </section>
  )
}
