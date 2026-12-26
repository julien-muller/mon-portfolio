import { BrowserFrame } from '@/components/common/BrowserFrame'
import { BlurFade } from '@/components/ui/blur-fade'
import { Meteors } from '@/components/ui/meteors'
import { TextAnimate } from '@/components/ui/text-animate'
import { BackLink } from '@/features/project/BackLink'
import { TiltMedia } from '@/features/project/TiltMedia'

/** Papier millimétré en fond, titre à gauche, tableau de bord qui déborde. */
export function MetricsHero({ project }) {
  return (
    <header className="relative isolate overflow-hidden pt-28 sm:pt-36">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,color-mix(in_oklch,var(--primary)_22%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--primary)_22%,transparent)_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:radial-gradient(90%_60%_at_80%_0%,black,transparent)]"
      />
      <Meteors number={16} />

      <div className="mx-auto w-full max-w-7xl px-6">
        <BackLink />
        <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1.7fr_1fr]">
          <h1 className="font-display text-[clamp(3.75rem,13vw,11rem)] leading-[0.84] font-extrabold tracking-tighter">
            {project.title.split(' ').map((word, i) => (
              <TextAnimate key={word} as="span" by="character" animation="slideUp" once delay={i * 0.2} className={i ? 'block text-primary' : 'block'}>
                {word}
              </TextAnimate>
            ))}
          </h1>
          <BlurFade delay={0.4}>
            <p className="text-xl leading-snug text-balance text-foreground/80 sm:text-2xl lg:pb-4">{project.tagline}</p>
          </BlurFade>
        </div>
        <TiltMedia className="mt-14 sm:mt-20">
          <BrowserFrame url={project.url} className="shadow-2xl">
            <img src={project.cover} alt="Tableau de bord de Goelan Metrics" decoding="async" className="block w-full" />
          </BrowserFrame>
        </TiltMedia>
      </div>
    </header>
  )
}
