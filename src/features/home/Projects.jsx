import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

import { SectionHeading } from '@/components/common/SectionHeading'
import { BlurFade } from '@/components/ui/blur-fade'
import { Badge } from '@/components/ui/badge'
import { MagicCard } from '@/components/ui/magic-card'
import { BrowserFrame } from '@/components/common/BrowserFrame'
import { OtherProjects } from './OtherProjects'
import { INTERNSHIP } from '@/data/internship'
import { PROJECTS } from '@/data/projects'
import { cn } from '@/lib/utils'

const isInternship = ({ id }) => INTERNSHIP.projects.includes(id)

const GROUPS = [
  { title: 'En alternance au NCU ÉLAN', text: INTERNSHIP.short, projects: PROJECTS.filter(isInternship) },
  {
    title: 'En équipe et entre amis',
    text: 'Une compétition nationale, un jeu fait à deux et un projet mené pendant ma formation à l’UHA 4.0.',
    projects: PROJECTS.filter((project) => !isInternship(project)),
  },
]

const COVER_MOTION = 'transition-transform duration-500 ease-out group-hover:scale-[1.025] group-hover:-rotate-[0.6deg]'

/** Capture dans une fenêtre de navigateur, ou image seule pour les projets filmés. */
function ProjectCover({ project }) {
  const image = (
    <img src={project.cover} alt={`Aperçu de ${project.title}`} loading="lazy" decoding="async" className="block w-full" />
  )
  if (project.coverPlain) {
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
          viewTransition
          className={cn('group grid gap-8 p-5 md:items-center md:p-8 lg:gap-12', flip ? 'md:grid-cols-[1fr_1.45fr]' : 'md:grid-cols-[1.45fr_1fr]')}
        >
          <div className={cn('relative', flip && 'md:order-2')}>
            <div
              aria-hidden
              className="absolute -inset-4 -z-10 rounded-[2rem] opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-80"
              style={{ background: `radial-gradient(circle, ${project.accent}40, transparent 70%)` }}
            />
            <ProjectCover project={project} />
          </div>

          <div className="flex flex-col gap-5">
            <div>
              {project.logo && <img src={project.logo} alt="" className="mb-3 h-12 w-auto dark:brightness-125" />}
              <p className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-primary">
                <span className="font-display text-base">0{index + 1}</span>
                <span className="h-px w-6 bg-primary" />
                {project.context.period}
              </p>
              <h4 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h4>
              <p className="mt-2 text-muted-foreground">{project.tagline}</p>
            </div>
            <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 6).map((t) => (
                <Badge key={t} variant="outline">{t}</Badge>
              ))}
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              Découvrir le projet
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading
          eyebrow="Projets"
          title="Des projets concrets, de l'idée à la mise en production."
          description="Une sélection de réalisations menées en alternance et en équipe à l'Université de Haute-Alsace, et un défi personnel entre amis."
        />
        <div className="space-y-20 sm:space-y-28">
          {GROUPS.map(({ title, text, projects }) => (
            <div key={title}>
              <BlurFade inView className="mb-8 grid gap-x-12 gap-y-3 border-t border-border pt-8 lg:grid-cols-2">
                <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h3>
                <p className="text-lg leading-relaxed text-muted-foreground">{text}</p>
              </BlurFade>
              <div className="space-y-8">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} index={PROJECTS.indexOf(project)} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <OtherProjects />
      </div>
    </section>
  )
}
