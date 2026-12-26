import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { Check, LoaderCircle } from 'lucide-react'

import { cn } from '@/lib/utils'
import { ProjectHeading } from '@/features/project/ProjectHeading'

const TICK = 1500

function Step({ step, state, last }) {
  return (
    <li className="relative flex flex-1 gap-5 pb-10 last:pb-0 lg:flex-col lg:gap-0 lg:pr-6 lg:pb-0">
      {!last && (
        <span aria-hidden className="absolute top-14 bottom-0 left-7 w-0.5 bg-border lg:top-7 lg:right-0 lg:bottom-auto lg:left-14 lg:h-0.5 lg:w-auto">
          <motion.span
            initial={false}
            animate={{ scale: state === 'done' ? 1 : 0 }}
            transition={{ duration: state === 'done' ? 0.6 : 0 }}
            className="absolute inset-0 origin-top-left bg-primary"
          />
        </span>
      )}
      <span
        className={cn(
          'relative flex size-14 shrink-0 items-center justify-center rounded-2xl border-2 transition-colors duration-500',
          state === 'done' && 'border-primary bg-primary text-primary-foreground',
          state === 'running' && 'border-primary bg-background text-primary',
          state === 'waiting' && 'border-border bg-background text-muted-foreground',
        )}
      >
        {state === 'done' && <Check className="size-6" />}
        {state === 'running' && <LoaderCircle className="size-6 animate-spin" />}
      </span>
      <div className="lg:mt-5">
        <h3 className="font-display text-xl leading-tight font-bold">{step.label}</h3>
        <p className="mt-1 font-mono text-sm break-all text-muted-foreground">{step.name}</p>
      </div>
    </li>
  )
}

/** Reconstitution animée d'une exécution : les étapes passent en attente, en cours, puis terminées. */
export function BenchmarkRun({ run }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduced = useReducedMotion()
  const count = run.steps.length
  const [current, setCurrent] = useState(0)
  const position = reduced ? count : current

  useEffect(() => {
    if (!inView || reduced) return
    // une pause une fois tout terminé, puis on relance
    const timer = setTimeout(() => setCurrent((c) => (c >= count ? 0 : c + 1)), current >= count ? TICK * 2 : TICK)
    return () => clearTimeout(timer)
  }, [current, inView, reduced, count])

  return (
    <section className="py-24 sm:py-36">
      <div ref={ref} className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title={run.title}>{run.text}</ProjectHeading>
        <ol className="flex flex-col lg:flex-row">
          {run.steps.map((step, i) => (
            <Step key={step.name} step={step} last={i === count - 1} state={i < position ? 'done' : i === position ? 'running' : 'waiting'} />
          ))}
        </ol>
        <p className="mt-10 text-muted-foreground">Reconstitution animée d’un workflow de benchmark.</p>
      </div>
    </section>
  )
}
