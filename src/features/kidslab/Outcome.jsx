import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { cn } from '@/lib/utils'
import { ProjectHeading } from '@/features/project/ProjectHeading'

const COLORS = { victory: 'bg-emerald-600 text-white', defeat: 'bg-red-600 text-white' }

/** Victoire ou défaite : on choisit la fin de la partie. */
export function Outcome({ outcome }) {
  const [index, setIndex] = useState(0)
  const active = outcome.options[index]

  return (
    <section className="bg-muted/30 py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title={outcome.title} className="mb-10 sm:mb-12" />
        <div className="mb-10 flex flex-wrap items-center gap-x-10 gap-y-6">
          <div role="group" aria-label="Fin de partie" className="flex gap-3">
            {outcome.options.map((option, i) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  'rounded-full px-6 py-3 text-lg font-semibold transition-all duration-300',
                  i === index ? COLORS[option.id] : 'bg-muted text-muted-foreground hover:text-foreground',
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="max-w-xl text-lg text-muted-foreground">{active.text}</p>
        </div>
        <div className="relative aspect-[1851/961] overflow-hidden rounded-2xl shadow-xl ring-1 ring-border">
          <AnimatePresence initial={false}>
            <motion.img
              key={active.id}
              src={active.src}
              alt={`Écran de fin : ${active.label.toLowerCase()}`}
              initial={{ opacity: 0, scale: 1.12 }}
              animate={{ opacity: 1, scale: 1, x: active.id === 'defeat' ? [0, -14, 12, -8, 5, 0] : 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 size-full object-cover"
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
