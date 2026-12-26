import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { BrowserFrame } from '@/components/common/BrowserFrame'
import { Zoomable } from '@/components/common/Zoomable'
import { cn } from '@/lib/utils'
import { ProjectHeading } from '@/features/project/ProjectHeading'

/** Trois modules : on choisit, la capture s'affiche en grand, les autres vues restent à portée de clic. */
export function ModuleExplorer({ modules, url }) {
  const [moduleIndex, setModuleIndex] = useState(0)
  const [shotIndex, setShotIndex] = useState(0)
  const active = modules.items[moduleIndex]
  const shot = active.shots[shotIndex]

  return (
    <section className="bg-(--project-tint) py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title={modules.title} />
        <div className="mb-8 grid items-end gap-6 lg:grid-cols-[auto_1fr] lg:gap-16">
          <div role="group" aria-label="Modules" className="flex w-fit max-w-full flex-wrap gap-1 rounded-3xl bg-background p-1.5 ring-1 ring-border">
            {modules.items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={i === moduleIndex}
                onClick={() => {
                  setModuleIndex(i)
                  setShotIndex(0)
                }}
                className={cn(
                  'relative rounded-full px-5 py-3 font-medium transition-colors sm:px-7',
                  i === moduleIndex ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {i === moduleIndex && (
                  <motion.span layoutId="module-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
                )}
                <span className="relative">{item.name}</span>
              </button>
            ))}
          </div>
          <p className="text-lg leading-relaxed text-foreground/80 lg:min-h-[5.5rem]">{active.text}</p>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={shot.src}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <Zoomable src={shot.src} alt={shot.caption}>
              <BrowserFrame url={url}>
                <img src={shot.src} alt={shot.caption} loading="lazy" decoding="async" className="block aspect-[1853/958] w-full bg-white object-contain" />
              </BrowserFrame>
            </Zoomable>
          </motion.div>
        </AnimatePresence>

        <div role="group" aria-label="Vues du module" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {active.shots.map(({ src, caption }, i) => (
            <button
              key={src}
              type="button"
              aria-pressed={i === shotIndex}
              onClick={() => setShotIndex(i)}
              className={cn(
                'rounded-xl border-2 bg-background px-4 py-3 text-left font-medium transition-colors',
                i === shotIndex ? 'border-primary' : 'border-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              {caption}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
