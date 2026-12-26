import { BlurFade } from '@/components/ui/blur-fade'
import { cn } from '@/lib/utils'
import { ProjectHeading } from '@/features/project/ProjectHeading'
import { LoopVideo } from '@/components/common/LoopVideo'

function Controls({ items }) {
  return (
    <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-border pt-10 sm:grid-cols-4">
      {items.map(({ keys, label }) => (
        <div key={label}>
          <dt className="flex flex-wrap gap-1">
            {keys.map((key) => (
              <kbd key={key} className="rounded-md border border-b-2 border-border bg-muted px-2 py-1 font-sans text-sm font-medium">{key}</kbd>
            ))}
          </dt>
          <dd className="mt-2 text-sm text-muted-foreground">{label}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Gameplay({ steps, controls }) {
  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title="Comment on joue">
          Une manche commence, la ville se remplit. Il faut tuer tous les zombies pour souffler dix secondes, puis la suivante démarre, plus dure.
        </ProjectHeading>
        <div className="space-y-20 sm:space-y-28">
          {steps.map((step, i) => (
            <div key={step.title} className={cn('grid items-center gap-8 lg:gap-12', i % 2 === 1 ? 'lg:grid-cols-[1fr_2.4fr]' : 'lg:grid-cols-[2.4fr_1fr]')}>
              <BlurFade inView offset={24} className={cn(i % 2 === 1 && 'lg:order-2')}>
                <LoopVideo src={step.video} poster={step.poster} label={step.title} className="aspect-video rounded-2xl ring-1 ring-border" />
              </BlurFade>
              <BlurFade inView delay={0.1}>
                <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{step.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{step.text}</p>
              </BlurFade>
            </div>
          ))}
        </div>
        <Controls items={controls} />
      </div>
    </section>
  )
}
