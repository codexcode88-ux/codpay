import { Reveal } from '@/components/reveal'
import { Benefit, ChapterHeading, CheckList, Details } from './chapter'
import { ParallaxImage } from './parallax-image'

const FLOWS = [
  {
    image: '/images/keamanan-deposit.png',
    alt: 'Koin chrome masuk ke celah brankas titanium',
    label: 'Keamanan Deposit',
    title: 'Setiap dana masuk, terverifikasi.',
    summary: 'Kode unik per transaksi, rekonsiliasi real-time, dan rekening terpisah milik merchant.',
    items: [
      'Nomor Virtual Account dan kode QRIS unik per transaksi, dengan masa berlaku terbatas.',
      'Rekonsiliasi otomatis real-time dengan bank dan e-wallet mitra hingga digit terakhir.',
      'Notifikasi callback ditandatangani secara kriptografis sehingga tidak dapat dipalsukan.',
      'Dana merchant disimpan di rekening terpisah (segregated account).',
      'Deteksi otomatis deposit ganda, nominal tidak sesuai, dan transaksi kedaluwarsa.',
    ],
    benefit: 'Setiap rupiah yang masuk tercatat, tercocokkan, dan terlindungi sejak detik pertama.',
  },
  {
    image: '/images/keamanan-withdraw.png',
    alt: 'Pintu brankas titanium bundar yang sedikit terbuka',
    label: 'Keamanan Withdraw',
    title: 'Setiap dana keluar, disetujui berlapis.',
    summary: 'Rekening terdaftar, MFA wajib, dan persetujuan dua orang sebelum dana bergerak.',
    items: [
      'Daftar rekening tujuan terdaftar (whitelist) dengan masa tunggu untuk rekening baru.',
      'Konfirmasi autentikasi ganda wajib untuk setiap permintaan penarikan.',
      'Alur maker-checker: satu orang mengajukan, orang lain yang berwenang menyetujui.',
      'Batas harian dan velocity limit sesuai profil risiko bisnis.',
      'Penyaringan AML dan daftar sanksi sebelum dana dilepaskan.',
    ],
    benefit: 'Bahkan jika kata sandi bocor, dana tidak dapat dipindahkan tanpa persetujuan yang sah.',
  },
]

export function SecurityFunds() {
  return (
    <section id="dana" aria-labelledby="dana-title" className="scroll-mt-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="dana-title"
          eyebrow="Deposit & Withdraw"
          title={
            <>
              Dana Anda.
              <br />
              <span className="text-silver">Selalu di tempat yang benar.</span>
            </>
          }
          lead="Setiap arah aliran dana dijaga oleh kontrol yang berbeda dan saling menguatkan."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {FLOWS.map((flow, i) => (
            <Reveal
              as="article"
              key={flow.label}
              delay={i * 120}
              className="flex flex-col overflow-hidden rounded-3xl bg-graphite"
            >
              <ParallaxImage
                src={flow.image}
                alt={flow.alt}
                sizes="(min-width: 1024px) 490px, 100vw"
                className="aspect-[4/3]"
              />
              <div className="flex flex-1 flex-col gap-5 p-8 md:p-10">
                <p className="text-sm font-semibold text-link">{flow.label}</p>
                <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance">{flow.title}</h3>
                <p className="text-lg leading-relaxed text-silver text-pretty">{flow.summary}</p>
                <Benefit className="mt-auto">{flow.benefit}</Benefit>
                <Details summary={`Lihat ${flow.items.length} kontrol keamanan`}>
                  <CheckList items={flow.items} />
                </Details>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
