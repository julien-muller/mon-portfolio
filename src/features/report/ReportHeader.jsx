import { Building2, Download, ExternalLink, GraduationCap } from 'lucide-react'

import { BlurFade } from '@/components/ui/blur-fade'
import { Badge } from '@/components/ui/badge'

function ReportActions({ report }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 text-sm">
      <p className="flex items-start gap-2">
        <Building2 className="mt-0.5 size-4 shrink-0 text-primary" /> {report.organisation}
      </p>
      <p className="mt-3 flex items-start gap-2">
        <GraduationCap className="mt-0.5 size-4 shrink-0 text-primary" /> {report.school}
      </p>
      <div className="mt-5 flex flex-col gap-2">
        <a
          href={report.pdf}
          download
          className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2.5 font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <Download className="size-4" /> Télécharger le PDF
        </a>
        <a
          href={report.pdf}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 font-medium transition-colors hover:border-primary/50 hover:text-primary"
        >
          <ExternalLink className="size-4" /> Ouvrir dans un onglet
        </a>
      </div>
    </div>
  )
}

function ReportChapters({ chapters }) {
  if (!chapters.length) return null
  return (
    <div>
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">Au sommaire</p>
      <ol className="space-y-2 text-sm">
        {chapters.map((chapter, i) => (
          <li key={chapter} className="flex gap-3">
            <span className="font-display text-primary">{i + 1}.</span>
            <span className="text-muted-foreground">{chapter}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** En-tête de la page rapport : titre, résumé, mots-clés, actions et sommaire. */
export function ReportHeader({ report }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_20rem]">
      <div>
        <BlurFade>
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <Badge className="h-7 px-3 text-xs uppercase tracking-[0.14em]">Rapport {report.year}</Badge>
            <Badge variant="outline" className="h-7 px-3 text-xs">{report.level}</Badge>
          </div>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">{report.title}</h1>
        </BlurFade>
        <BlurFade delay={0.2}>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{report.summary}</p>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {report.keywords.map((k) => (
              <Badge key={k} variant="secondary">{k}</Badge>
            ))}
          </div>
        </BlurFade>
      </div>

      <BlurFade delay={0.25} className="space-y-6">
        <ReportActions report={report} />
        <ReportChapters chapters={report.chapters} />
      </BlurFade>
    </div>
  )
}
