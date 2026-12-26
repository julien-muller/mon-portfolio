import { Fragment } from 'react'
import { motion } from 'motion/react'

import { BlurFade } from '@/components/ui/blur-fade'
import { cn } from '@/lib/utils'

const WORD = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

/** Titre de section des pages projet : les mots montent un à un, le texte suit. */
export function ProjectHeading({ title, children, className }) {
  return (
    <div className={cn('mb-12 max-w-3xl sm:mb-16', className)}>
      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        transition={{ staggerChildren: 0.07 }}
        className="font-display text-4xl leading-none font-bold tracking-tight text-balance sm:text-6xl"
      >
        {title.split(' ').map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <motion.span variants={WORD} className="inline-block">
              {word}
            </motion.span>{' '}
          </Fragment>
        ))}
      </motion.h2>
      {children && (
        <BlurFade inView delay={0.2}>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{children}</p>
        </BlurFade>
      )}
    </div>
  )
}
