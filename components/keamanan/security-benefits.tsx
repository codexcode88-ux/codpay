import { Reveal } from '@/components/reveal'
import { ChapterHeading, CheckList } from './chapter'
import { ParallaxImage } from './parallax-image'

const AUDIENCES = [
  {
    image: '/images/keamanan-business.png',
    alt: 'Pemilik usaha memeriksa tablet di tokonya',
    label: 'Untuk pemilik bisnis',
    title: 'Fokus pada pertumbuhan, bukan risiko.',
    items: [
      'Kerugian penipuan dan chargeback ditekan sejak awal.',
      'Uji tuntas vendor lebih cepat dengan sertifikasi global.',
      'Beban kepatuhan PCI di sisi Anda berkurang drastis.',
    ],
  },
  {
    image: '/images/keamanan-developer.png',
    alt: 'Developer menulis kode di laptop pada malam hari',
    label: 'Untuk developer',
    title: 'Aman secara bawaan, mudah diintegrasikan.',
    items: [
      'HMAC, idempotency, dan webhook terverifikasi sudah standar.',
      'Sandbox terpisah untuk menguji tanpa risiko.',
      'Tidak perlu menyimpan data kartu mentah.',
    ],
  },
  {
    image: '/images/keamanan-customer.png',
    alt: 'Pelanggan membayar dengan smartphone di kafe',
    label: 'Untuk pengguna akhir',
    title: 'Membayar dengan tenang, setiap saat.',
    items: [
      'Data kartu dan identitas tidak pernah terekspos.',
      'Checkout tetap cepat berkat autentikasi berbasis risiko.',
      'Perlindungan aktif dari pengambilalihan akun.',
    ],
  },
]

export function SecurityBenefits() {
  return (
    <section aria-labelledby="manfaat-title">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="manfaat-title"
          eyebrow="Manfaat"
          title={
            <>
              Dibangun untuk semua
              <br />
              <span className="text-silver">yang bergantung padanya.</span>
            </>
          }
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {AUDIENCES.map((a, i) => (
            <Reveal
              as="li"
              key={a.label}
              delay={i * 120}
              className="group flex flex-col overflow-hidden rounded-3xl bg-graphite"
            >
              <ParallaxImage
                src={a.image}
                alt={a.alt}
                sizes="(min-width: 768px) 320px, 100vw"
                className="aspect-[4/3]"
                imageClassName="grayscale-[30%] transition-[filter] duration-700 group-hover:grayscale-0"
              />
              <div className="flex flex-col gap-4 p-8">
                <p className="text-sm font-semibold text-link">{a.label}</p>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance">{a.title}</h3>
                <CheckList items={a.items} className="text-sm" />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
