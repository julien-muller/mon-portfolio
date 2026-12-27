import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

import { PartnerLogos } from '@/components/common/PartnerLogos'
import { SectionHeading } from '@/components/common/SectionHeading'
import { TeamMember } from '@/components/common/TeamMember'
import { BlurFade } from '@/components/ui/blur-fade'
import { INTERNSHIP } from '@/data/internship'
import { getProject } from '@/data/projects'

/** Situe le projet dans l'alternance : la structure, le binôme et l'autre projet mené en parallèle. */
export function Internship({ project }) {
  if (!INTERNSHIP.projects.includes(project.id)) return null
  const sibling = getProject(INTERNSHIP.projects.find((id) => id !== project.id))

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading eyebrow="Mon alternance" title={INTERNSHIP.title} />
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <BlurFade inView className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {INTERNSHIP.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Link to={`/projets/${sibling.id}`} viewTransition className="group inline-flex items-center gap-2 font-medium text-foreground underline underline-offset-4">
              Voir l’autre projet : {sibling.title}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </BlurFade>
          <BlurFade inView delay={0.1} className="grid content-start gap-8 sm:grid-cols-2 lg:grid-cols-1">
            {INTERNSHIP.team.map((member) => (
              <TeamMember key={member.name} {...member} />
            ))}
          </BlurFade>
        </div>
        <BlurFade inView className="mt-16">
          <PartnerLogos partners={INTERNSHIP.partners} />
        </BlurFade>
      </div>
    </section>
  )
}
