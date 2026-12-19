import { Briefcase, GraduationCap } from 'lucide-react'

import { SectionHeading } from '@/components/common/SectionHeading'
import { BlurFade } from '@/components/ui/blur-fade'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { EDUCATION, EXPERIENCES } from '@/data/journey'
import { SKILL_GROUPS } from '@/data/skills'

function Timeline({ entries }) {
  return (
    <ol className="relative ml-2 space-y-8 border-l border-border pl-8">
      {entries.map((entry) => (
        <li key={entry.title} className="relative">
          <span className="absolute top-1.5 -left-[2.4rem] size-3 rounded-full border-2 border-primary bg-background" />
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{entry.period}</span>
          <h3 className="mt-1 text-lg font-semibold sm:text-xl">{entry.title}</h3>
          <p className="text-sm font-medium text-foreground/70">{entry.company}</p>
          <p className="mt-2 leading-relaxed text-muted-foreground">{entry.description}</p>
        </li>
      ))}
    </ol>
  )
}

export function Journey() {
  return (
    <section id="journey" className="w-full py-24 sm:py-32">
      <div className="mx-auto grid w-full max-w-6xl gap-16 px-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHeading eyebrow="Parcours" title="Expérience & formation." className="mb-8" />
          <BlurFade inView delay={0.1}>
            <Tabs defaultValue="experience">
              <TabsList className="mb-8 h-10">
                <TabsTrigger value="experience" className="px-4"><Briefcase /> Expérience</TabsTrigger>
                <TabsTrigger value="education" className="px-4"><GraduationCap /> Formation</TabsTrigger>
              </TabsList>
              <TabsContent value="experience"><Timeline entries={EXPERIENCES} /></TabsContent>
              <TabsContent value="education"><Timeline entries={EDUCATION} /></TabsContent>
            </Tabs>
          </BlurFade>
        </div>

        <div>
          <SectionHeading eyebrow="Compétences" title="Ma boîte à outils." className="mb-8" />
          <div className="space-y-6">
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
