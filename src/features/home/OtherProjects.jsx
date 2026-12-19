import { BlurFade } from '@/components/ui/blur-fade'
import { Badge } from '@/components/ui/badge'
import { MagicCard } from '@/components/ui/magic-card'
import { OTHER_PROJECTS, PROJECT_KINDS } from '@/data/projects'

/** Autres réalisations : cartes compactes (pas de page dédiée). */
export function OtherProjects() {
  return (
    <div className="mt-24">
      <BlurFade inView>
        <h3 className="font-display mb-8 text-2xl font-bold tracking-tight sm:text-3xl">Et aussi…</h3>
      </BlurFade>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {OTHER_PROJECTS.map((project, i) => (
          <BlurFade key={project.id} inView delay={0.05 * (i % 3)} className="h-full">
            <MagicCard
              className="h-full rounded-2xl"
              gradientSize={240}
              gradientFrom="#ff5a1f"
              gradientTo="#ffb27a"
              gradientColor="rgba(255,90,31,0.08)"
            >
              <article className="flex h-full flex-col gap-4 p-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary" className="h-5 px-2.5">{PROJECT_KINDS[project.kind]}</Badge>
                  <span className="text-xs text-muted-foreground">{project.period}</span>
                </div>
                <h4 className="font-display text-2xl font-bold tracking-tight">{project.title}</h4>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((t) => (
                    <Badge key={t} variant="outline">{t}</Badge>
                  ))}
                </div>
              </article>
            </MagicCard>
          </BlurFade>
        ))}
      </div>
    </div>
  )
}
