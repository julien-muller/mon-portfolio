import { Fragment } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'

import { DiagramFrame } from '@/components/common/DiagramFrame'

const STEPS = [
  { title: 'Un premier LLM lit la question', text: 'Il décide s’il faut chercher une information.', exit: 'Question simple', next: 'Il faut chercher : liste, détail ou web' },
  { title: 'Un deuxième rédige avec les résultats', text: 'Il vérifie qu’il a tout ce qu’il faut.', exit: 'Tout est là', next: 'Il manque quelque chose : nouvelle recherche' },
  { title: 'Un troisième rassemble le tout', text: 'Seulement pour les questions complexes.', exit: 'Question complexe' },
]

/** La pipeline s'arrête dès qu'elle peut répondre : une sortie possible à chaque étape. */
export function PipelineDiagram() {
  return (
    <DiagramFrame caption="Trois sorties possibles : la réponse part dès qu’elle est prête.">
      <ol>
        {STEPS.map(({ title, text, exit, next }) => (
          <Fragment key={title}>
            <li className="grid items-center gap-3 sm:grid-cols-[1fr_auto_10rem]">
              <div className="rounded-xl border border-border bg-card px-5 py-4 shadow-sm">
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
              <ArrowRight aria-hidden className="hidden size-5 text-primary sm:block" />
              <div className="rounded-xl bg-primary/10 px-4 py-3 text-sm">
                <p className="text-muted-foreground">{exit}</p>
                <p className="font-semibold">Réponse envoyée</p>
              </div>
            </li>
            {next && (
              <li className="flex items-center gap-2 py-4 pl-5 text-sm text-muted-foreground">
                <ArrowDown aria-hidden className="size-4 shrink-0" /> {next}
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </DiagramFrame>
  )
}
