import { BadgeCheck } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ScrollLitText } from '@/components/scroll-lit-text'
import { ChapterHeading, Details } from './chapter'
import { ParallaxImage } from './parallax-image'

const SUPPORTING = [
  {
    name: 'ISO/IEC 27001',
    tag: 'Tata kelola',
    title: 'Keamanan sebagai sistem yang hidup.',
    body: 'Penilaian risiko berkala, kebijakan terdokumentasi, kontrol akses, manajemen insiden, dan perbaikan berkelanjutan di seluruh organisasi.',
  },
  {
    name: 'SOC 2 Type II',
    tag: 'Bukti operasional',
    title: 'Kontrol yang terbukti bekerja, setiap hari.',
    body: 'Auditor independen menguji efektivitas kontrol keamanan, ketersediaan, dan kerahasiaan secara berkelanjutan sepanjang periode observasi.',
  },
]

const SYNERGY = [
  { label: 'PCI DSS v4.0', question: 'Melindungi apa?', answer: 'Data pemegang kartu dan setiap sistem yang memprosesnya.' },
  { label: 'ISO/IEC 27001', question: 'Mengatur bagaimana?', answer: 'Cara organisasi mengelola risiko dan terus memperbaiki kontrol.' },
  { label: 'SOC 2 Type II', question: 'Membuktikan apa?', answer: 'Bahwa kontrol benar-benar berjalan efektif dari waktu ke waktu.' },
]

export function SecurityCertifications() {
  return (
    <section id="sertifikasi" aria-labelledby="sertifikasi-title" className="scroll-mt-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-20 px-6 py-28 md:py-40">
        <ScrollLitText
          text="Keamanan bukan fitur yang kami tambahkan di akhir. Ia adalah fondasi tempat setiap baris kode, setiap proses, dan setiap keputusan di CODA dibangun."
          className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-5xl"
        />

        <ChapterHeading
          id="sertifikasi-title"
          eyebrow="Sertifikasi"
          title={
            <>
              Tiga standar global.
              <br />
              <span className="text-silver">Satu komitmen.</span>
            </>
          }
          lead="Perlindungan Anda diverifikasi dari tiga sudut berbeda oleh auditor independen."
        />

        <Reveal as="article" className="grid overflow-hidden rounded-3xl bg-graphite md:grid-cols-2">
          <ParallaxImage
            src="/images/keamanan-cert.png"
            alt="Medali titanium dengan emblem perisai, simbol sertifikasi PCI DSS Level 1"
            sizes="(min-width: 768px) 490px, 100vw"
            className="aspect-square md:aspect-auto md:min-h-[34rem]"
          />
          <div className="flex flex-col justify-center gap-8 p-8 md:p-12">
            <p className="flex items-center gap-2 text-sm font-semibold text-silver">
              <BadgeCheck className="size-4 text-link" aria-hidden="true" />
              PCI DSS · Service Provider
            </p>
            <div className="flex items-end gap-8" aria-label="Level 1, versi 4.0">
              <div className="flex flex-col" aria-hidden="true">
                <span className="text-chrome font-display text-8xl font-semibold leading-none tracking-[-0.05em] md:text-9xl">
                  L1
                </span>
                <span className="pt-2 text-sm text-silver">Level tertinggi</span>
              </div>
              <div className="flex flex-col" aria-hidden="true">
                <span className="text-chrome font-display text-8xl font-semibold leading-none tracking-[-0.05em] md:text-9xl">
                  4.0
                </span>
                <span className="pt-2 text-sm text-silver">Versi terbaru</span>
              </div>
            </div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance md:text-3xl">
              Sertifikasi tertinggi untuk penyedia layanan pembayaran.
            </h3>
            <Details summary="Apa artinya Level 1 v4.0?">
              <p className="leading-relaxed text-silver text-pretty">
                Divalidasi setiap tahun oleh Qualified Security Assessor (QSA) independen melalui Report
                on Compliance (ROC) lengkap. Versi 4.0 menghadirkan persyaratan lebih ketat untuk
                autentikasi multifaktor, enkripsi, dan pemantauan berkelanjutan.
              </p>
            </Details>
          </div>
        </Reveal>

        <div className="-mt-16 grid gap-4 md:grid-cols-2">
          {SUPPORTING.map((cert, i) => (
            <Reveal
              as="article"
              key={cert.name}
              delay={i * 110}
              className="flex flex-col gap-4 rounded-3xl bg-graphite p-8 transition-transform duration-500 hover:-translate-y-1 md:p-10"
            >
              <span className="self-start rounded-full bg-foreground/10 px-3 py-1 text-xs font-medium text-silver">
                {cert.tag}
              </span>
              <p className="font-display text-3xl font-semibold tracking-[-0.03em]">{cert.name}</p>
              <h3 className="text-lg font-semibold text-balance">{cert.title}</h3>
              <p className="leading-relaxed text-silver text-pretty">{cert.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-col gap-10">
          <Reveal>
            <h3 className="text-center font-display text-2xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
              Bagaimana ketiganya saling melengkapi.
            </h3>
          </Reveal>
          <dl className="grid gap-10 md:grid-cols-3">
            {SYNERGY.map((item, i) => (
              <Reveal key={item.label} delay={i * 120} className="flex flex-col items-center gap-2 text-center">
                <dt className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-link">{item.label}</span>
                  <span className="font-display text-2xl font-semibold tracking-[-0.02em]">{item.question}</span>
                </dt>
                <dd className="max-w-xs leading-relaxed text-silver text-pretty">{item.answer}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
