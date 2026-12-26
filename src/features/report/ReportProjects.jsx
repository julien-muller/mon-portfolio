import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

import { getProject } from '@/data/projects'

/** Liens vers les pages des projets présentés dans le rapport. */
export function ReportProjects({ ids }) {
  const projects = ids.map(getProject).filter(Boolean)
  if (!projects.length) return null

  return (
    <div className="mt-20">
      <p className="mb-6 text-xs font-medium uppercase tracking-[0.18em] text-primary">Projets présentés dans ce rapport</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <Link
            key={p.id}
            to={`/projets/${p.id}`}
            data-cursor={`Voir ${p.title}`}
            className="group flex items-center gap-5 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
          >
            <img src={p.cover} alt="" loading="lazy" decoding="async" className="aspect-[16/10] w-32 shrink-0 rounded-lg border border-border object-cover object-top" />
            <div className="min-w-0">
              <p className="font-display text-xl font-bold tracking-tight">{p.title}</p>
              <p className="line-clamp-2 text-sm text-muted-foreground">{p.tagline}</p>
            </div>
            <ArrowUpRight className="ml-auto size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        ))}
      </div>
    </div>
  )
}
