'use client'

import { useEffect, useRef } from 'react'

interface HeroParallaxProps {
  children: React.ReactNode
  className?: string
  /** Part du défilement suivie par l'image (0,1 = l'image descend de 10 px pour 100 px défilés) */
  strength?: number
}

/**
 * Parallaxe très légère de l'image du héros.
 * Bureau seulement (≥ 1024 px) et jamais en « réduire les animations ».
 * L'image s'affiche tout de suite à sa place : rien ne bouge avant le défilement.
 */
export function HeroParallax({ children, className = '', strength = 0.1 }: HeroParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    let raf = 0

    const apply = () => {
      raf = 0
      const y = Math.min(Math.max(window.scrollY, 0), el.offsetHeight)
      el.style.transform = `translate3d(0, ${(y * strength).toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const setup = () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      if (mq.matches) {
        window.addEventListener('scroll', onScroll, { passive: true })
        apply()
      } else {
        el.style.transform = ''
      }
    }

    setup()
    mq.addEventListener('change', setup)
    return () => {
      mq.removeEventListener('change', setup)
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [strength])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
