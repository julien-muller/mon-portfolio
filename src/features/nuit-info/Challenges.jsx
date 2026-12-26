import { BlurFade } from '@/components/ui/blur-fade'
import { ProjectHeading } from '@/features/project/ProjectHeading'

/** Les cinq défis d'entreprise ; ceux dont j'étais responsable sont signalés. */
export function Challenges({ challenges }) {
  return (
    <section className="bg-(--project-tint) py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title={challenges.title} />
        <ul>
          {challenges.items.map(({ name, by, text, mine }, i) => (
            <li key={name} className="border-t border-foreground/15 last:border-b">
              <BlurFade inView delay={i * 0.04} className="grid gap-x-10 gap-y-2 py-7 lg:grid-cols-[1.7fr_1fr_1.3fr] lg:items-baseline">
                <h3 className="font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                  {name}
                  {mine && <span className="ml-3 inline-block -translate-y-1 rounded-full bg-primary px-3 py-1 font-sans text-sm font-medium tracking-normal text-primary-foreground">Moi</span>}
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
