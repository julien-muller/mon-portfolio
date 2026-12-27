import { BlurFade } from '@/components/ui/blur-fade'
import { Badge } from '@/components/ui/badge'
import { Meteors } from '@/components/ui/meteors'
import { TextAnimate } from '@/components/ui/text-animate'
import { BackLink } from './BackLink'
import { DemoPlayer } from './DemoPlayer'

export function ProjectHero({ project }) {
  return (
    <header className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem]"
        style={{ background: `radial-gradient(60% 70% at 50% 0%, ${project.accent}33, transparent 70%)` }}
      />
      <Meteors number={14} className="opacity-60" />

      <div className="mx-auto w-full max-w-7xl px-6">
        <BackLink className="mb-8" />

        <BlurFade>
          <Badge variant="outline" className="mb-5 h-7 px-3 text-xs uppercase tracking-[0.14em]">
            {project.context.period}
          </Badge>
        </BlurFade>

        <h1 className="flex flex-wrap items-center gap-x-6 gap-y-3 font-display text-6xl leading-[0.95] font-bold tracking-tight sm:text-8xl">
          {project.logo && <img src={project.logo} alt="" className="h-[0.95em] w-auto dark:brightness-125" />}
          <TextAnimate as="span" by="word" animation="blurInUp" className="block">
            {project.title}
          </TextAnimate>
        </h1>

        <BlurFade delay={0.3}>
          <p className="mt-5 max-w-2xl text-xl text-muted-foreground sm:text-2xl">{project.tagline}</p>
        </BlurFade>

        <BlurFade delay={0.45} className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <Badge key={t} variant="secondary">{t}</Badge>
          ))}
        </BlurFade>

        <BlurFade delay={0.6} offset={30} blur="12px" className="mt-14">
          <DemoPlayer project={project} />
        </BlurFade>
      </div>
    </header>
  )
}
