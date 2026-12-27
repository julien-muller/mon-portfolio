import { Internship } from './Internship'
import { NextProject } from './NextProject'
import { ProjectGallery } from './ProjectGallery'
import { ProjectHero } from './ProjectHero'
import { ProjectIntro } from './ProjectIntro'
import { ProjectMeta } from './ProjectMeta'
import { ProjectReport } from './ProjectReport'
import { ProjectResults } from './ProjectResults'
import { ProjectStory } from './ProjectStory'

/** Mise en page commune : alternance, présentation, problématique, récit, galerie, bilan. */
export function StandardPage({ project, next }) {
  const { presentation, problem } = project
  return (
    <article>
      <ProjectHero project={project} />
      <ProjectMeta context={project.context} />
      <Internship project={project} />
      <ProjectIntro
        project={project}
        eyebrow="Présentation"
        title="Le projet en bref."
        text={presentation.description}
        list={presentation.highlights}
        image={presentation.image}
        imageAlt={`Illustration ${project.title}`}
        muted
      />
      <ProjectIntro
        project={project}
        eyebrow="Problématique"
        title={problem.title}
        text={problem.description}
        list={problem.needs}
        image={problem.image}
        reverse
      />
      <ProjectStory project={project} />
      <ProjectGallery items={project.gallery} />
      <ProjectResults project={project} />
      <ProjectReport project={project} />
      <NextProject project={next} />
    </article>
  )
}
