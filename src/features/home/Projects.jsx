import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

import { SectionHeading } from '@/components/common/SectionHeading'
import { BlurFade } from '@/components/ui/blur-fade'
import { Badge } from '@/components/ui/badge'
import { MagicCard } from '@/components/ui/magic-card'
import { BrowserFrame } from '@/components/common/BrowserFrame'
import { OtherProjects } from './OtherProjects'
import { PROJECTS } from '@/data/projects'
import { cn } from '@/lib/utils'

const COVER_MOTION = 'transition-transform duration-500 ease-out group-hover:scale-[1.025] group-hover:-rotate-[0.6deg]'

/** Capture dans une fenêtre de navigateur, ou image seule pour un jeu. */
function ProjectCover({ project }) {
  const image = (
    <img src={project.cover} alt={`Aperçu de ${project.title}`} loading="lazy" decoding="async" className="block w-full" />
  )
  if (project.layout === 'game') {
    return <div className={cn('overflow-hidden rounded-xl shadow-xl ring-1 ring-foreground/10', COVER_MOTION)}>{image}</div>
  }
  return (
    <BrowserFrame url={project.url ?? `${project.id}.uha.fr`} className={COVER_MOTION}>
      {image}
    </BrowserFrame>
  )
}

function ProjectCard({ project, index }) {
  const flip = index % 2 === 1
  return (
    <BlurFade inView offset={24} blur="10px" duration={0.7}>
      <MagicCard
        className="rounded-3xl"
        gradientSize={420}
        gradientFrom={project.accent}
        gradientTo="#ff5a1f"
        gradientColor="rgba(255,90,31,0.07)"
      >
        <Link
          to={`/projets/${project.id}`}
          data-cursor="Voir le projet"
          className="group grid gap-8 p-5 md:grid-cols-[1.25fr_1fr] md:items-center md:p-8 lg:gap-12"
        >
          <div className={cn('relative', flip && 'md:order-2')}>
            <div
              aria-hidden
              className="absolute -inset-4 -z-10 rounded-[2rem] opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-80"
              style={{ background: `radial-gradient(circle, ${project.accent}55, transparent 70%)` }}
            />
            <ProjectCover project={project} />
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-primary">
                <span className="font-display text-base">0{index + 1}</span>
                <span className="h-px w-6 bg-primary" />
                {project.context.period}
              </p>
              <h3 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h3>
              <p className="mt-2 text-muted-foreground">{project.tagline}</p>
            </div>
            <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 6).map((t) => (
                <Badge key={t} variant="outline">{t}</Badge>
              ))}
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-all group-hover:gap-3 group-hover:bg-primary group-hover:text-primary-foreground">
              Découvrir le projet <ArrowUpRight className="size-4" />
            </span>
          </div>
        </Link>
      </MagicCard>
    </BlurFade>
  )
}

export function Projects() {
  return (
    <section id="projects" className="w-full bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projets"
          title="Des projets concrets, de l'idée à la mise en production."
          description="Une sélection de réalisations menées en alternance et en équipe à l'Université de Haute-Alsace, et un défi personnel entre amis."
        />
        <div className="space-y-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        <OtherProjects />
      </div>
    </section>
  )
}
