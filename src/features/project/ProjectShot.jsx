import { motion } from 'motion/react'

import { BrowserFrame } from '@/components/common/BrowserFrame'
import { Zoomable } from '@/components/common/Zoomable'
import { cn } from '@/lib/utils'

const EASE = [0.16, 1, 0.3, 1]

/**
 * Grande capture d'écran, agrandissable au clic. Elle s'ouvre en grandissant à l'entrée dans l'écran.
 * `figure` : schéma du rapport, posé sur un fond blanc au lieu d'une fenêtre de navigateur.
 */
export function ProjectShot({ src, alt, caption, url, figure = false, className, imgClassName }) {
  const image = <img src={src} alt={alt ?? caption} loading="lazy" decoding="async" className={cn('block w-full', imgClassName)} />
  return (
    <motion.figure
      initial={{ opacity: 0, y: 60, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: EASE }}
      className={className}
    >
      <Zoomable src={src} alt={alt ?? caption}>
        {figure ? (
          <div className="overflow-hidden rounded-2xl bg-white p-4 ring-1 ring-border sm:p-10">{image}</div>
        ) : (
          <BrowserFrame url={url}>{image}</BrowserFrame>
        )}
      </Zoomable>
      {caption && <figcaption className="mt-4 text-muted-foreground">{caption}</figcaption>}
    </motion.figure>
  )
}
