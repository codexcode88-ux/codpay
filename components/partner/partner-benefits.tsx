import Image from 'next/image'
import { Reveal } from '@/components/reveal'

function TileHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold text-silver">{eyebrow}</p>
      <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-4xl">
        {title}
      </h3>
    </div>
  )
}

export function PartnerBenefits() {
  return (
    <section id="manfaat" aria-labelledby="manfaat-title" className="scroll-mt-28 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 py-24 md:px-6 md:py-32">
        <Reveal className="mx-auto flex max-w-3xl flex-col gap-4 px-2 text-center">
          <h2
            id="manfaat-title"
            className="font-display text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-balance md:text-7xl"
          >
            Kenapa bermitra <span className="text-silver">dengan CODA.</span>
          </h2>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <Reveal
            as="article"
            className="relative flex min-h-[560px] flex-col justify-between overflow-hidden rounded-[2rem] bg-graphite p-8 md:col-span-2 md:min-h-[520px] md:p-14"
          >
            <div className="relative z-10 flex max-w-md flex-col gap-6">
              <TileHeading eyebrow="Akses audiens" title="Jutaan pelanggan yang siap bertransaksi." />
              <p className="leading-relaxed text-silver text-pretty">
                Terhubung langsung dengan pengguna aktif platform hiburan digital dan e-commerce — segmen yang tepat
                sasaran untuk bisnis Anda.
              </p>
            </div>
            <div className="relative z-10 flex gap-10">
              <div className="flex flex-col">
                <span className="font-display text-5xl font-semibold tracking-[-0.04em] md:text-6xl">33</span>
                <span className="text-sm text-silver">negara</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-5xl font-semibold tracking-[-0.04em] md:text-6xl">19</span>
                <span className="text-sm text-silver">wilayah</span>
              </div>
            </div>
            <Image
              src="/images/about-earth.png"
              alt=""
              fill
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="object-cover object-right opacity-90 [mask-image:linear-gradient(to_right,transparent_15%,black_60%)]"
            />
          </Reveal>

          <Reveal
            as="article"
            className="flex min-h-[480px] flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-graphite p-8 md:p-12"
          >
            <TileHeading eyebrow="Pendapatan tambahan" title="Bagi hasil yang jelas. Dibayar cepat." />
            <div className="flex flex-col gap-4">
              <span className="text-chrome font-display text-8xl font-semibold leading-none tracking-[-0.05em] md:text-9xl">
                T+0
              </span>
              <p className="max-w-sm leading-relaxed text-silver text-pretty">
                Settlement di hari yang sama dalam USDT, dengan skema revenue share yang transparan sejak awal.
              </p>
            </div>
          </Reveal>

          <Reveal
            as="article"
            delay={110}
            className="relative flex min-h-[480px] flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-graphite p-8 md:p-12"
          >
            <div className="relative z-10">
              <TileHeading eyebrow="Dukungan tim" title="Anda tidak pernah berjalan sendiri." />
            </div>
            <p className="relative z-10 max-w-[15rem] leading-relaxed text-silver text-pretty">
              Manajer kemitraan personal, dukungan teknis, dan kampanye pemasaran bersama.
            </p>
            <Image
              src="/images/partner-support.png"
              alt=""
              fill
              sizes="(min-width: 768px) 560px, 100vw"
              className="translate-x-[18%] translate-y-[12%] object-contain object-right-bottom mix-blend-lighten"
            />
          </Reveal>

          <Reveal
            as="article"
            className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[2rem] bg-foreground p-8 text-background md:col-span-2 md:min-h-[420px] md:p-14"
          >
            <div className="relative z-10 flex max-w-md flex-col gap-6">
              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-background/60">Integrasi</p>
                <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-4xl">
                  Siap beroperasi lebih cepat. Tetap patuh di setiap pasar.
                </h3>
              </div>
              <p className="leading-relaxed text-background/70 text-pretty">
                API terdokumentasi rapi, sandbox lengkap, dan kepatuhan regulasi lokal yang sudah kami tangani untuk
                Anda.
              </p>
            </div>
            <ul className="relative z-10 flex flex-wrap gap-2 pt-8 text-sm">
              {['Dokumentasi API', 'Sandbox', 'Kepatuhan regulasi'].map((item) => (
                <li key={item} className="rounded-full border border-background/15 px-4 py-1.5">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
