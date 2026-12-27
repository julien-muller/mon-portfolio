import { LoopVideo } from '@/components/common/LoopVideo'
import { SectionHeading } from '@/components/common/SectionHeading'
import { BlurFade } from '@/components/ui/blur-fade'

/** Les quatre bornes du casino, filmées en pleine partie. */
export function CasinoGames({ casino }) {
  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading eyebrow="Le casino en 3D" title={casino.title} description={casino.text} />
        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
          {casino.games.map(({ id, name, text, video, poster }, i) => (
            <BlurFade key={id} inView delay={(i % 2) * 0.1} offset={20}>
              <LoopVideo src={video} poster={poster} label={`Une partie de ${name}`} className="aspect-video rounded-2xl shadow-lg ring-1 ring-border" />
              <h3 className="mt-6 font-display text-2xl font-bold tracking-tight sm:text-3xl">{name}</h3>
              <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{text}</p>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}
