import { NextProject } from '@/features/project/NextProject'
import { ProjectGallery } from '@/features/project/ProjectGallery'
import { ProjectHero } from '@/features/project/ProjectHero'
import { ProjectIntro } from '@/features/project/ProjectIntro'
import { ProjectMeta } from '@/features/project/ProjectMeta'
import { ProjectStory } from '@/features/project/ProjectStory'
import { CasinoGames } from './CasinoGames'
import { Challenges } from './Challenges'
import { Team } from './Team'

/** La mise en page commune, avec le casino filmé et la liste des défis en plus. */
export function NuitInfoPage({ project, next }) {
  const { presentation } = project
  return (
    <article>
      <ProjectHero project={project} />
      <ProjectMeta context={project.context} />
      <ProjectIntro
        project={project}
        eyebrow="L’événement"
        title={presentation.title}
        text={presentation.description}
        list={presentation.highlights}
        image={presentation.image}
        imageAlt="Le Musée des Étoiles vu du haut des escaliers"
      />
      <Team team={project.team} />
      <CasinoGames casino={project.casino} />
      <ProjectStory project={project} />
      <Challenges challenges={project.challenges} />
      <ProjectGallery items={project.gallery} />
      <NextProject project={next} />
    </article>
  )
}
