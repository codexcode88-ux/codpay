import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { Benefit, ChapterHeading, Details } from './chapter'
import { ParallaxImage } from './parallax-image'
import { TokenMorph } from './token-morph'

const PCI_GOALS = [
  { title: 'Jaringan yang aman', body: 'Firewall, segmentasi jaringan, dan sistem yang diperkeras.' },
  { title: 'Perlindungan data akun', body: 'Enkripsi AES-256 saat disimpan dan saat ditransmisikan.' },
  { title: 'Manajemen kerentanan', body: 'Patch rutin, pemindaian berkala, dan pengembangan aman.' },
  { title: 'Kontrol akses ketat', body: 'Need-to-know, identitas unik, dan MFA untuk setiap akses.' },
  { title: 'Pemantauan & pengujian', body: 'Logging terpusat, uji penetrasi, dan deteksi intrusi.' },
  { title: 'Kebijakan keamanan', body: 'Program keamanan terdokumentasi dan dilatih ke seluruh tim.' },
]

const THREEDS_STEPS = [
  { title: 'Data dibagikan ke bank', body: 'Lebih dari seratus elemen data dikirim aman via EMV 3DS 2.x.' },
  { title: 'Frictionless', body: 'Risiko rendah disetujui di latar belakang tanpa langkah tambahan.' },
  { title: 'Challenge', body: 'Transaksi berisiko meminta OTP atau biometrik di aplikasi bank.' },
]

export function SecurityCardData() {
  return (
    <section id="kartu" aria-labelledby="kartu-title" className="scroll-mt-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="kartu-title"
          eyebrow="PCI DSS · Tokenization · 3D Secure"
          title={
            <>
              Data kartu yang
              <br />
              <span className="text-silver">tak pernah terlihat.</span>
            </>
          }
          lead="Standar kepatuhan global, token pengganti data sensitif, dan verifikasi langsung oleh bank."
        />

        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal as="article" className="relative flex min-h-[38rem] flex-col justify-end overflow-hidden rounded-3xl bg-graphite">
            <Image
              src="/images/keamanan-token.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 490px, 100vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/80 to-transparent" aria-hidden="true" />
            <div className="relative flex flex-col gap-6 p-8 md:p-10">
              <p className="text-sm font-semibold text-link">Tokenization</p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance">
                Nomor kartu diganti token tanpa makna.
              </h3>
              <TokenMorph />
              <Benefit>Pelanggan dapat menyimpan kartu tanpa risiko nomornya bocor.</Benefit>
              <Details summary="Bagaimana cara kerjanya?">
                <p className="leading-relaxed text-silver text-pretty">
                  Data kartu asli disimpan di vault terenkripsi dengan Hardware Security Module (HSM).
                  Sistem Anda hanya menerima token yang tidak berguna bagi peretas, sekaligus memperkecil
                  cakupan kepatuhan PCI di sisi merchant.
                </p>
              </Details>
            </div>
          </Reveal>

          <Reveal as="article" delay={110} className="flex flex-col overflow-hidden rounded-3xl bg-graphite">
            <ParallaxImage
              src="/images/keamanan-3ds.png"
              alt="Kartu pembayaran titanium dan smartphone dengan tanda centang verifikasi bank"
              sizes="(min-width: 1024px) 490px, 100vw"
              className="aspect-[4/3]"
            />
            <div className="flex flex-1 flex-col gap-6 p-8 md:p-10">
              <p className="text-sm font-semibold text-link">Protokol 3D Secure 2</p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance">
                Bank pemegang kartu ikut menjaga.
              </h3>
              <ol className="flex flex-col gap-4">
                {THREEDS_STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-semibold text-background">
                      {i + 1}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <p className="font-semibold">{step.title}</p>
                      <p className="text-sm leading-relaxed text-silver">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Benefit className="mt-auto">
                Hanya pemilik kartu sah yang dapat bertransaksi, dan merchant mendapat liability shift atas
                chargeback penipuan.
              </Benefit>
            </div>
          </Reveal>
        </div>

        <Reveal as="article" className="flex flex-col gap-6 rounded-3xl bg-foreground p-8 text-background md:flex-row md:items-center md:justify-between md:p-12">
          <div className="flex flex-col gap-3 md:max-w-md">
            <p className="text-sm font-semibold text-background/60">Kepatuhan Standar Global PCI DSS</p>
            <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance md:text-4xl">
              Enam tujuan. Dua belas persyaratan. Diaudit setiap tahun.
            </h3>
          </div>
          <p className="leading-relaxed text-background/70 text-pretty md:max-w-sm">
            Standar yang ditetapkan Visa, Mastercard, American Express, Discover, dan JCB. Data kartu
            pelanggan Anda dijaga dengan standar jaringan kartu global itu sendiri.
          </p>
        </Reveal>

        <ul className="-mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PCI_GOALS.map((goal, i) => (
            <Reveal
              as="li"
              key={goal.title}
              delay={i * 70}
              className="flex flex-col gap-1 rounded-2xl bg-graphite p-6"
            >
              <p className="font-semibold">{goal.title}</p>
              <p className="text-sm leading-relaxed text-silver">{goal.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
