import { Link } from 'react-router-dom'
import { ArrowUpRight, FileText } from 'lucide-react'

import { BlurFade } from '@/components/ui/blur-fade'
import { getPublishedReport } from '@/data/reports'
import { ReportCover } from '@/features/report/ReportCover'

/** Encart « Pour aller plus loin » : renvoie vers le rapport d'alternance qui documente le projet. */
export function ProjectReport({ project }) {
  const report = getPublishedReport(project.report)
  if (!report) return null

  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <BlurFade inView offset={20}>
          <Link
            to={`/rapports/${report.id}`}
            data-cursor="Lire le rapport"
            className="group grid items-center gap-8 overflow-hidden rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:grid-cols-[auto_1fr] sm:p-8"
          >
            <ReportCover report={report} />
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-primary">
                <FileText className="size-4" /> Pour aller plus loin · Rapport d’alternance {report.year}
              </p>
              <p className="font-display text-2xl leading-tight font-bold tracking-tight text-balance sm:text-3xl">{report.title}</p>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Le contexte, les choix d’architecture et les résultats sont détaillés dans mon rapport ({report.pages} pages).
              </p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-all group-hover:gap-3 group-hover:bg-primary group-hover:text-primary-foreground">
                Lire le rapport <ArrowUpRight className="size-4" />
              </span>
            </div>
          </Link>
        </BlurFade>
      </div>
    </section>
  )
}
