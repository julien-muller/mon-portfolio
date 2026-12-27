import { ArrowUpRight } from 'lucide-react'

import { SectionHeading } from '@/components/common/SectionHeading'
import { CheckList } from '@/components/common/CheckList'
import { BlurFade } from '@/components/ui/blur-fade'
import { Button } from '@/components/ui/button'
import { MagicCard } from '@/components/ui/magic-card'

export function ProjectResults({ project }) {
  const { results, accent } = project
  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading eyebrow="Résultats" title={results.title} />

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {results.stats.map((s, i) => (
            <BlurFade key={s.label} inView delay={i * 0.07}>
              <MagicCard className="h-full rounded-2xl" gradientFrom={accent} gradientTo="#ff5a1f" gradientColor="rgba(255,90,31,0.08)">
                <div className="p-6">
                  <p className="font-display text-2xl font-bold tracking-tight text-primary">{s.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
                </div>
              </MagicCard>
            </BlurFade>
          ))}
        </div>

        <CheckList items={results.features} columns />

        {project.live && (
          <Button
            variant="outline"
            className="group mt-12 h-11 rounded-full px-5"
            nativeButton={false}
            render={<a href={project.live} target="_blank" rel="noreferrer" />}
          >
            Tester {project.title}
            <ArrowUpRight className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>
        )}
      </div>
    </section>
  )
}
