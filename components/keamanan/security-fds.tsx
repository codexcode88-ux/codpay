import { Reveal } from '@/components/reveal'
import { Benefit, ChapterHeading } from './chapter'
import { ParallaxImage } from './parallax-image'
import { RiskMeter } from './risk-meter'

const SIGNALS = [
  { name: 'Sidik jari perangkat', detail: 'Mengenali perangkat yang pernah terlibat penipuan.' },
  { name: 'Reputasi IP & lokasi', detail: 'Mendeteksi proxy, VPN berisiko, dan lokasi janggal.' },
  { name: 'Velocity', detail: 'Menangkap lonjakan transaksi tidak wajar.' },
  { name: 'Biometrik perilaku', detail: 'Membedakan manusia dari bot lewat pola interaksi.' },
  { name: 'Analisis jaringan', detail: 'Memetakan keterkaitan akun untuk membongkar sindikat.' },
  { name: 'Intelijen BIN', detail: 'Menilai penerbit, jenis kartu, dan riwayat risikonya.' },
]

const DECISIONS = [
  { label: 'Disetujui', fill: 'bg-foreground group-data-[visible=true]:w-[86%]', text: 'Risiko rendah diteruskan tanpa hambatan.' },
  { label: 'Ditinjau', fill: 'bg-link group-data-[visible=true]:w-[42%]', text: 'Sinyal ambigu memicu verifikasi seperti 3D Secure.' },
  { label: 'Diblokir', fill: 'bg-destructive group-data-[visible=true]:w-[14%]', text: 'Pola penipuan dihentikan sebelum dana bergerak.' },
]

export function SecurityFds() {
  return (
    <section id="fds" aria-labelledby="fds-title" className="scroll-mt-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="fds-title"
          eyebrow="Fraud Detection System · AI/ML"
          title={
            <>
              Kecerdasan yang
              <br />
              <span className="text-chrome">tidak pernah tidur.</span>
            </>
          }
          lead="Setiap transaksi dinilai dalam milidetik, sebelum dana berpindah."
        />

        <Reveal className="relative overflow-hidden rounded-3xl bg-graphite">
          <ParallaxImage
            src="/images/keamanan-fds.png"
            alt="Chip prosesor dengan sirkuit perak, mewakili mesin AI pendeteksi penipuan"
            sizes="(min-width: 1024px) 976px, 100vw"
            className="aspect-[4/5] sm:aspect-[16/10]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent md:bg-gradient-to-r"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex flex-col justify-end gap-6 p-6 md:flex-row md:items-end md:justify-between md:p-12">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-link">Skor risiko real-time</p>
              <p className="max-w-sm font-display text-3xl font-semibold tracking-[-0.03em] text-balance md:text-4xl">
                Satu keputusan. Ratusan pertimbangan.
              </p>
            </div>
            <RiskMeter className="hidden sm:flex" />
          </div>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-5">
          <Reveal as="article" className="flex flex-col gap-6 rounded-3xl bg-graphite p-8 md:p-10 lg:col-span-3">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance">
              Sinyal yang dibaca di setiap transaksi.
            </h3>
            <dl className="grid gap-3 sm:grid-cols-2">
              {SIGNALS.map((signal) => (
                <div
                  key={signal.name}
                  className="flex flex-col gap-1 rounded-2xl bg-foreground/5 p-4 transition-colors duration-300 hover:bg-foreground/10"
                >
                  <dt className="font-semibold">{signal.name}</dt>
                  <dd className="text-sm leading-snug text-silver">{signal.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal
            as="article"
            delay={110}
            className="group flex flex-col gap-8 rounded-3xl bg-graphite p-8 md:p-10 lg:col-span-2"
          >
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance">
              Tiga kemungkinan keputusan.
            </h3>
            <ul className="flex flex-col gap-6">
              {DECISIONS.map((d, i) => (
                <li key={d.label} className="flex flex-col gap-2">
                  <p className="text-sm font-semibold">{d.label}</p>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/10" aria-hidden="true">
                    <div
                      className={`h-full w-0 rounded-full transition-[width] duration-[1600ms] ease-out ${d.fill}`}
                      style={{ transitionDelay: `${400 + i * 200}ms` }}
                    />
                  </div>
                  <p className="text-sm leading-relaxed text-silver">{d.text}</p>
                </li>
              ))}
            </ul>
            <Benefit className="mt-auto">
              Pelanggan sah membayar tanpa gangguan, bisnis Anda terlindung dari chargeback.
            </Benefit>
          </Reveal>
        </div>

        <Reveal>
          <p className="mx-auto max-w-3xl text-center font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-balance md:text-3xl">
            Model terus belajar dari setiap transaksi lintas negara.{' '}
            <span className="text-silver">
              Ancaman di satu market langsung memperkuat perlindungan di market lainnya, dipantau analis
              risiko 24/7.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
