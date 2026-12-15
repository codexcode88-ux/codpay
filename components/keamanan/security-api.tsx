import { CircleCheck } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Benefit, ChapterHeading, CheckList, Details } from './chapter'
import { ParallaxImage } from './parallax-image'

const HIGHLIGHTS = [
  { value: 'TLS 1.3', label: 'Enkripsi di setiap koneksi' },
  { value: 'HMAC', label: 'Tanda tangan SHA-256' },
  { value: 'Idempotent', label: 'Tanpa tagihan ganda' },
  { value: 'Signed', label: 'Webhook terverifikasi' },
]

const API_CONTROLS = [
  'Seluruh lalu lintas dienkripsi TLS 1.2 ke atas, dengan prioritas TLS 1.3. Koneksi tanpa enkripsi ditolak.',
  'Tanda tangan HMAC-SHA256 pada setiap permintaan, dihitung dari payload dan stempel waktu.',
  'Proteksi replay attack: stempel waktu kedaluwarsa otomatis ditolak.',
  'IP whitelisting untuk membatasi asal permintaan hanya dari server Anda.',
  'Kunci API terpisah untuk sandbox dan produksi, dengan rotasi tanpa downtime.',
  'Idempotency key untuk mencegah tagihan ganda akibat percobaan ulang jaringan.',
  'Webhook ditandatangani agar server Anda dapat memverifikasi asal notifikasi.',
  'Rate limiting dan perlindungan DDoS di lapisan edge.',
]

const HEADERS: [string, string][] = [
  ['X-Coda-Key', 'pk_live_••••3f9a'],
  ['X-Coda-Timestamp', '1797284400'],
  ['X-Coda-Signature', 'sha256=8c1f…e27b'],
  ['Idempotency-Key', 'ord_000981'],
]

export function SecurityApi() {
  return (
    <section id="api" aria-labelledby="api-title" className="scroll-mt-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="api-title"
          eyebrow="Keamanan API Payin"
          title={
            <>
              Aman sejak
              <br />
              <span className="text-chrome">baris kode pertama.</span>
            </>
          }
          lead="Praktik keamanan terbaik menjadi perilaku bawaan, bukan pekerjaan tambahan developer."
        />

        <Reveal className="overflow-hidden rounded-3xl bg-graphite">
          <ParallaxImage
            src="/images/keamanan-api.png"
            alt="Kunci titanium dengan pola sirkuit bercahaya, simbol kunci API yang aman"
            sizes="(min-width: 1024px) 976px, 100vw"
            className="aspect-[16/9] md:aspect-[21/9]"
          />
          <ul className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
            {HIGHLIGHTS.map((item) => (
              <li key={item.value} className="flex flex-col gap-1 bg-graphite p-6 md:p-8">
                <p className="font-display text-2xl font-semibold tracking-[-0.025em]">{item.value}</p>
                <p className="text-sm text-silver">{item.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid items-start gap-4 lg:grid-cols-2">
          <Reveal as="figure" className="overflow-hidden rounded-3xl border border-border bg-graphite/60">
            <div className="flex items-center gap-2 border-b border-border px-5 py-3.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-foreground/20" />
              <span className="size-2.5 rounded-full bg-foreground/20" />
              <span className="size-2.5 rounded-full bg-foreground/20" />
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-sm leading-7">
              <code>
                <span className="text-link">POST</span>
                <span className="text-foreground"> /v1/payins</span>
                {'\n'}
                {HEADERS.map(([key, value]) => (
                  <span key={key}>
                    <span className="text-silver">{key}:</span> <span className="text-foreground">{value}</span>
                    {'\n'}
                  </span>
                ))}
                {'\n'}
                <span className="text-silver">{'{ "amount": '}</span>
                <span className="text-foreground">150000</span>
                <span className="text-silver">{', "currency": '}</span>
                <span className="text-foreground">{'"IDR"'}</span>
                <span className="text-silver">{' }'}</span>
              </code>
            </pre>
            <figcaption className="flex items-center gap-2 border-t border-border px-6 py-4 text-sm text-foreground">
              <CircleCheck className="size-4 animate-pulse text-link" aria-hidden="true" />
              Tanda tangan terverifikasi · 200 OK
            </figcaption>
          </Reveal>

          <Reveal delay={110} className="flex flex-col gap-5 rounded-3xl bg-graphite p-8 md:p-10">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance md:text-3xl">
              Setiap permintaan, diautentikasi.
            </h3>
            <Benefit className="border-t-0 pt-0">
              Pelanggan tidak akan ditagih dua kali, dan tidak ada pihak ketiga yang dapat memalsukan
              transaksi di tengah jalan.
            </Benefit>
            <Details summary={`Lihat ${API_CONTROLS.length} kontrol API`}>
              <CheckList items={API_CONTROLS} />
            </Details>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
