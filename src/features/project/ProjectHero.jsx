import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import { BlurFade } from '@/components/ui/blur-fade'
import { Badge } from '@/components/ui/badge'
import { Meteors } from '@/components/ui/meteors'
import { TextAnimate } from '@/components/ui/text-animate'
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

      <div className="mx-auto w-full max-w-6xl px-6">
        <Link
          to={{ pathname: '/', hash: '#projects' }}
          data-cursor="Retour"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Tous les projets
        </Link>

        <BlurFade>
          <Badge variant="outline" className="mb-5 h-7 px-3 text-xs uppercase tracking-[0.14em]">
            {project.context.period}
          </Badge>
        </BlurFade>

        <h1 className="font-display text-6xl leading-[0.95] font-bold tracking-tight sm:text-8xl">
          <TextAnimate as="span" by="character" animation="blurInUp" className="block">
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

        <BlurFade delay={0.6} offset={30} blur="12px" className="mx-auto mt-14 max-w-5xl">
          <DemoPlayer project={project} />
        </BlurFade>
      </div>
    </header>
  )
}
