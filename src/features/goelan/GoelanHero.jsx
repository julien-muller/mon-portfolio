import { BrowserFrame } from '@/components/common/BrowserFrame'
import { LoopVideo } from '@/components/common/LoopVideo'
import { BlurFade } from '@/components/ui/blur-fade'
import { Meteors } from '@/components/ui/meteors'
import { TextAnimate } from '@/components/ui/text-animate'
import { BackLink } from '@/features/project/BackLink'
import { TiltMedia } from '@/features/project/TiltMedia'

/** Un ciel, un nom, et le chatbot en action. */
export function GoelanHero({ project }) {
  return (
    <header className="relative isolate overflow-hidden pt-28 sm:pt-36">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[70rem] bg-[radial-gradient(90%_55%_at_50%_0%,color-mix(in_oklch,var(--primary)_38%,transparent),transparent)]"
      />
      <Meteors number={18} />

      <div className="mx-auto w-full max-w-7xl px-6 text-center">
        <BackLink />
        <h1 className="mt-8 font-display text-[clamp(4.5rem,19vw,16rem)] leading-[0.82] font-extrabold tracking-tighter">
          <TextAnimate as="span" by="character" animation="blurInUp" once className="block" segmentClassName="bg-linear-to-b from-foreground to-primary bg-clip-text pb-[0.08em] text-transparent">
            {project.title}
          </TextAnimate>
        </h1>
        <BlurFade delay={0.3}>
          <p className="mx-auto mt-6 max-w-2xl text-xl leading-snug text-balance text-foreground/80 sm:text-2xl">{project.tagline}</p>
        </BlurFade>

        <TiltMedia className="mt-14 sm:mt-20">
          <BrowserFrame url={project.url} className="shadow-2xl">
            <LoopVideo src={project.media.demo} poster={project.media.poster} label="Une question posée à GOELAN" />
          </BrowserFrame>
        </TiltMedia>

        <BlurFade inView>
          <p className="mx-auto mt-20 max-w-4xl font-display text-2xl leading-snug font-semibold text-balance sm:mt-28 sm:text-4xl">{project.intro}</p>
        </BlurFade>
      </div>
    </header>
  )
}
