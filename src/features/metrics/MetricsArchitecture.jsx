import { ArrowDown, ArrowUp, Database, MonitorSmartphone, Server, Workflow } from 'lucide-react'

import { cn } from '@/lib/utils'

function Node({ icon: Icon, title, sub, tone = 'default', className }) {
  const tones = {
    default: 'border-border bg-card',
    accent: 'border-primary/40 bg-primary/10',
    blue: 'border-foreground/25 bg-muted',
  }
  return (
    <div className={cn('rounded-xl border px-5 py-4', tones[tone], className)}>
      <p className="flex items-center gap-2 text-base font-semibold">
        <Icon className="size-4 shrink-0 text-muted-foreground" /> {title}
      </p>
      <p className="mt-1 text-sm leading-snug text-muted-foreground">{sub}</p>
    </div>
  )
}

function Flow({ down, up }) {
  return (
    <div className="flex items-center justify-center gap-6 py-2 text-sm text-muted-foreground">
      {down && (
        <span className="flex items-center gap-1.5">
          <ArrowDown className="size-3.5" /> {down}
        </span>
      )}
      {up && (
        <span className="flex items-center gap-1.5 text-primary">
          <ArrowUp className="size-3.5" /> {up}
        </span>
      )}
    </div>
  )
}

/** Schéma d'architecture de Goelan Metrics (rendu en HTML, clair/sombre). */
export function MetricsArchitecture() {
  return (
    <figure>
      <div className="rounded-2xl border border-border bg-muted/40 p-4 sm:p-10">
        <Node icon={MonitorSmartphone} title="Interface d’administration" sub="React · TypeScript · React Flow · Recharts" />
        <Flow down="HTTP · JWT" up="SSE temps réel" />
        <Node icon={Server} tone="accent" title="API Goelan Metrics" sub="FastAPI · SQLAlchemy · APScheduler (cron) · bus d’événements" />
        <div className="grid grid-cols-3 gap-2 pt-2 text-center text-sm text-muted-foreground">
          <span>lecture</span>
          <span>persistance</span>
          <span className="text-primary">événements</span>
        </div>
        <div className="grid gap-3 pt-2 sm:grid-cols-3">
          <Node icon={Database} tone="blue" title="Base GOELAN" sub="Lecture seule : conversations, requêtes, outils, satisfaction" />
          <Node icon={Database} title="Base Metrics" sub="Scripts, exécutions, logs, workflows, benchmarks" />
          <Node icon={Workflow} tone="blue" title="Services GOELAN" sub="chat-api · dashboard-api exécutent les scripts et poussent leur état" />
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">
        GOELAN reste la seule source de vérité ; Metrics ne garde que ce qui lui est propre.
      </figcaption>
    </figure>
  )
}
