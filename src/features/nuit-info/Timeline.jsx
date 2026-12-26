import { useRef } from 'react'
import { motion, useScroll } from 'motion/react'

import { BlurFade } from '@/components/ui/blur-fade'
import { ProjectHeading } from '@/features/project/ProjectHeading'

/** La nuit défile avec le scroll : du bleu nuit à l'aube. */
export function Timeline({ timeline }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })

  return (
    <section data-project="nuit-info" className="dark bg-linear-to-b from-[oklch(0.15_0.05_285)] via-[oklch(0.24_0.1_293)] to-[oklch(0.5_0.16_35)] py-24 text-foreground sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title={timeline.title} />
        <ol ref={ref} className="relative space-y-14 pl-8 sm:space-y-20 sm:pl-16">
          <span aria-hidden className="absolute inset-y-0 left-0 w-1 rounded-full bg-white/15">
            <motion.span style={{ scaleY: scrollYProgress }} className="absolute inset-0 origin-top rounded-full bg-white" />
          </span>
          {timeline.items.map(({ time, text }) => (
            <li key={time}>
              <BlurFade inView className="grid gap-x-12 gap-y-2 sm:grid-cols-[auto_1fr] sm:items-baseline">
                <time className="font-display text-5xl leading-none font-extrabold tracking-tighter tabular-nums sm:min-w-[15rem] sm:text-8xl">{time}</time>
                <p className="max-w-xl text-xl leading-snug text-white/90 sm:text-2xl">{text}</p>
              </BlurFade>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
