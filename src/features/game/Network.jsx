import { useRef } from 'react'
import { Gamepad2, Server } from 'lucide-react'

import { AnimatedBeam } from '@/components/ui/animated-beam'
import { BlurFade } from '@/components/ui/blur-fade'
import { GameHeading } from './GameHeading'

const PLAYERS = ['Joueur 1', 'Joueur 2', 'Joueur 3', 'Joueur 4']

/** Quatre joueurs reliés au serveur : actions à l'aller, état du monde au retour. */
function ServerDiagram({ accent }) {
  const container = useRef(null)
  const server = useRef(null)
  const p1 = useRef(null)
  const p2 = useRef(null)
  const p3 = useRef(null)
  const p4 = useRef(null)
  const refs = [p1, p2, p3, p4]

  return (
    <div ref={container} className="relative flex items-center justify-between py-4">
      <ul className="z-10 space-y-6">
        {PLAYERS.map((name, i) => (
          <li key={name} className="flex items-center gap-3 text-sm font-medium">
            <span className="hidden sm:inline">{name}</span>
            <span ref={refs[i]} className="flex size-12 items-center justify-center rounded-xl border border-border bg-background">
              <Gamepad2 className="size-5" aria-hidden />
            </span>
          </li>
        ))}
      </ul>
      <div className="z-10 flex flex-col items-center gap-3 text-sm font-medium">
        <span ref={server} className="flex size-24 items-center justify-center rounded-2xl bg-foreground text-background">
          <Server className="size-9" aria-hidden />
        </span>
        Serveur
      </div>
      {refs.map((ref, i) => (
        <AnimatedBeam key={PLAYERS[i]} containerRef={container} fromRef={ref} toRef={server} curvature={(1.5 - i) * 28} duration={3.5} delay={i * 0.5} reverse={i % 2 === 1} gradientStartColor={accent} gradientStopColor={accent} pathColor="var(--foreground)" />
      ))}
    </div>
  )
}

export function Network({ network, accent }) {
  return (
    <section className="border-t border-border py-24 sm:py-36">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <GameHeading title={network.title}>{network.text}</GameHeading>
          <BlurFade inView>
            <ServerDiagram accent={accent} />
          </BlurFade>
        </div>
        <dl className="mt-8 grid gap-x-10 gap-y-10 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {network.facts.map(({ value, label }, i) => (
            <BlurFade key={value} inView delay={i * 0.06}>
              <dt className="font-display text-xl font-semibold">{value}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">{label}</dd>
            </BlurFade>
          ))}
        </dl>
      </div>
    </section>
  )
}
