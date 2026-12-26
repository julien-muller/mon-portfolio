import { BlurFade } from '@/components/ui/blur-fade'
import { Contribution } from '@/features/project/Contribution'
import { NextProject } from '@/features/project/NextProject'
import { ProjectFacts } from '@/features/project/ProjectFacts'
import { ProjectHeading } from '@/features/project/ProjectHeading'
import { ProjectReport } from '@/features/project/ProjectReport'
import { BenchmarkRun } from './BenchmarkRun'
import { MetricsArchitecture } from './MetricsArchitecture'
import { MetricsHero } from './MetricsHero'
import { ModuleExplorer } from './ModuleExplorer'
import { Questions } from './Questions'

/** Mise en page de Goelan Metrics : une grille technique, des modules à explorer, des exécutions qui avancent. */
export function MetricsPage({ project, next }) {
  return (
    <>
      <article>
        <MetricsHero project={project} />
        <ProjectFacts project={project} />
        <Questions questions={project.questions} />
        <ModuleExplorer modules={project.modules} url={project.url} />
        <BenchmarkRun run={project.run} />
        <section className="py-24 sm:py-36">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <ProjectHeading title={project.architecture.title} className="mb-0 sm:mb-0">
              {project.architecture.text}
            </ProjectHeading>
            <BlurFade inView offset={24}>
              <MetricsArchitecture />
            </BlurFade>
          </div>
        </section>
        <Contribution contribution={project.contribution} url={project.url} />
        <ProjectReport project={project} />
      </article>
      <NextProject project={next} />
    </>
  )
}
