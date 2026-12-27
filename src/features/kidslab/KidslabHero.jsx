import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

import { Badge } from '@/components/ui/badge'
import { BlurFade } from '@/components/ui/blur-fade'
import { Meteors } from '@/components/ui/meteors'
import { TextAnimate } from '@/components/ui/text-animate'
import { BackLink } from '@/features/project/BackLink'
import { VideoDialog } from '@/features/project/VideoDialog'

const HOUR = 60 * 60
const pad = (n) => String(n).padStart(2, '0')

/** Une heure de jeu, qui commence à l'arrivée sur la page. */
function Countdown() {
  const [left, setLeft] = useState(HOUR)
  useEffect(() => {
    const end = Date.now() + HOUR * 1000
    const timer = setInterval(() => setLeft(Math.max(0, Math.round((end - Date.now()) / 1000))), 1000)
    return () => clearInterval(timer)
  }, [])
  return (
    <p aria-hidden className="font-display text-6xl leading-none font-bold tracking-tight text-red-500 tabular-nums sm:text-7xl">
      {pad(Math.floor(left / 60))}:{pad(left % 60)}
    </p>
  )
}

export function KidslabHero({ project }) {
  return (
    <header className="relative isolate overflow-hidden pt-28 pb-20 text-foreground sm:pt-36">
      <Meteors number={14} />
      <div className="mx-auto w-full max-w-7xl px-6">
        <BackLink />
        <div className="mt-8 grid items-center gap-x-6 gap-y-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="font-display text-[clamp(4.5rem,15vw,12rem)] leading-[0.84] font-extrabold tracking-tighter text-amber-500 dark:text-amber-300">
              <TextAnimate as="span" by="character" animation="scaleUp" once className="block">
                {project.title}
              </TextAnimate>
            </h1>
            <BlurFade delay={0.3}>
              <p className="mt-6 max-w-xl text-xl leading-snug text-balance text-foreground/85 sm:text-2xl">{project.tagline}</p>
            </BlurFade>
            <BlurFade delay={0.45} className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
              <Countdown />
              <VideoDialog src={project.media.demo} poster={project.cover} title="Démonstration de Kidslab">
                Voir la démo
              </VideoDialog>
            </BlurFade>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -14 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 90, damping: 11, delay: 0.25 }}
          >
            <img
              src={project.media.bomb}
              alt="La bombe centrale de l’interface Kidslab"
              className="mx-auto block w-full max-w-md [animation:float_5s_ease-in-out_infinite] lg:max-w-none"
            />
          </motion.div>
        </div>
        <BlurFade inView>
          <p className="mt-16 max-w-4xl text-xl leading-relaxed text-foreground/80 sm:text-2xl">{project.intro}</p>
          <div className="mt-8 flex flex-wrap gap-1.5">
            {project.stack.map((t) => (
              <Badge key={t} variant="secondary">{t}</Badge>
            ))}
          </div>
        </BlurFade>
      </div>
    </header>
  )
}
