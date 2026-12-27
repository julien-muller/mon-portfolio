import { useEffect } from 'react'

const BLOCKS = 'section, header, footer'

/**
 * Met en pause les animations CSS des blocs hors de l'écran (classe `paused`) :
 * sans cela, météores, vagues et bandeaux continuent de coûter pendant tout le défilement.
 * Les blocs ajoutés par un changement de page sont pris en compte.
 */
export function usePauseOffscreen(active) {
  useEffect(() => {
    if (!active) return
    const main = document.querySelector('main')
    const visibility = new IntersectionObserver(
      (entries) => entries.forEach(({ target, isIntersecting }) => target.classList.toggle('paused', !isIntersecting)),
      { rootMargin: '100px' },
    )
    const observeBlocks = () => {
      visibility.disconnect()
      main.querySelectorAll(BLOCKS).forEach((block) => visibility.observe(block))
    }
    const pages = new MutationObserver(observeBlocks)
    observeBlocks()
    pages.observe(main, { childList: true })
    return () => {
      visibility.disconnect()
      pages.disconnect()
    }
  }, [active])
}
