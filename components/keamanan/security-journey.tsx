'use client'

import { useEffect, useRef, useState } from 'react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'
import { ChapterHeading } from './chapter'

const STEPS = [
  { layer: 'Akun & MFA', title: 'Merchant masuk dengan identitas berlapis.', body: 'Kata sandi, perangkat terpercaya, dan faktor kedua memastikan hanya tim yang sah yang mengelola integrasi.' },
  { layer: 'API Payin', title: 'Permintaan pembayaran ditandatangani.', body: 'Server Anda mengirim permintaan terenkripsi TLS dengan tanda tangan HMAC dan idempotency key.' },
  { layer: 'Tokenization', title: 'Data kartu langsung menjadi token.', body: 'Nomor kartu tidak pernah menyentuh sistem Anda. Yang beredar hanyalah token tanpa nilai.' },
  { layer: 'Fraud Detection', title: 'AI menilai risiko dalam milidetik.', body: 'Ratusan sinyal dianalisis untuk menyetujui, meninjau, atau memblokir transaksi.' },
  { layer: '3D Secure', title: 'Bank memverifikasi pemegang kartu.', body: 'Transaksi wajar lolos tanpa hambatan, transaksi berisiko meminta konfirmasi bank.' },
  { layer: 'Deposit', title: 'Dana masuk direkonsiliasi otomatis.', body: 'Pembayaran dicocokkan real-time dan disimpan di rekening terpisah milik merchant.' },
  { layer: 'Withdraw', title: 'Penarikan disetujui berlapis.', body: 'Rekening terdaftar, MFA, dan maker-checker menjaga dana hingga tiba di tujuan.' },
]

export function SecurityJourney() {
  const listRef = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let frame = 0
    const update = () => {
      frame = 0
      const marker = window.innerHeight * 0.55
      const rect = list.getBoundingClientRect()
      setProgress(Math.min(1, Math.max(0, (marker - rect.top) / rect.height)))
      const items = Array.from(list.children) as HTMLElement[]
      let current = -1
      items.forEach((item, i) => {
        if (item.getBoundingClientRect().top < marker) current = i
      })
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="alur" aria-labelledby="alur-title" className="scroll-mt-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-20 px-6 py-28 md:py-40">
        <ChapterHeading
          id="alur-title"
          eyebrow="Cara semuanya bekerja bersama"
          title={
            <>
              Satu transaksi.
              <br />
              <span className="text-silver">Tujuh pos penjagaan.</span>
            </>
          }
          lead="Jika satu lapisan ditembus, lapisan berikutnya sudah menunggu."
        />

        <div className="relative">
          <span className="absolute top-0 bottom-0 left-4 w-px bg-border md:left-1/2" aria-hidden="true" />
          <span
            className="absolute top-0 left-4 w-px origin-top bg-link md:left-1/2"
            style={{ height: '100%', transform: `scaleY(${progress})` }}
            aria-hidden="true"
          />
          <ol ref={listRef} className="relative flex flex-col gap-16 md:gap-20">
            {STEPS.map((step, i) => {
              const isLit = i <= active
              const isLeft = i % 2 === 0
              return (
                <li
                  key={step.layer}
                  className={cn(
                    'relative flex gap-6 pl-0 transition-opacity duration-700 md:w-1/2',
                    isLeft ? 'md:self-start md:pr-14 md:text-right' : 'md:self-end md:pl-14',
                    isLit ? 'opacity-100' : 'opacity-30',
                  )}
                >
                  <span
                    className={cn(
                      'relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-all duration-500 md:absolute md:top-0',
                      isLeft ? 'md:-right-4' : 'md:-left-4',
                      isLit ? 'scale-110 bg-link text-background' : 'bg-graphite text-silver',
                    )}
                  >
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-2 md:w-full">
                    <p className="text-sm font-semibold text-link">{step.layer}</p>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance md:text-3xl">
                      {step.title}
                    </h3>
                    <p className="leading-relaxed text-silver text-pretty">{step.body}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        <Reveal className="flex flex-col items-center gap-4 rounded-3xl bg-graphite px-8 py-14 text-center md:px-16">
          <p className="text-sm font-semibold text-link">Fondasi di bawah semuanya</p>
          <p className="max-w-3xl font-display text-2xl font-semibold leading-snug tracking-[-0.025em] text-balance md:text-3xl">
            PCI DSS Level 1 v4.0, ISO/IEC 27001, dan SOC 2 Type II memastikan setiap pos penjagaan
            dirancang, dijalankan, dan diaudit dengan standar tertinggi.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
