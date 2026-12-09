'use client'

import { useEffect, useRef } from 'react'

/**
 * Ajoute la classe « est-vue » (une seule fois) aux éléments [data-reveal]
 * du parent quand ils entrent à l'écran, avec leur rang dans le lot (--lot). Le CSS (globals.css) décide de
 * l'animation ; sans JavaScript ou en mouvement réduit, tout reste visible.
 */
export function RevealOnView() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const parent = ref.current?.parentElement
    if (!parent) return
    const els = Array.from(parent.querySelectorAll<HTMLElement>('[data-reveal]:not(.est-vue)'))
    if (!els.length) return

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('est-vue'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        // --lot : rang parmi les éléments qui entrent à l'écran en même temps
        // (cascade une à une, sans attendre pour ceux qui arrivent plus tard)
        let lot = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          ;(entry.target as HTMLElement).style.setProperty('--lot', String(lot++))
          entry.target.classList.add('est-vue')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    )

    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return <span ref={ref} hidden />
}
