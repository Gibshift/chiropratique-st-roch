'use client'

import { useEffect } from 'react'

/**
 * Marque « anim-fini » chaque élément dont l'animation d'entrée (cs-*) est
 * terminée. Le CSS n'anime plus ces éléments : un redimensionnement de la
 * fenêtre ne peut pas relancer la cascade (Chrome relance les animations CSS
 * quand la mise en page change de taille).
 */
export function AnimationsFinies() {
  useEffect(() => {
    const onEnd = (e: AnimationEvent) => {
      if (e.animationName.startsWith('cs-') && e.target instanceof Element) {
        e.target.classList.add('anim-fini')
      }
    }
    document.addEventListener('animationend', onEnd)
    return () => document.removeEventListener('animationend', onEnd)
  }, [])

  return null
}
