import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/** Bas de page : le projet suivant, dans sa propre couleur. */
export function NextProject({ project }) {
  return (
    <Link
      to={`/projets/${project.id}`}
      viewTransition
      data-project={project.id}
      className="group relative isolate block overflow-hidden bg-(--project-tint) py-24 sm:py-32"
    >
      <div aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-primary transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
      <div className="mx-auto w-full max-w-7xl px-6 transition-colors duration-500 group-hover:text-primary-foreground group-focus-visible:text-primary-foreground">
        <p className="mb-3 text-lg">Projet suivant</p>
        <p className="flex items-center justify-between gap-4 font-display text-5xl leading-none font-bold tracking-tight sm:text-8xl">
          {project.title}
          <ArrowRight className="size-10 shrink-0 transition-transform duration-500 group-hover:translate-x-3 sm:size-20" />
        </p>
        <p className="mt-4 text-lg opacity-75">{project.tagline}</p>
      </div>
    </Link>
  )
}
