import { useRef } from 'react'
import { BriefcaseBusiness, MonitorPlay, RadioTower, Server } from 'lucide-react'

import { AnimatedBeam } from '@/components/ui/animated-beam'
import { BlurFade } from '@/components/ui/blur-fade'
import { ProjectHeading } from '@/features/project/ProjectHeading'

const ICONS = [BriefcaseBusiness, RadioTower, Server, MonitorPlay]
const BEAM = { gradientStartColor: 'var(--primary)', gradientStopColor: 'var(--primary)', pathColor: 'var(--foreground)', pathWidth: 3, duration: 3 }

/** De la valise à l'écran du Game Master, dans les deux sens. */
export function SuitcaseLink({ link }) {
  const container = useRef(null)
  const n0 = useRef(null)
  const n1 = useRef(null)
  const n2 = useRef(null)
  const n3 = useRef(null)
  const refs = [n0, n1, n2, n3]

  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title={link.title}>{link.text}</ProjectHeading>
        <BlurFade inView>
          <div ref={container} className="relative flex items-start justify-between py-6">
            {link.nodes.map((name, i) => {
              const Icon = ICONS[i]
              return (
                <div key={name} className="z-10 flex flex-col items-center gap-4 font-medium sm:text-xl">
                  <span ref={refs[i]} className="flex size-14 items-center justify-center rounded-2xl border-2 border-primary bg-background text-primary sm:size-28 sm:rounded-3xl">
                    <Icon className="size-6 sm:size-12" aria-hidden />
                  </span>
                  {name}
                </div>
              )
            })}
            {refs.slice(0, -1).map((ref, i) => (
              <AnimatedBeam key={link.nodes[i]} containerRef={container} fromRef={ref} toRef={refs[i + 1]} delay={i * 0.7} {...BEAM} />
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
