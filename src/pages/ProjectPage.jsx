import { Navigate, useParams } from 'react-router-dom'

import { getProject } from '@/data/projects'
import { ProjectHero } from '@/features/project/ProjectHero'
import { ProjectMeta } from '@/features/project/ProjectMeta'
import { ProjectIntro } from '@/features/project/ProjectIntro'
import { ProjectGallery } from '@/features/project/ProjectGallery'
import { ProjectResults } from '@/features/project/ProjectResults'
import { NextProject } from '@/features/project/NextProject'
import { GamePage } from '@/features/game/GamePage'
import { ProjectStory } from '@/features/project/ProjectStory'
import { ProjectReport } from '@/features/project/ProjectReport'

export default function ProjectPage() {
  const { id } = useParams()
  const project = getProject(id)
  if (!project) return <Navigate to="/" replace />

  if (project.layout === 'game') return <GamePage game={project} next={getProject(project.next)} />

  const { presentation, problem } = project
  return (
    <article>
      <ProjectHero project={project} />
      <ProjectMeta context={project.context} />
      <ProjectIntro
        project={project}
        eyebrow="Présentation"
        title="Le projet en bref."
        text={presentation.description}
        list={presentation.highlights}
        image={presentation.image}
        imageAlt={`Illustration ${project.title}`}
      />
      <ProjectIntro
        project={project}
        eyebrow="Contexte"
        title={problem.title}
        text={problem.description}
        list={problem.needs}
        image={problem.image}
        reverse
        muted
      />
      <ProjectStory project={project} />
      <ProjectGallery items={project.gallery} />
      <ProjectResults project={project} />
      <ProjectReport project={project} />
      <NextProject project={getProject(project.next)} />
    </article>
  )
}
