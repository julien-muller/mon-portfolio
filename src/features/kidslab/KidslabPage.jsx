import { NextProject } from '@/features/project/NextProject'
import { ProjectMeta } from '@/features/project/ProjectMeta'
import { ProjectHeading } from '@/features/project/ProjectHeading'
import { ProjectShot } from '@/features/project/ProjectShot'
import { KidslabHero } from './KidslabHero'
import { Outcome } from './Outcome'
import { SuitcaseLink } from './SuitcaseLink'

function Play({ play, url }) {
  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title={play.title} />
        <div className="space-y-20 sm:space-y-28">
          {play.steps.map(({ src, title, text }) => (
            <div key={src}>
              <div className="mb-8 grid gap-x-16 gap-y-2 sm:grid-cols-[1fr_1.4fr] sm:items-baseline">
                <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h3>
                <p className="text-lg leading-relaxed text-muted-foreground">{text}</p>
              </div>
              <ProjectShot src={src} alt={title} url={url} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ControlRoom({ control, url }) {
  const [main, ...others] = control.shots
  return (
    <section className="bg-muted/30 py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title={control.title}>{control.text}</ProjectHeading>
        <ProjectShot {...main} url={url} />
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {others.map((shot) => (
            <ProjectShot key={shot.src} {...shot} url={url} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** Mise en page de Kidslab : on entre par la bombe, on joue, puis on passe derrière le décor. */
export function KidslabPage({ project, next }) {
  return (
    <>
      <article>
        <KidslabHero project={project} />
        <ProjectMeta context={project.context} />
        <Play play={project.play} url={project.url} />
        <Outcome outcome={project.outcome} />
        <SuitcaseLink link={project.link} />
        <ControlRoom control={project.control} url={project.url} />
      </article>
      <NextProject project={next} />
    </>
  )
}
