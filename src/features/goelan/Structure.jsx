import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

import { BlurFade } from '@/components/ui/blur-fade'
import { ProjectHeading } from '@/features/project/ProjectHeading'
import { ProjectShot } from '@/features/project/ProjectShot'

function Level({ name, index, count, progress }) {
  const start = index / count
  const opacity = useTransform(progress, [start, start + 1 / count], [0.18, 1])
  const x = useTransform(progress, [start, start + 1 / count], [-24, 0])
  return (
    <motion.li style={{ opacity, x, marginLeft: `calc(${index} * var(--step))` }} className="flex items-center gap-3 font-display text-2xl leading-tight font-bold tracking-tight sm:text-4xl">
      <span aria-hidden className="h-[0.7em] w-1 shrink-0 rounded-full bg-primary" />
      {name}
    </motion.li>
  )
}

/** Les dix niveaux descendent en escalier et s'allument au scroll, puis avant / après. */
export function Structure({ structure }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })

  return (
    <section className="border-t border-border py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <ProjectHeading title={structure.title} className="mb-8 sm:mb-10" />
            <BlurFade inView className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              {structure.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </BlurFade>
          </div>
          <ol ref={ref} className="space-y-3 [--step:0.8rem] sm:space-y-4 sm:[--step:2rem]">
            {structure.levels.map((name, i) => (
              <Level key={name} name={name} index={i} count={structure.levels.length} progress={scrollYProgress} />
            ))}
          </ol>
        </div>
        <div className="mt-20 space-y-16 sm:mt-28">
          <ProjectShot figure {...structure.before} className="lg:mr-[18%]" />
          <ProjectShot figure {...structure.after} className="lg:ml-[8%]" />
        </div>
      </div>
    </section>
  )
}
