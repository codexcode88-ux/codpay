import { Reveal } from '@/components/reveal'

const STEPS = [
  { title: 'Kirim proposal', body: 'Ceritakan profil bisnis dan pasar yang ingin Anda jangkau.' },
  { title: 'Diskusi bersama tim', body: 'Kami merancang skema kemitraan yang sesuai dengan tujuan Anda.' },
  { title: 'Integrasi & peluncuran', body: 'Tim teknis membantu integrasi hingga Anda siap bertransaksi.' },
]

export function PartnerSteps() {
  return (
    <section id="cara-bergabung" aria-labelledby="langkah-title" className="scroll-mt-28">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-24 md:gap-24 md:py-32">
        <Reveal className="flex flex-col gap-4 md:max-w-2xl">
          <h2
            id="langkah-title"
            className="font-display text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-balance md:text-7xl"
          >
            Mulai dalam tiga langkah.
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-silver text-pretty">
            Proses yang sederhana, didampingi tim kami dari percakapan pertama hingga transaksi pertama.
          </p>
        </Reveal>

        <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 120} className="flex flex-col gap-5">
              <span
                className="text-chrome font-display text-8xl font-semibold leading-none tracking-[-0.05em]"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div className="h-px w-full bg-border" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold tracking-[-0.025em]">
                <span className="sr-only">{`Langkah ${i + 1}: `}</span>
                {step.title}
              </h3>
              <p className="leading-relaxed text-silver text-pretty">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
