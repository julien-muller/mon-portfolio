import { LoopVideo } from '@/components/common/LoopVideo'
import { BlurFade } from '@/components/ui/blur-fade'
import { ProjectHeading } from '@/features/project/ProjectHeading'

export function Casino({ casino }) {
  return (
    <section data-project="nuit-info" className="dark relative isolate overflow-hidden bg-[oklch(0.17_0.06_293)] py-24 text-foreground sm:py-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_85%_15%,oklch(0.55_0.25_340/0.45),transparent),radial-gradient(50%_50%_at_5%_70%,oklch(0.6_0.15_220/0.35),transparent)]" />
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title={casino.title} />
        <BlurFade inView offset={40} duration={0.8}>
          <LoopVideo src={casino.video.src} label={casino.video.label} className="aspect-[16/10] rounded-2xl ring-1 ring-white/20" />
        </BlurFade>
        <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.2fr]">
          <BlurFade inView>
            <p className="text-lg leading-relaxed text-foreground/85 sm:text-xl">{casino.text}</p>
          </BlurFade>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {casino.games.map(({ name, text }, i) => (
              <BlurFade key={name} inView delay={i * 0.07}>
                <dt className="font-display text-2xl font-bold">{name}</dt>
                <dd className="mt-1 text-foreground/75">{text}</dd>
              </BlurFade>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
