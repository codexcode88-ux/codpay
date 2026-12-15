import { Reveal } from '@/components/reveal'

const CASE_RESULTS = [
  { value: '3×', label: 'pertumbuhan transaksi dalam 6 bulan' },
  { value: '+40%', label: 'tingkat konversi pembayaran' },
  { value: '5', label: 'pasar baru dalam satu kuartal' },
]

const TESTIMONIALS = [
  {
    quote:
      'Tim CODA memahami kebutuhan kami sejak percakapan pertama. Proses integrasinya mulus, dan dukungan mereka benar-benar terasa.',
    name: 'Rina Wijaya',
    role: 'Head of Partnerships, platform game digital',
  },
  {
    quote:
      'Kemitraan ini membuka pendapatan baru yang sebelumnya tidak terjangkau. Laporannya transparan, jadi kami selalu tahu posisi kami.',
    name: 'Daniel Hartono',
    role: 'Founder, marketplace lintas negara',
  },
  {
    quote:
      'Dalam hitungan minggu kami sudah menerima pembayaran lokal di pasar baru. Rasanya seperti punya tim ekspansi sendiri.',
    name: 'Maya Santoso',
    role: 'COO, layanan streaming musik',
  },
]

export function PartnerStories() {
  return (
    <section id="cerita" aria-labelledby="cerita-title" className="scroll-mt-28 bg-graphite/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 py-24 md:py-32">
        <Reveal className="mx-auto flex max-w-3xl flex-col gap-4 px-6 text-center">
          <h2
            id="cerita-title"
            className="font-display text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-balance md:text-7xl"
          >
            Hasil yang <span className="text-silver">berbicara.</span>
          </h2>
        </Reveal>

        <Reveal as="article" className="mx-4 flex flex-col gap-12 rounded-[2rem] bg-background p-8 md:mx-6 md:p-14">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold text-link">Studi Kasus</p>
            <h3 className="max-w-3xl font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-5xl">
              Platform streaming regional menembus Asia Tenggara dan Amerika Latin.
            </h3>
            <p className="max-w-2xl text-lg leading-relaxed text-silver text-pretty">
              Bersama CODA, mereka mengaktifkan e-wallet, QR, dan transfer bank lokal di lima pasar baru — tanpa
              membangun infrastruktur sendiri.
            </p>
          </div>
          <dl className="grid gap-10 sm:grid-cols-3">
            {CASE_RESULTS.map((r) => (
              <div key={r.label} className="flex flex-col gap-2">
                <dt className="order-2 text-sm leading-relaxed text-silver">{r.label}</dt>
                <dd className="text-chrome order-1 font-display text-6xl font-semibold leading-none tracking-[-0.05em] md:text-7xl">
                  {r.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="flex flex-col gap-4">
          <ul
            tabIndex={0}
            aria-label="Testimoni mitra, geser untuk melihat lainnya"
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] focus-visible:outline-2 md:px-6 [&::-webkit-scrollbar]:hidden"
          >
            {TESTIMONIALS.map((t) => (
              <li
                key={t.name}
                className="flex w-[85%] shrink-0 snap-center flex-col justify-between gap-12 rounded-[2rem] bg-background p-8 md:w-[46%] md:p-12"
              >
                <figure className="flex h-full flex-col justify-between gap-12">
                  <blockquote className="font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-pretty md:text-3xl">
                    {`“${t.quote}”`}
                  </blockquote>
                  <figcaption className="flex flex-col gap-0.5">
                    <span className="font-semibold">{t.name}</span>
                    <span className="text-sm text-silver">{t.role}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="px-6 text-center text-xs text-silver">
            Studi kasus dan testimoni di atas merupakan ilustrasi umum.
          </p>
        </div>
      </div>
    </section>
  )
}
