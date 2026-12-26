import { Navigate, useParams } from 'react-router-dom'

import { getProject } from '@/data/projects'
import { GoelanPage } from '@/features/goelan/GoelanPage'
import { MetricsPage } from '@/features/metrics/MetricsPage'
import { KidslabPage } from '@/features/kidslab/KidslabPage'
import { NuitInfoPage } from '@/features/nuit-info/NuitInfoPage'
import { GamePage } from '@/features/game/GamePage'

/** Une mise en page par projet. */
const LAYOUTS = {
  goelan: GoelanPage,
  'goelan-metrics': MetricsPage,
  'nuit-info': NuitInfoPage,
  'zoby-zombs': GamePage,
  kidslab: KidslabPage,
}

export default function ProjectPage() {
  const { id } = useParams()
  const project = getProject(id)
  const Layout = LAYOUTS[id]
  if (!project || !Layout) return <Navigate to="/" replace />

  return <Layout project={project} next={getProject(project.next)} />
}
