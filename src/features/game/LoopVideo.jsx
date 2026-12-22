import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

import { cn } from '@/lib/utils'

/** Boucle muette : chargée et lue seulement à l'écran, figée si l'utilisateur réduit les animations. */
export function LoopVideo({ src, poster, label, className }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.2 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [reduced])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className={cn('block w-full object-cover', className)}
    />
  )
}
