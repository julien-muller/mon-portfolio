import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function NextProject({ project }) {
  return (
    <Link
      to={`/projets/${project.id}`}
      data-cursor={`Voir ${project.title}`}
      className="group relative isolate block overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(60% 100% at 50% 100%, ${project.accent}30, transparent 70%)` }}
      />
      <div className="mx-auto w-full max-w-6xl px-6">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-primary">Projet suivant</p>
        <p className="flex items-center justify-between gap-4 font-display text-6xl font-bold tracking-tight sm:text-8xl">
          {project.title}
          <ArrowRight className="size-10 shrink-0 transition-transform duration-300 group-hover:translate-x-3 sm:size-16" />
        </p>
        <p className="mt-3 text-lg text-muted-foreground">{project.tagline}</p>
      </div>
    </Link>
  )
}
