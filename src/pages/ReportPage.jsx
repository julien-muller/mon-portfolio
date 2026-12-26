import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import { getPublishedReport } from '@/data/reports'
import { ReportHeader } from '@/features/report/ReportHeader'
import { ReportViewer } from '@/features/report/ReportViewer'
import { ReportProjects } from '@/features/report/ReportProjects'

const REPORTS_SECTION = { pathname: '/', hash: '#reports' }

export default function ReportPage() {
  const { id } = useParams()
  const report = getPublishedReport(id)
  if (!report) return <Navigate to={REPORTS_SECTION} replace />

  return (
    <article className="pt-32 pb-24 sm:pt-40">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Link
          to={REPORTS_SECTION}
          data-cursor="Retour"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Tous les rapports
        </Link>
        <ReportHeader report={report} />
        <ReportViewer report={report} />
        <ReportProjects ids={report.projects} />
      </div>
    </article>
  )
}
