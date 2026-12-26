import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

import { LoopVideo } from '@/components/common/LoopVideo'
import { BlurFade } from '@/components/ui/blur-fade'
import { Meteors } from '@/components/ui/meteors'
import { TextAnimate } from '@/components/ui/text-animate'
import { BackLink } from '@/features/project/BackLink'

/** Le musée en plein écran ; la vidéo se resserre en carte arrondie quand on défile. */
export function NightHero({ project }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86])
  const borderRadius = useTransform(scrollYProgress, [0, 0.5], [0, 40])

  return (
    <header ref={ref} data-project={project.id} className="relative">
      <motion.div style={{ scale, borderRadius }} className="dark relative isolate flex min-h-svh flex-col justify-between overflow-hidden bg-background pt-28 pb-12 text-foreground sm:pt-32 sm:pb-16">
        <LoopVideo src={project.media.teaser} poster={project.media.poster} label="Visite du musée 3D puis du casino" className="absolute inset-0 -z-20 h-full origin-bottom scale-[1.14]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/10 to-background/40" />
        <Meteors number={20} />

        <div className="mx-auto w-full max-w-7xl px-6">
          <BackLink />
        </div>
        <div className="mx-auto w-full max-w-7xl px-6">
          <h1 className="font-display text-[clamp(3.75rem,14vw,12rem)] leading-[0.84] font-extrabold tracking-tighter">
            <TextAnimate as="span" by="word" animation="blurInUp" once className="block">
              {project.title}
            </TextAnimate>
          </h1>
          <BlurFade delay={0.35} className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <p className="max-w-2xl text-xl leading-snug text-balance text-foreground/90 sm:text-2xl">{project.tagline}</p>
            <p className="text-lg text-foreground/75">{project.context.period}</p>
          </BlurFade>
        </div>
      </motion.div>
    </header>
  )
}
