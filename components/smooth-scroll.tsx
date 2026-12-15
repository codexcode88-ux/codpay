'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'

function isScrollLocked() {
  const { body } = document
  return body.style.overflow === 'hidden' || body.hasAttribute('data-scroll-locked')
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1,
      smoothWheel: true,
      anchors: true,
      autoRaf: true,
    })

    // Overlays (menu, language picker, dialogs) lock the body; pause Lenis so the page behind them stays put.
    const syncLock = () => (isScrollLocked() ? lenis.stop() : lenis.start())
    const observer = new MutationObserver(syncLock)
    observer.observe(document.body, { attributes: true, attributeFilter: ['style', 'data-scroll-locked'] })

    return () => {
      observer.disconnect()
      lenis.destroy()
    }
  }, [])

  return null
}
