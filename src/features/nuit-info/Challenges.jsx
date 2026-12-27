import { SectionHeading } from '@/components/common/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { BlurFade } from '@/components/ui/blur-fade'

/** Les défis d'entreprises et d'écoles relevés par l'équipe. */
export function Challenges({ challenges }) {
  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading eyebrow="Les défis" title={challenges.title} />
        <ul className="divide-y divide-border border-y border-border">
          {challenges.items.map(({ name, by, text, mine }, i) => (
            <li key={name}>
              <BlurFade inView delay={i * 0.05} className="grid gap-x-10 gap-y-1 py-6 lg:grid-cols-[1.5fr_1fr_1.5fr] lg:items-baseline">
                <h3 className="flex flex-wrap items-center gap-3 font-display text-2xl font-bold tracking-tight">
                  {name}
                  {mine && <Badge>Ma part</Badge>}
                </h3>
                <p className="font-medium">{by}</p>
                <p className="text-muted-foreground">{text}</p>
              </BlurFade>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
