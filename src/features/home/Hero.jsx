import { Link } from 'react-router-dom'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'

import { BubbleBackground } from '@/components/common/BubbleBackground'
import { TextAnimate } from '@/components/ui/text-animate'
import { TypingAnimation } from '@/components/ui/typing-animation'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text'
import { Button } from '@/components/ui/button'
import { SITE } from '@/data/site'
import { HeroPortrait } from './HeroPortrait'

const NAME_SIZE = 'block text-[15vw] sm:text-[11vw] lg:text-[8.5vw] font-bold tracking-tight'

/** Chaque lettre monte depuis la ligne de base, comme derrière un cache. */
const LETTER = {
  hidden: { y: '110%', rotate: 12 },
  show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

/** Laisse les panneaux de l'intro commencer à se lever. */
const START = 0.45

export function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // le contenu monte et s'efface légèrement pendant que le hero sort — transform/opacity only
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} id="home" className="relative isolate flex min-h-svh w-full flex-col overflow-hidden">
      <BubbleBackground className="absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[5] opacity-[0.04] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-6 pt-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: START }}
          className="mb-6"
        >
          <Link
            to="/projets/goelan"
            viewTransition
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 backdrop-blur-sm transition-colors hover:border-primary/50"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            <AnimatedShinyText className="mx-0 text-xs font-medium uppercase tracking-[0.18em]">
              {SITE.role} · alternant chez NCU ÉLAN
            </AnimatedShinyText>
            <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        <div className="flex flex-col items-center gap-6 lg:flex-row lg:gap-14">
          <h1 className="font-display relative leading-[0.92] text-foreground">
            <span className="sr-only">{SITE.name}</span>
            <span aria-hidden>
              <TextAnimate as="span" by="character" variants={LETTER} duration={0.45} once delay={START} className={`${NAME_SIZE} overflow-hidden pb-[0.06em]`}>
                Muller
              </TextAnimate>
              <span className="relative inline-block">
                <TextAnimate
                  as="span"
                  by="character"
                  variants={LETTER}
                  duration={0.45}
                  once
                  delay={START + 0.2}
                  className={`${NAME_SIZE} overflow-hidden pb-[0.06em] text-background [paint-order:stroke_fill] [-webkit-text-stroke:4px_var(--foreground)] sm:[-webkit-text-stroke:5px_var(--foreground)]`}
                >
                  Julien
                </TextAnimate>
                <motion.svg
                  viewBox="0 0 400 24"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-[0.09em] w-full text-primary sm:-bottom-2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.1, delay: START + 0.95, ease: [0.65, 0, 0.35, 1] }}
                >
                  <motion.path
                    d="M2 18 C 100 8, 300 8, 398 16"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none"
                  />
                </motion.svg>
              </span>
            </span>
          </h1>
          {SITE.photo && <HeroPortrait delay={START + 0.35} />}
        </div>

        <div className="mt-8 min-h-[3.5rem] max-w-xl text-balance text-base text-muted-foreground sm:min-h-[4rem] sm:text-lg">
          <TypingAnimation as="p" duration={16} delay={(START + 0.8) * 1000} className="font-normal leading-relaxed">
            Je conçois et développe des applications web rapides, robustes et soignées — du back-end à l'interface.
          </TypingAnimation>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: START + 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <ShimmerButton
            background="var(--foreground)"
            shimmerColor="var(--primary)"
            className="text-primary-foreground"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Voir mes projets
            <ArrowUpRight className="size-4" />
          </ShimmerButton>
          {SITE.cv && (
            <Button
              variant="outline"
              size="lg"
              className="h-11 rounded-full px-5"
              nativeButton={false}
              render={<a href={SITE.cv} download />}
            >
              <Download /> Mon CV
            </Button>
          )}
        </motion.div>
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between px-6 pb-8">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: START + 1 }}
          className="hidden flex-col gap-1 sm:flex"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground/70">
            {SITE.location}
          </span>
          <span className="flex items-center gap-1.5 text-sm font-medium text-foreground/90">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Alternant · ouvert aux échanges
          </span>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: START + 1.1 }}
          className="group ml-auto flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Défiler vers la section suivante"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.2em]">Scroll</span>
          <span className="flex size-9 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary">
            <span className="flex [animation:hint_1.6s_ease-in-out_infinite]">
              <ArrowDown className="size-4 transition-colors group-hover:text-primary-foreground" />
            </span>
          </span>
        </motion.a>
      </div>
    </section>
  )
}
