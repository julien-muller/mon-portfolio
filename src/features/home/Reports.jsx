import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, Download, FileText } from 'lucide-react'

import { SectionHeading } from '@/components/common/SectionHeading'
import { BlurFade } from '@/components/ui/blur-fade'
import { Badge } from '@/components/ui/badge'
import { MagicCard } from '@/components/ui/magic-card'
import { LATEST_REPORT, REPORTS, isPublished } from '@/data/reports'
import { ReportCover } from '@/features/report/ReportCover'

function PublishedReport({ report }) {
  return (
    <MagicCard className="h-full rounded-3xl" gradientSize={360} gradientFrom="#2563eb" gradientTo="#ff5a1f" gradientColor="rgba(255,90,31,0.07)">
      <article className="grid h-full gap-6 p-6 sm:grid-cols-[auto_1fr] sm:p-8">
        <Link viewTransition to={`/rapports/${report.id}`} className="group mx-auto block w-40 sm:w-44">
          <ReportCover report={report} className="w-full sm:w-full" />
        </Link>
        <div className="flex flex-col">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge className="h-6 px-2.5">{report.year}</Badge>
            <span className="text-xs text-muted-foreground">{report.level}</span>
          </div>
          <h3 className="font-display text-xl leading-snug font-bold tracking-tight text-balance sm:text-2xl">{report.title}</h3>
          <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted-foreground">{report.summary}</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <Link
              viewTransition to={`/rapports/${report.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <FileText className="size-4" /> Lire le rapport
            </Link>
            <a
              href={report.pdf}
              download
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="size-4" /> PDF · {report.pages} p.
            </a>
          </div>
        </div>
      </article>
    </MagicCard>
  )
}

function UpcomingReport({ report }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-dashed border-border bg-background/50 p-6 sm:p-8">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="h-6 gap-1.5 px-2.5">
          <Clock className="size-3" /> {report.year}
        </Badge>
        <span className="text-xs text-muted-foreground">{report.level}</span>
      </div>
      <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{report.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{report.summary}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {report.keywords.map((k) => (
          <Badge key={k} variant="secondary">{k}</Badge>
        ))}
      </div>
      <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60" />
          <span className="relative inline-flex size-2 rounded-full bg-primary" />
        </span>
        En cours de rédaction
      </p>
    </article>
  )
}

export function Reports() {
  return (
    <section id="reports" className="w-full py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading
          eyebrow="Rapports d’alternance"
          title="Mes années d’alternance, documentées."
          description="Chaque année d’alternance fait l’objet d’un rapport qui détaille le contexte, les choix techniques et les résultats obtenus."
        />
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          {REPORTS.map((report, i) => (
            <BlurFade key={report.id} inView delay={i * 0.08} className="h-full">
              {isPublished(report) ? <PublishedReport report={report} /> : <UpcomingReport report={report} />}
            </BlurFade>
          ))}
        </div>
        {LATEST_REPORT && (
          <BlurFade inView delay={0.2}>
            <Link
              viewTransition to={`/rapports/${LATEST_REPORT.id}`}
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Voir le dernier rapport en plein écran <ArrowUpRight className="size-4" />
            </Link>
          </BlurFade>
        )}
      </div>
    </section>
  )
}
