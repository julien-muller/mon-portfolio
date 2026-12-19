import { Quote } from 'lucide-react'

import { SectionHeading } from '@/components/common/SectionHeading'
import { CheckList } from '@/components/common/CheckList'
import { BlurFade } from '@/components/ui/blur-fade'
import { MagicCard } from '@/components/ui/magic-card'

export function ProjectResults({ project }) {
  const { results, accent } = project
  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-6">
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

        {results.testimonial && (
          <BlurFade inView delay={0.1} className="mt-14">
            <figure className="relative mx-auto max-w-3xl rounded-3xl border border-border bg-card p-8 sm:p-10">
              <Quote className="absolute -top-4 left-8 size-8 rounded-full bg-primary p-1.5 text-primary-foreground" />
              <blockquote className="font-display text-xl leading-snug sm:text-2xl">« {results.testimonial.quote} »</blockquote>
              <figcaption className="mt-5 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{results.testimonial.author}</span> · {results.testimonial.role}
              </figcaption>
            </figure>
          </BlurFade>
        )}
      </div>
    </section>
  )
}
