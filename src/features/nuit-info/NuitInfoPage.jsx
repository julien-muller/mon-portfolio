import { NextProject } from '@/features/project/NextProject'
import { ProjectFacts } from '@/features/project/ProjectFacts'
import { ProjectHeading } from '@/features/project/ProjectHeading'
import { ShotCarousel } from '@/features/project/ShotCarousel'
import { Bip } from './Bip'
import { Casino } from './Casino'
import { Challenges } from './Challenges'
import { Event } from './Event'
import { NightHero } from './NightHero'
import { Timeline } from './Timeline'

/** Mise en page de la Nuit de l'Info : on traverse la nuit, du musée au dernier commit. */
export function NuitInfoPage({ project, next }) {
  return (
    <>
      <article>
        <NightHero project={project} />
        <Event event={project.event} />
        <section className="overflow-hidden pb-24 sm:pb-36">
          <div className="mx-auto w-full max-w-7xl px-6">
            <ProjectHeading title={project.rooms.title}>{project.rooms.text}</ProjectHeading>
            <ShotCarousel shots={project.rooms.items} aspect="aspect-[16/10]" />
          </div>
        </section>
        <Casino casino={project.casino} />
        <Bip bip={project.bip} />
        <Challenges challenges={project.challenges} />
        <Timeline timeline={project.timeline} />
        <ProjectFacts project={project} />
      </article>
      <NextProject project={next} />
    </>
  )
}
