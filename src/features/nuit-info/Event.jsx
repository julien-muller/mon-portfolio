import { BlurFade } from '@/components/ui/blur-fade'
import { NumberTicker } from '@/components/ui/number-ticker'
import { ProjectHeading } from '@/features/project/ProjectHeading'

/** C'est quoi, la Nuit de l'Info ? */
export function Event({ event }) {
  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
          <ProjectHeading title={event.title} className="mb-0 sm:mb-0" />
          <BlurFade inView className="space-y-5 text-lg leading-relaxed text-foreground/80">
            {event.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </BlurFade>
        </div>
        <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {event.numbers.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-2 text-lg text-muted-foreground">{label}</dt>
              <dd className="font-display text-7xl leading-none font-extrabold tracking-tighter text-primary sm:text-9xl">
                <NumberTicker value={value} className="tracking-tighter text-primary proportional-nums dark:text-primary" />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
