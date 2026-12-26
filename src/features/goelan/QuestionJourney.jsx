import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { MapPin, Sparkles, Wrench } from 'lucide-react'

import { cn } from '@/lib/utils'
import { ProjectHeading } from '@/features/project/ProjectHeading'

const STEP_DURATION = 4500
const RESULTS = ['Formation d’ingénieur chimiste', 'Formation d’ingénieur en Génie industriel', 'Formation d’ingénieur en Textile et fibres']

function Bubble({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 24 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Aperçu simplifié de la conversation, qui s'enrichit à chaque étape. */
function Conversation({ question, step }) {
  return (
    <div className="flex min-h-[26rem] flex-col gap-4 rounded-3xl bg-(--project-tint) p-5 sm:min-h-[30rem] sm:p-10">
      <Bubble className="ml-auto max-w-[85%] rounded-3xl rounded-br-md bg-primary px-5 py-3 text-lg text-primary-foreground">{question}</Bubble>
      <AnimatePresence>
        {step >= 1 && (
          <Bubble key="tool" className="flex w-fit items-center gap-3 rounded-full bg-background px-5 py-3 font-medium ring-1 ring-border">
            <Wrench className="size-4 text-primary" /> Outil Catalogue
          </Bubble>
        )}
        {step >= 2 && (
          <Bubble key="filter" className="flex w-fit items-center gap-3 rounded-full bg-background px-5 py-3 font-medium ring-1 ring-border">
            <MapPin className="size-4 text-primary" /> Filtre : ville = Mulhouse
          </Bubble>
        )}
        {step >= 3 && (
          <Bubble key="answer" className="max-w-[92%] rounded-3xl rounded-bl-md bg-background px-5 py-4 text-lg ring-1 ring-border">
            <p className="flex items-center gap-2 font-medium">
              <Sparkles className="size-4 text-primary" /> Voici des formations proposées à Mulhouse :
            </p>
            <ul className="mt-3 space-y-2 text-base text-muted-foreground">
              {RESULTS.map((result, i) => (
                <motion.li key={result} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.25 }}>
                  {result}
                </motion.li>
              ))}
            </ul>
          </Bubble>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Le trajet d'une question, étape par étape. Avance seul à l'écran ; un clic choisit une étape et arrête le défilement. */
export function QuestionJourney({ journey }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(true)
  const playing = auto && inView && !reduced

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setStep((s) => (s + 1) % journey.steps.length), STEP_DURATION)
    return () => clearTimeout(timer)
  }, [playing, step, journey.steps.length])

  return (
    <section className="py-24 sm:py-36">
      <div ref={ref} className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title={journey.title} />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <ol className="self-center">
            {journey.steps.map(({ id, title, text }, i) => (
              <li key={id} className="relative border-t border-border">
                {i === step && playing && (
                  <motion.span
                    key={step}
                    aria-hidden
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: STEP_DURATION / 1000, ease: 'linear' }}
                    className="absolute inset-x-0 -top-px h-0.5 origin-left bg-primary"
                  />
                )}
                <button
                  type="button"
                  aria-current={i === step ? 'step' : undefined}
                  onClick={() => {
                    setAuto(false)
                    setStep(i)
                  }}
                  className={cn('w-full py-6 text-left transition-opacity duration-300 hover:opacity-100', i === step ? 'opacity-100' : 'opacity-55')}
                >
                  <h3 className="font-display text-2xl font-bold tracking-tight">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
                </button>
              </li>
            ))}
          </ol>
          <figure>
            <Conversation question={journey.question} step={step} />
            <figcaption className="mt-4 text-muted-foreground">Exemple simplifié du parcours d’une question.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
