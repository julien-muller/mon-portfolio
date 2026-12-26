import { BlurFade } from '@/components/ui/blur-fade'
import { Contribution } from '@/features/project/Contribution'
import { NextProject } from '@/features/project/NextProject'
import { ProjectFacts } from '@/features/project/ProjectFacts'
import { ProjectHeading } from '@/features/project/ProjectHeading'
import { ProjectReport } from '@/features/project/ProjectReport'
import { ProjectShot } from '@/features/project/ProjectShot'
import { ShotCarousel } from '@/features/project/ShotCarousel'
import { GoelanHero } from './GoelanHero'
import { QuestionJourney } from './QuestionJourney'
import { Structure } from './Structure'

function Pipeline({ pipeline }) {
  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <ProjectHeading title={pipeline.title} className="mb-8 sm:mb-10" />
          <BlurFade inView className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {pipeline.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </BlurFade>
        </div>
        <ProjectShot figure {...pipeline.figure} imgClassName="mx-auto w-auto max-h-[44rem]" />
      </div>
    </section>
  )
}

/** Mise en page de Goelan : claire et aérée, centrée sur la conversation. */
export function GoelanPage({ project, next }) {
  return (
    <>
      <article>
        <GoelanHero project={project} />
        <ProjectFacts project={project} />
        <QuestionJourney journey={project.journey} />
        <Structure structure={project.structure} />
        <Contribution contribution={project.contribution} url={project.url} />
        <Pipeline pipeline={project.pipeline} />
        <section className="overflow-hidden pb-24 sm:pb-36">
          <div className="mx-auto w-full max-w-7xl px-6">
            <ProjectHeading title={project.gallery.title} />
            <ShotCarousel shots={project.gallery.shots} aspect="aspect-[16/10]" />
          </div>
        </section>
        <ProjectReport project={project} />
      </article>
      <NextProject project={next} />
    </>
  )
}
