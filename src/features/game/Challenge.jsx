import { Lock } from 'lucide-react'

import { GithubIcon } from '@/components/common/icons'
import { TeamMember } from '@/components/common/TeamMember'
import { BlurFade } from '@/components/ui/blur-fade'
import { GameHeading } from './GameHeading'

export function Challenge({ challenge, repository }) {
  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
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
              <TeamMember key={mate.name} {...mate} />
            ))}
          </BlurFade>
        </div>
      </div>
    </section>
  )
}
