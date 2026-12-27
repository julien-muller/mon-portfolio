import { Briefcase, GraduationCap } from 'lucide-react'

import { SectionHeading } from '@/components/common/SectionHeading'
import { BlurFade } from '@/components/ui/blur-fade'
import { Badge } from '@/components/ui/badge'
import { EDUCATION, EXPERIENCES } from '@/data/journey'
import { SKILL_GROUPS } from '@/data/skills'

function Timeline({ entries }) {
  return (
    <ol className="relative ml-2 space-y-8 border-l border-border pl-8">
      {entries.map((entry) => (
        <li key={entry.title} className="relative">
          <span className="absolute top-1.5 -left-[2.4rem] size-3 rounded-full border-2 border-primary bg-background" />
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{entry.period}</span>
          <h4 className="mt-1 text-lg font-semibold sm:text-xl">{entry.title}</h4>
          <p className="text-sm font-medium text-foreground/70">{entry.company}</p>
          <p className="mt-2 leading-relaxed text-muted-foreground">{entry.description}</p>
        </li>
      ))}
    </ol>
  )
}

function Track({ icon: Icon, title, entries }) {
  return (
    <>
      <h3 className="mb-8 flex items-center gap-3 font-display text-2xl font-bold tracking-tight">
        <Icon className="size-6 text-primary" aria-hidden /> {title}
      </h3>
      <Timeline entries={entries} />
    </>
  )
}

export function Journey() {
  return (
    <section id="journey" className="w-full py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading eyebrow="Parcours" title="Expérience & formation." />
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <BlurFade inView delay={0.1}>
            <Track icon={Briefcase} title="Expérience" entries={EXPERIENCES} />
          </BlurFade>
          <BlurFade inView delay={0.2}>
            <Track icon={GraduationCap} title="Formation" entries={EDUCATION} />
          </BlurFade>
        </div>

        <div className="mt-24">
          <SectionHeading eyebrow="Compétences" title="Ma boîte à outils." className="mb-8" />
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group, i) => (
              <BlurFade key={group.id} inView delay={0.1 + i * 0.06}>
                <h3 className="mb-2.5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item} variant="secondary" className="h-7 px-3 text-sm transition-colors hover:bg-primary hover:text-primary-foreground">
                      {item}
                    </Badge>
                  ))}
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
