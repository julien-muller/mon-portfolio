import { DiagramFrame } from '@/components/common/DiagramFrame'
import { cn } from '@/lib/utils'

/** Un même type de formation, rangé pour chaque université : [niveau, UHA, UNISTRA]. */
const LEVELS = [
  ['Université', 'UHA', 'UNISTRA'],
  ['Ville', 'Mulhouse', 'Strasbourg'],
  ['Campus', 'Fonderie', 'Esplanade'],
  ['Composante', 'IUT Mulhouse', 'Faculté des Sciences'],
  ['Domaine', 'Informatique', 'Informatique'],
  ['Niveau', 'Licence Pro (Bac+3)', 'Licence (Bac+3)'],
  ['Formation', 'LP Dev. Web', 'L3 Informatique'],
  ['Parcours', 'Classique, alternance', 'Classique, alternance'],
  ['Documents', 'Base vectorielle', 'Base vectorielle'],
]

const CELL = 'rounded-lg border px-3 py-2 text-center text-sm font-medium'
const UHA = 'border-blue-500/30 bg-blue-500/[0.08]'
const UNISTRA = 'border-emerald-500/30 bg-emerald-500/[0.08]'
const LABEL = 'text-xs font-medium text-muted-foreground sm:text-sm'

/** Avant : tout au même niveau. Après : dix niveaux, une branche par université. */
export function StructureDiagram() {
  return (
    <DiagramFrame caption="Chaque formation porte maintenant son adresse complète.">
      <p className="mb-3 font-display text-lg font-semibold">Avant</p>
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-border p-4">
        <span className={cn(CELL, 'border-border bg-card')}>Licence Informatique</span>
        <span className={cn(CELL, 'border-border bg-card')}>Licence Informatique</span>
        <span className="text-sm text-muted-foreground">Mulhouse ou Strasbourg ? Impossible à dire.</span>
      </div>

      <p className="mt-8 mb-3 font-display text-lg font-semibold">Après</p>
      <div className="grid grid-cols-[auto_1fr_1fr] items-center gap-x-3 gap-y-1.5">
        <span className={LABEL}>Région</span>
        <span className={cn(CELL, 'col-span-2 border-border bg-card')}>Grand Est</span>
        {LEVELS.map(([level, uha, unistra]) => (
          <div key={level} className="contents">
            <span className={LABEL}>{level}</span>
            <span className={cn(CELL, UHA)}>{uha}</span>
            <span className={cn(CELL, UNISTRA)}>{unistra}</span>
          </div>
        ))}
      </div>
    </DiagramFrame>
  )
}
