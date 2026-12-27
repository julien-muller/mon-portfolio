import { Navigate, useParams } from 'react-router-dom'

import { getProject } from '@/data/projects'
import { StandardPage } from '@/features/project/StandardPage'
import { KidslabPage } from '@/features/kidslab/KidslabPage'
import { NuitInfoPage } from '@/features/nuit-info/NuitInfoPage'
import { GamePage } from '@/features/game/GamePage'

/** Mise en page de chaque projet : la commune (StandardPage) ou une version adaptée. */
const LAYOUTS = {
  goelan: StandardPage,
  'goelan-metrics': StandardPage,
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
