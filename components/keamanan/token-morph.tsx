'use client'

import { useEffect, useState } from 'react'

const PAN = '4111 1111 1111 1111'
const TOKEN = 'tok_8Hx2kQ9aZ7mPw4'
const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz0123456789'

export function TokenMorph() {
  const [text, setText] = useState(PAN)
  const [isToken, setIsToken] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(TOKEN)
      setIsToken(true)
      return
    }
    let showingToken = false
    let scramble = 0
    const cycle = window.setInterval(() => {
      const target = showingToken ? PAN : TOKEN
      showingToken = !showingToken
      let step = 0
      window.clearInterval(scramble)
      scramble = window.setInterval(() => {
        step += 1
        const settled = Math.floor((step / 14) * target.length)
        setText(
          target
            .split('')
            .map((char, i) => (i < settled || char === ' ' ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
            .join(''),
        )
        if (step >= 14) {
          window.clearInterval(scramble)
          setText(target)
          setIsToken(showingToken)
        }
      }, 45)
    }, 3200)
    return () => {
      window.clearInterval(cycle)
      window.clearInterval(scramble)
    }
  }, [])

  return (
    <div className="flex flex-col gap-2" aria-label="Contoh: nomor kartu 4111 1111 1111 1111 diubah menjadi token">
      <p className="text-xs font-semibold text-silver" aria-hidden="true">
        {isToken ? 'Yang diterima sistem Anda' : 'Yang dimasukkan pelanggan'}
      </p>
      <p
        aria-hidden="true"
        className={`rounded-xl px-4 py-3 font-mono text-lg tracking-wide transition-colors duration-500 md:text-xl ${
          isToken ? 'bg-foreground text-background' : 'bg-foreground/10 text-foreground'
        }`}
      >
        {text}
      </p>
    </div>
  )
}
