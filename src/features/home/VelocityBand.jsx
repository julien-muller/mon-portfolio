import { ScrollVelocityContainer, ScrollVelocityRow } from '@/components/ui/scroll-based-velocity'

const WORDS = ['Full-Stack', 'React', 'FastAPI', 'IA & RAG', 'Temps réel', 'PostgreSQL']

function Row({ filled, ...props }) {
  return (
    <ScrollVelocityRow {...props} className="font-display text-6xl font-bold tracking-tight uppercase sm:text-8xl">
      {WORDS.map((w) => (
        <span
          key={w}
          className={
            filled
              ? 'mx-6 text-foreground'
              : 'mx-6 text-background [paint-order:stroke_fill] [-webkit-text-stroke:3px_var(--foreground)]'
          }
        >
          {w}
          <span className="mx-6 text-primary">✦</span>
        </span>
      ))}
    </ScrollVelocityRow>
  )
}

/** Bandeau typographique dont la vitesse réagit à la vitesse du scroll. */
export function VelocityBand() {
  return (
    <div aria-hidden className="overflow-hidden border-y border-border py-6">
      <ScrollVelocityContainer className="space-y-2">
        <Row baseVelocity={-2} />
        <Row baseVelocity={2} filled />
      </ScrollVelocityContainer>
    </div>
  )
}
