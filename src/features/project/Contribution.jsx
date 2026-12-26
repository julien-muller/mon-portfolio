import { BlurFade } from '@/components/ui/blur-fade'
import { ProjectHeading } from './ProjectHeading'
import { ProjectShot } from './ProjectShot'

/** « Ma part » : ce que j'ai fait moi-même, avec une capture pleine largeur. */
export function Contribution({ contribution, url }) {
  const { title, text, shot } = contribution
  return (
    <section className="bg-(--project-tint) py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-12 grid gap-x-16 gap-y-6 lg:grid-cols-2 lg:items-start">
          <ProjectHeading title={title} className="mb-0 sm:mb-0" />
          <BlurFade inView delay={0.1} className="space-y-4 text-lg leading-relaxed text-foreground/80">
            {text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </BlurFade>
        </div>
        <ProjectShot {...shot} url={url} />
      </div>
    </section>
  )
}
