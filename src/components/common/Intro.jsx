import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionTemplate, useSpring, useTransform } from 'motion/react'

import { RotatingText, RotatingTextContainer } from '@/components/animate-ui/primitives/texts/rotating'
import { SlidingNumber } from '@/components/animate-ui/primitives/texts/sliding-number'
import { BubbleBackground } from '@/components/common/BubbleBackground'
import { SITE } from '@/data/site'

const WORDS = ['Full-Stack', 'React', 'FastAPI', 'IA & RAG', 'Temps réel']

/** Paliers du compteur : [moment en ms, valeur]. */
const STEPS = [[150, 24], [500, 51], [850, 78], [1200, 100]]
/** Temps laissé au remplissage pour atteindre le haut des lettres. */
const HOLD = 700
/** On n'attend jamais les polices plus longtemps que cela. */
const FONTS_TIMEOUT = 1500

const EASE_OUT = [0.16, 1, 0.3, 1]
const EASE_CURTAIN = [0.76, 0, 0.24, 1]

/** Rideau plein écran, dont le bas s'arrondit pendant qu'il se lève. */
const CURTAIN = {
  closed: 'M 0 0 L 100 0 L 100 100 Q 50 100 0 100 Z',
  open: ['M 0 0 L 100 0 L 100 100 Q 50 100 0 100 Z', 'M 0 0 L 100 0 L 100 45 Q 50 105 0 45 Z', 'M 0 0 L 100 0 L 100 0 Q 50 0 0 0 Z'],
}

/** Vague orange qui sert de fond aux lettres ; elle est plus haute que le nom pour le remplir en entier. */
const WAVE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 500' preserveAspectRatio='none'%3E%3Cpath d='M0 12 Q50 -8 100 12 T200 12 V500 H0 Z' fill='%23ff5a1f'/%3E%3C/svg%3E")`

function Curtain({ className, delay = 0 }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className={`absolute inset-0 size-full ${className}`}>
      <motion.path
        fill="currentColor"
        initial={{ d: CURTAIN.closed }}
        exit={{ d: CURTAIN.open }}
        transition={{ duration: 0.95, ease: EASE_CURTAIN, times: [0, 0.5, 1], delay }}
      />
    </svg>
  )
}

/** Le nom en contour, comme sur l'accueil, qui se remplit d'orange avec `progress` (0 à 1). */
function FillingName({ progress }) {
  const level = useTransform(progress, [0, 1], [2.05, -0.2])
  const backgroundPositionY = useMotionTemplate`${level}em`
  const lines = SITE.name.split(' ').reverse()

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
      className="relative font-display text-[19vw] leading-[0.92] font-bold tracking-tight sm:text-[13vw] lg:text-[10.5vw]"
    >
      <p className="text-background [paint-order:stroke_fill] [-webkit-text-stroke:3px_var(--foreground)] sm:[-webkit-text-stroke:5px_var(--foreground)]">
        {lines.map((line) => <span key={line} className="block">{line}</span>)}
      </p>
      <motion.p
        className="absolute inset-0 bg-clip-text text-transparent [animation:wave_1.6s_linear_infinite]"
        style={{ backgroundImage: WAVE, backgroundSize: '1.6em 4em', backgroundRepeat: 'repeat-x', backgroundPositionY }}
      >
        {lines.map((line) => <span key={line} className="block">{line}</span>)}
      </motion.p>
      <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="absolute top-full left-0 mt-[0.08em] h-[0.09em] w-full text-primary">
        <motion.path d="M2 18 C 100 8, 300 8, 398 16" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none" style={{ pathLength: progress }} />
      </svg>
    </motion.div>
  )
}

/**
 * Écran de chargement : le nom se remplit pendant que le compteur monte, puis le rideau se lève.
 * `onReveal` est appelé juste avant le lever : la page est montée à ce moment, ses entrées restent visibles.
 */
export function Intro({ onReveal }) {
  const [visible, setVisible] = useState(true)
  const [count, setCount] = useState(0)
  const progress = useSpring(0, { stiffness: 70, damping: 20 })

  useEffect(() => {
    let timers = []
    let cancelled = false
    const start = () => {
      if (cancelled || timers.length) return
      const last = STEPS.at(-1)[0]
      timers = STEPS.map(([time, value]) => setTimeout(() => {
        setCount(value)
        progress.set(value / 100)
      }, time))
      timers.push(setTimeout(() => {
        onReveal()
        setVisible(false)
      }, last + HOLD))
    }
    // le nom doit s'afficher tout de suite dans la bonne police
    document.fonts.ready.then(start)
    const fallback = setTimeout(start, FONTS_TIMEOUT)
    return () => {
      cancelled = true
      clearTimeout(fallback)
      timers.forEach(clearTimeout)
    }
  }, [onReveal, progress])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div key="intro" role="status" aria-label="Chargement" className="fixed inset-0 z-[80] overflow-hidden">
          <Curtain className="text-primary" delay={0.2} />
          <Curtain className="text-background" delay={0.08} />
          <motion.div aria-hidden exit={{ opacity: 0, y: -80 }} transition={{ duration: 0.22, ease: 'easeIn' }} className="absolute inset-0 text-foreground">
            <BubbleBackground className="absolute inset-0" />
            <div className="relative flex h-full items-center justify-center text-center">
              <FillingName progress={progress} />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-10">
              <RotatingTextContainer text={WORDS} duration={420} delay={420} y={-24} className="font-display text-xl font-semibold text-muted-foreground sm:text-2xl">
                <RotatingText transition={{ duration: 0.14, ease: 'easeOut' }} />
              </RotatingTextContainer>
              <p className="flex items-baseline font-display text-6xl leading-none font-bold tracking-tight sm:text-8xl">
                <SlidingNumber number={count} transition={{ stiffness: 160, damping: 22, mass: 0.5 }} />
                <span className="ml-1 text-[0.45em] text-primary">%</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
