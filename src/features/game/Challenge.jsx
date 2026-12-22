import { ArrowUpRight, Lock } from 'lucide-react'

import { GithubIcon } from '@/components/common/icons'
import { BlurFade } from '@/components/ui/blur-fade'
import { GameHeading } from './GameHeading'

function Teammate({ name, initials, url, work }) {
  return (
    <div className="border-t border-border pt-6">
      <a href={url} target="_blank" rel="noreferrer" data-cursor="Profil GitHub" className="group flex items-center gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-foreground font-display font-bold text-background">{initials}</span>
        <span className="font-display text-2xl leading-tight font-semibold">{name}</span>
        <ArrowUpRight className="ml-auto size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
      <ul className="mt-5 space-y-1.5 text-muted-foreground">
        {work.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export function Challenge({ challenge, repository }) {
  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto w-full max-w-6xl px-6">
        <GameHeading title={challenge.title} />
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <BlurFade inView className="space-y-5 text-lg leading-relaxed text-foreground/85">
            {challenge.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {repository.public ? (
              <a href={repository.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-medium underline underline-offset-4">
                <GithubIcon className="size-4" /> Voir le code
              </a>
            ) : (
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Lock className="size-4" /> Code hébergé sur GitHub, dépôt privé
              </p>
            )}
          </BlurFade>
          <BlurFade inView delay={0.1} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {challenge.team.map((mate) => (
              <Teammate key={mate.name} {...mate} />
            ))}
          </BlurFade>
        </div>
      </div>
    </section>
  )
}
