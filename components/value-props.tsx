import Image from 'next/image'
import {
  Building2,
  Code2,
  Gamepad2,
  Landmark,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Store,
  Wallet,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const METHODS: { icon: LucideIcon; label: string }[] = [
  { icon: Wallet, label: 'E-wallet' },
  { icon: Landmark, label: 'Transfer bank' },
  { icon: QrCode, label: 'QR lokal' },
  { icon: Smartphone, label: 'Pulsa operator' },
  { icon: Store, label: 'Gerai ritel' },
  { icon: Building2, label: 'Virtual account' },
]

function Eyebrow({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <p className="flex items-center gap-2 text-sm font-semibold text-silver">
      <span className="flex size-8 items-center justify-center rounded-full bg-foreground/10 text-foreground">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      {children}
    </p>
  )
}

export function ValueProps() {
  return (
    <section id="keunggulan" className="scroll-mt-12" aria-labelledby="keunggulan-title">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <h2
            id="keunggulan-title"
            className="font-display text-4xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-6xl"
          >
            Dibangun untuk sektor
            <br className="hidden md:block" /> yang ditolak sistem lama.
          </h2>
        </Reveal>

        <ul className="grid gap-4 md:grid-cols-3">
          <Reveal
            as="li"
            className="relative flex min-h-96 flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-graphite p-8 md:col-span-2 md:p-10"
          >
            <Image
              src="/images/tile-entertainment.png"
              alt=""
              fill
              sizes="(min-width: 768px) 640px, 100vw"
              className="object-cover object-right opacity-80 md:object-[85%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/70 to-transparent" aria-hidden="true" />
            <div className="relative">
              <Eyebrow icon={Zap}>Akses</Eyebrow>
            </div>
            <div className="relative flex max-w-sm flex-col gap-3">
              <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
                Tanpa diskriminasi sektor.
              </h3>
              <p className="leading-relaxed text-silver">
                Hiburan digital, gaming, dan perdagangan lintas negara mendapat dukungan penuh — bukan
                penolakan otomatis.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/10 px-3 py-1.5 text-xs font-medium">
                  <Gamepad2 className="size-3.5" aria-hidden="true" /> Gaming
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/10 px-3 py-1.5 text-xs font-medium">
                  <ShoppingBag className="size-3.5" aria-hidden="true" /> E-commerce
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal
            as="li"
            delay={90}
            className="flex min-h-96 flex-col justify-between gap-8 rounded-3xl bg-graphite p-8 md:p-10"
          >
            <Eyebrow icon={Wallet}>Lokal</Eyebrow>
            <ul className="grid grid-cols-3 gap-2" aria-label="Contoh metode pembayaran">
              {METHODS.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-2xl bg-background/60 p-2 text-center text-[11px] leading-tight text-silver"
                >
                  <Icon className="size-5 text-foreground" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance">
                Metode pembayaran yang dikenal pelanggan Anda.
              </h3>
            </div>
          </Reveal>

          <Reveal
            as="li"
            delay={180}
            className="flex min-h-96 flex-col justify-between gap-8 rounded-3xl bg-graphite p-8 md:p-10"
          >
            <Eyebrow icon={Code2}>Integrasi</Eyebrow>
            <pre
              aria-hidden="true"
              className="overflow-hidden rounded-2xl bg-background/70 p-4 font-mono text-xs leading-relaxed text-silver"
            >
              <code>
                <span className="text-link">POST</span> /v2/payments{'\n'}
                {'{'}
                {'\n'}
                {'  '}country: <span className="text-foreground">{'"BR"'}</span>,{'\n'}
                {'  '}method: <span className="text-foreground">{'"pix"'}</span>
                {'\n'}
                {'}'}
              </code>
            </pre>
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance">
                Satu API. Banyak pasar.
              </h3>
              <p className="leading-relaxed text-silver">
                Perluas ke kawasan baru tanpa membangun ulang infrastruktur pembayaran.
              </p>
            </div>
          </Reveal>

          <Reveal
            as="li"
            delay={270}
            className="relative flex min-h-96 flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-graphite p-8 md:col-span-2 md:p-10"
          >
            <Image
              src="/images/tile-compliance.png"
              alt=""
              fill
              sizes="(min-width: 768px) 640px, 100vw"
              className="object-cover object-right opacity-80 md:object-[85%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/70 to-transparent" aria-hidden="true" />
            <div className="relative">
              <Eyebrow icon={ShieldCheck}>Tata kelola</Eyebrow>
            </div>
            <div className="relative flex max-w-sm flex-col gap-3">
              <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
                Kepatuhan setara enterprise.
              </h3>
              <p className="leading-relaxed text-silver">
                Rekonsiliasi transparan dan pemantauan transaksi yang dirancang untuk skala korporat.
              </p>
            </div>
          </Reveal>
        </ul>
      </div>
    </section>
  )
}
