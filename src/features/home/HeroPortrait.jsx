import { motion } from 'motion/react'

import { SITE } from '@/data/site'

/** Portrait posé à côté du nom : il arrive de biais, sur un cadre orange, et se redresse au survol. */
export function HeroPortrait({ delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 14, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, rotate: 4, scale: 1 }}
      whileHover={{ rotate: 0, scale: 1.03, transition: { type: 'spring', stiffness: 260, damping: 18 } }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      className="relative aspect-[4/5] w-32 shrink-0 sm:w-40 lg:w-[14.5vw] lg:max-w-60"
    >
      <span aria-hidden className="absolute inset-0 -rotate-8 rounded-3xl bg-primary" />
      <img
        src={SITE.photo}
        alt={`Portrait de ${SITE.name}`}
        width={640}
        height={800}
        fetchPriority="high"
        className="relative size-full rounded-3xl object-cover shadow-2xl ring-4 ring-background"
      />
    </motion.div>
  )
}
