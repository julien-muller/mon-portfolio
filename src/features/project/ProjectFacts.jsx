import { BlurFade } from '@/components/ui/blur-fade'

const FACTS = [
  { key: 'role', label: 'Rôle' },
  { key: 'company', label: 'Structure' },
  { key: 'period', label: 'Période' },
  { key: 'team', label: 'Équipe' },
]

/** Fiche du projet : rôle, structure, période, équipe, puis la stack. */
export function ProjectFacts({ project }) {
  return (
    <section className="py-16 sm:py-24">
      <dl className="mx-auto grid w-full max-w-7xl gap-x-10 gap-y-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {FACTS.map(({ key, label }, i) => (
          <BlurFade key={key} inView delay={i * 0.06} className="border-t border-border pt-4">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 text-lg leading-snug font-medium">{project.context[key]}</dd>
          </BlurFade>
        ))}
        <BlurFade inView delay={0.24} className="border-t border-border pt-4 sm:col-span-2 lg:col-span-4">
          <dt className="text-sm text-muted-foreground">Technologies</dt>
          <dd className="mt-1 text-lg leading-snug font-medium">{project.stack.join(', ')}</dd>
        </BlurFade>
      </dl>
    </section>
  )
}
