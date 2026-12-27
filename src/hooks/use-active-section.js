import { useCallback, useEffect, useRef, useState } from 'react'

/** Durée maximale du défilement lancé par un clic (filet de sécurité si `scrollend` n'arrive pas). */
const MAX_SCROLL = 3000

/**
 * Section au centre de l'écran : `[active, select]`.
 * `select(id)` : à appeler au clic sur un lien ; l'état passe directement à la cible, sans suivre les sections traversées.
 * `page` : relance l'observation quand la page change.
 */
export function useActiveSection(ids, page) {
  const [active, setActive] = useState(ids[0])
  const lockedUntil = useRef(0)
  const visibleId = useRef(ids[0])

  const select = useCallback((id) => {
    lockedUntil.current = Date.now() + MAX_SCROLL
    setActive(id)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.findLast((entry) => entry.isIntersecting)
        if (!visible) return
        visibleId.current = visible.target.id
        if (Date.now() >= lockedUntil.current) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    const unlock = () => {
      lockedUntil.current = 0
    }
    // le visiteur reprend la main pendant le défilement : on suit de nouveau sa position
    const takeOver = () => {
      if (Date.now() >= lockedUntil.current) return
      unlock()
      setActive(visibleId.current)
    }
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    window.addEventListener('scrollend', unlock)
    window.addEventListener('wheel', takeOver, { passive: true })
    window.addEventListener('touchmove', takeOver, { passive: true })
    return () => {
      window.removeEventListener('scrollend', unlock)
      window.removeEventListener('wheel', takeOver)
      window.removeEventListener('touchmove', takeOver)
      observer.disconnect()
    }
  }, [ids, page])

  return [active, select]
}
