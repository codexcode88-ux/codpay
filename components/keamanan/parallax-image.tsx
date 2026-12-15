'use client'

import Image, { type ImageProps } from 'next/image'
import { useEffect, useRef, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'

type ParallaxImageProps = Omit<ImageProps, 'fill' | 'className'> & {
  className?: string
  imageClassName?: string
  strength?: number
}

export function ParallaxImage({ className, imageClassName, strength = 0.14, alt, ...props }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      const viewport = window.innerHeight
      const progress = (viewport - rect.top) / (viewport / 2 + rect.height / 2)
      node.style.setProperty('--p', Math.min(1, Math.max(0, progress)).toFixed(3))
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
    <div ref={ref} className={cn('relative overflow-hidden', className)} style={{ '--p': 1 } as CSSProperties}>
      <Image
        {...props}
        alt={alt}
        fill
        className={cn('object-cover will-change-transform', imageClassName)}
        style={{
          transform: `scale(calc(1 + ${strength} * (1 - var(--p)))) translateY(calc((1 - var(--p)) * 4%))`,
        }}
      />
    </div>
  )
}
