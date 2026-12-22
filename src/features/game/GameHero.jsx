import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowLeft, Play } from 'lucide-react'

import { BlurFade } from '@/components/ui/blur-fade'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { TextAnimate } from '@/components/ui/text-animate'
import { LoopVideo } from './LoopVideo'

function TrailerDialog({ game }) {
  return (
    <Dialog>
      <DialogTrigger
        data-cursor="Avec le son"
        className="inline-flex items-center gap-3 rounded-full bg-foreground py-2 pr-6 pl-2 font-medium text-background transition-transform duration-300 hover:scale-[1.03] focus-visible:ring-3 focus-visible:ring-white/60 focus-visible:outline-none"
      >
        <span className="flex size-10 items-center justify-center rounded-full bg-(--game) text-white">
          <Play className="size-4 translate-x-px fill-current" />
        </span>
        Voir la bande-annonce
      </DialogTrigger>
      <DialogContent className="dark overflow-hidden bg-black p-0 sm:max-w-5xl">
        <DialogTitle className="sr-only">Bande-annonce de {game.title}</DialogTitle>
        <video src={game.media.trailer} poster={game.cover} controls autoPlay playsInline className="block aspect-video w-full" />
      </DialogContent>
    </Dialog>
  )
}

export function GameHero({ game }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <header ref={ref} className="dark relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-background text-foreground pt-32 pb-14 sm:pb-20">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <LoopVideo src={game.media.teaser} poster={game.cover} label={`Extraits de ${game.title}`} className="h-full" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/40 to-background/50" />

      <div className="mx-auto w-full max-w-6xl px-6">
        <Link
          to={{ pathname: '/', hash: '#projects' }}
          data-cursor="Retour"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-foreground/75 transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Tous les projets
        </Link>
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
            <TrailerDialog game={game} />
          </BlurFade>
        </div>
      </div>
    </header>
  )
}
