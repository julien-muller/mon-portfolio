import { ProjectHeading } from '@/features/project/ProjectHeading'
import { ShotCarousel } from '@/features/project/ShotCarousel'

export function City({ places }) {
  return (
    <section className="overflow-hidden py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title="Une ville sous la lune de sang">
          Casino, hôtel, station-service, ruelles : le centre-ville a été assemblé quartier par quartier, puis plongé dans un brouillard volumétrique.
        </ProjectHeading>
        <ShotCarousel shots={places} />
      </div>
    </section>
  )
}
