import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

import { BlurFade } from '@/components/ui/blur-fade'
import { TextAnimate } from '@/components/ui/text-animate'
import { LoopVideo } from '@/components/common/LoopVideo'
import { BackLink } from '@/features/project/BackLink'
import { VideoDialog } from '@/features/project/VideoDialog'

/** La vidéo du jeu remplit tout l'écran à l'arrivée, dans les deux thèmes. */
export function GameHero({ game }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <header ref={ref} className="dark relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-background pt-32 pb-14 text-foreground sm:pb-20">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <LoopVideo src={game.media.teaser} poster={game.cover} label={`Extraits de ${game.title}`} className="h-full" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/40 to-background/50" />

      <div className="mx-auto w-full max-w-7xl px-6">
        <BackLink className="mb-6" />
        <h1 className="font-display text-[clamp(3.25rem,13vw,10.5rem)] leading-[0.86] font-extrabold tracking-tighter text-balance">
          <TextAnimate as="span" by="word" animation="blurInUp" className="block">
            {game.title}
          </TextAnimate>
        </h1>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <BlurFade delay={0.3}>
            <p className="text-xl text-foreground/85 sm:text-2xl">{game.tagline}</p>
            <p className="mt-1 text-foreground/65">{game.stack.join(', ')}</p>
          </BlurFade>
          <BlurFade delay={0.45}>
            <VideoDialog src={game.media.trailer} poster={game.cover} title={`Bande-annonce de ${game.title}`} sound>
              Voir la bande-annonce
            </VideoDialog>
          </BlurFade>
        </div>
      </div>
    </header>
  )
}
