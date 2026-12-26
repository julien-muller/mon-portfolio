import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

import { BrowserFrame } from '@/components/common/BrowserFrame'
import { SectionHeading } from '@/components/common/SectionHeading'
import { PROJECTS } from '@/data/projects'
import { cn } from '@/lib/utils'
import { OtherProjects } from './OtherProjects'

/** Capture dans une fenêtre de navigateur, ou image seule pour les projets de jeu. */
function ProjectCover({ project }) {
  const image = (
    <img src={project.cover} alt={`Aperçu de ${project.title}`} loading="lazy" decoding="async" className={cn('block w-full', project.coverPlain && 'aspect-[16/10] object-cover')} />
  )
  if (project.coverPlain) return <div className="overflow-hidden rounded-xl shadow-2xl ring-1 ring-foreground/10">{image}</div>
  return (
    <BrowserFrame url={project.url} className="shadow-2xl">
      {image}
    </BrowserFrame>
  )
}

/** Grande carte à la couleur du projet. Sur grand écran, elles s'empilent : la suivante recouvre la précédente, qui recule. */
function ProjectCard({ project }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])

  return (
    <li ref={ref} className="lg:sticky lg:top-24">
      <motion.div style={reduced ? undefined : { scale, transformOrigin: '50% 0%' }}>
        <Link
          to={`/projets/${project.id}`}
          viewTransition
          data-project={project.id}
          className="group grid items-center gap-8 overflow-hidden rounded-[2rem] bg-(--project-tint) p-6 ring-1 ring-foreground/5 focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none sm:p-10 lg:h-[min(44rem,calc(100svh-8rem))] lg:grid-cols-[1fr_1.75fr] lg:gap-14 lg:py-0 lg:pr-0 lg:pl-14"
        >
          <div className="flex flex-col items-start">
            <p className="font-medium text-primary">{project.context.period}</p>
            <h3 className="mt-3 font-display text-5xl leading-[0.92] font-extrabold tracking-tighter text-balance sm:text-6xl xl:text-7xl">{project.title}</h3>
            <p className="mt-5 text-lg leading-relaxed text-foreground/80">{project.tagline}</p>
            <p className="mt-4 text-muted-foreground">{project.stack.slice(0, 5).join(', ')}</p>
            <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-[gap] duration-300 group-hover:gap-4">
              Découvrir <ArrowUpRight className="size-5" />
            </span>
          </div>
          <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.02] lg:-mr-[14%] lg:group-hover:-translate-x-6">
            <ProjectCover project={project} />
          </div>
        </Link>
      </motion.div>
    </li>
  )
}

export function Projects() {
  return (
    <section id="projects" className="w-full py-24 sm:py-32">
      <div className="mx-auto w-full max-w-[96rem] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projets"
          title="Des projets concrets, de l'idée à la mise en production."
          description="Réalisés en alternance, en équipe à l'Université de Haute-Alsace, ou pour le plaisir du défi."
          className="mx-auto max-w-7xl sm:px-2 [&>*]:max-w-3xl"
        />
        <ul className="space-y-8 lg:space-y-16">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
        <div className="mx-auto max-w-7xl">
          <OtherProjects />
        </div>
      </div>
    </section>
  )
}
