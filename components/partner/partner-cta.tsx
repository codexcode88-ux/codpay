import Image from 'next/image'
import { PartnershipDialog } from '@/components/partnership-dialog'
import { Reveal } from '@/components/reveal'

export function PartnerCta() {
  return (
    <section aria-labelledby="ajakan-title" className="overflow-hidden">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 pt-28 pb-32 text-center md:pt-40 md:pb-44">
        <div className="relative size-40 md:size-56">
          <Image
            src="/images/globe-chrome.png"
            alt=""
            fill
            sizes="224px"
            className="mask-soft animate-float object-contain"
          />
        </div>
        <h2
          id="ajakan-title"
          className="text-chrome font-display text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-balance md:text-8xl"
        >
          Mari bangun sesuatu yang besar.
        </h2>
        <p className="max-w-lg text-lg leading-relaxed text-silver text-pretty md:text-xl">
          Tim kemitraan kami akan menghubungi Anda secara langsung dalam 2 hari kerja.
        </p>
        <PartnershipDialog
          label="Hubungi Kami untuk Bermitra"
          triggerClassName="inline-flex items-center rounded-full bg-link px-7 py-3.5 text-base font-medium text-accent-foreground transition-opacity hover:opacity-90"
        />
      </Reveal>
    </section>
  )
}
