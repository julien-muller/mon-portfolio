import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { cn } from '@/lib/utils'
import { GameHeading } from './GameHeading'
import { LoopVideo } from '@/components/common/LoopVideo'
import { publicPath } from '@/lib/public-path'

const STATS = [
  { key: 'health', label: 'Vie', max: 450 },
  { key: 'damage', label: 'Dégâts', max: 50 },
  { key: 'speed', label: 'Vitesse', max: 3.6, unit: ' m/s' },
]

function StatBar({ label, value, max, unit = '' }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <dt className="text-muted-foreground">{label}</dt>
        <dd className="font-medium tabular-nums">{value.toLocaleString('fr-FR')}{unit}</dd>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <motion.div className="h-full origin-left rounded-full bg-(--game)" initial={false} animate={{ scaleX: value / max }} transition={{ type: 'spring', stiffness: 160, damping: 24 }} />
      </div>
    </div>
  )
}

export function Bestiary({ zombies }) {
  const [active, setActive] = useState(0)
  const zombie = zombies[active]
  const base = publicPath(`projects/zoby-zombs/zombie-${zombie.id}`)

  return (
    <section className="bg-muted/30 py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <GameHeading title="Cinq façons de mourir">
          Chaque type a sa vie, sa vitesse et sa démarche. Leur nombre et leur mélange changent à chaque manche.
        </GameHeading>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Types de zombies">
          {zombies.map((z, i) => (
            <button
              key={z.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                'rounded-full border px-5 py-2.5 text-sm font-medium transition-colors',
                i === active ? 'border-foreground bg-foreground text-background' : 'border-border text-muted-foreground hover:text-foreground',
              )}
            >
              {z.name}
            </button>
          ))}
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black ring-1 ring-border">
            <AnimatePresence initial={false}>
              <motion.div key={zombie.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="absolute inset-0">
                <LoopVideo src={`${base}.mp4`} poster={`${base}.jpg`} label={`${zombie.name} en marche`} className="h-full" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div>
            <h3 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{zombie.name}</h3>
            <p className="mt-2 text-sm font-medium text-(--game)">Dès la manche {zombie.from}</p>
            <p className="mt-4 min-h-14 text-lg leading-relaxed text-muted-foreground">{zombie.note}</p>
            <dl className="mt-8 space-y-5">
              {STATS.map(({ key, ...stat }) => (
                <StatBar key={key} value={zombie[key]} {...stat} />
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
