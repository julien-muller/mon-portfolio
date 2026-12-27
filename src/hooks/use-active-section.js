import { useCallback, useEffect, useRef, useState } from 'react'

/** Durée maximale du défilement lancé par un clic (filet de sécurité si `scrollend` n'arrive pas). */
const MAX_SCROLL = 1500

/**
 * Section au centre de l'écran : `[active, select]`.
 * `select(id)` : à appeler au clic sur un lien ; l'état passe directement à la cible, sans suivre les sections traversées.
 * `page` : relance l'observation quand la page change.
 */
export function useActiveSection(ids, page) {
  const [active, setActive] = useState(ids[0])
  const lockedUntil = useRef(0)

  const select = useCallback((id) => {
    lockedUntil.current = Date.now() + MAX_SCROLL
    setActive(id)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockedUntil.current) return
        const visible = entries.findLast((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    const unlock = () => {
      lockedUntil.current = 0
    }
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    window.addEventListener('scrollend', unlock)
    return () => {
      window.removeEventListener('scrollend', unlock)
      observer.disconnect()
    }
  }, [ids, page])

  return [active, select]
}
