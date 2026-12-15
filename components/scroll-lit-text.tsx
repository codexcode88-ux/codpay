'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type ScrollLitTextProps = {
  text: string
  className?: string
}

export function ScrollLitText({ text, className }: ScrollLitTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [progress, setProgress] = useState(0)
  const words = text.split(' ')

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      const viewport = window.innerHeight
      const start = viewport * 0.85
      const end = viewport * 0.35
      const traveled = start - rect.top
      const distance = start - end + rect.height
      setProgress(Math.min(1, Math.max(0, traveled / distance)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const litCount = progress * words.length

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const opacity = Math.min(1, Math.max(0.18, litCount - index + 0.18))
          return (
            <span
              key={`${word}-${index}`}
              className={cn('transition-opacity duration-200 ease-out')}
              style={{ opacity }}
            >
              {word}
              {index < words.length - 1 ? ' ' : ''}
            </span>
          )
        })}
      </span>
    </p>
  )
}
