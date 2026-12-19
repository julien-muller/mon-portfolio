import { useEffect, useRef } from 'react'

import { cn } from '@/lib/utils'

/**
 * Fond de blobs orangés — version légère.
 *
 * L'ancienne version empilait un filtre SVG « goo » + blur(36px) sur toute la
 * hauteur de l'écran, avec des rotations infinies : un coût GPU énorme qui
 * saccadait le scroll. Ici : de simples dégradés radiaux (déjà doux, donc
 * aucun blur), animés en `transform` uniquement via CSS, et mis en pause dès
 * que le fond sort du viewport.
 */
export function BubbleBackground({ className }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([entry]) => {
      el.classList.toggle('paused', !entry.isIntersecting)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const blob = 'absolute rounded-full will-change-transform'
  return (
    <div ref={ref} aria-hidden className={cn('pointer-events-none overflow-hidden', className)}>
      <div
        className={cn(blob, 'top-[-10%] left-[-8%] size-[70vmax] opacity-70 dark:opacity-40 [animation:blob-a_26s_ease-in-out_infinite]')}
        style={{ background: 'radial-gradient(circle, color-mix(in oklch, var(--primary) 55%, transparent) 0%, transparent 62%)' }}
      />
      <div
        className={cn(blob, 'top-[35%] right-[-15%] size-[60vmax] opacity-60 dark:opacity-35 [animation:blob-b_32s_ease-in-out_infinite]')}
        style={{ background: 'radial-gradient(circle, color-mix(in oklch, var(--primary) 45%, white) 0%, transparent 62%)' }}
      />
      <div
        className={cn(blob, 'bottom-[-25%] left-[20%] size-[55vmax] opacity-40 dark:opacity-25 [animation:blob-c_38s_ease-in-out_infinite]')}
        style={{ background: 'radial-gradient(circle, color-mix(in oklch, var(--primary) 35%, transparent) 0%, transparent 62%)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  )
}
