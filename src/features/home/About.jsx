import { lazy, Suspense, useMemo } from 'react'
import { Globe as GlobeIcon, Languages, MapPin, SquareTerminal } from 'lucide-react'

import { SectionHeading } from '@/components/common/SectionHeading'
import { BlurFade } from '@/components/ui/blur-fade'
import { Badge } from '@/components/ui/badge'
import { MagicCard } from '@/components/ui/magic-card'
import { Marquee } from '@/components/ui/marquee'
import { NumberTicker } from '@/components/ui/number-ticker'
import { TextReveal } from '@/components/ui/text-reveal'
import { AnimatedSpan, Terminal, TypingAnimation } from '@/components/ui/terminal'
import { useTheme } from '@/hooks/use-theme'
import { SITE } from '@/data/site'
import { INTERESTS, LANGUAGES, SOFT_SKILLS, STATS, TECHNOLOGIES } from '@/data/profile'

const Globe = lazy(() => import('@/components/ui/globe').then((m) => ({ default: m.Globe })))

function BentoCard({ className, delay = 0, children }) {
  return (
    <BlurFade inView delay={delay} className={className}>
      <MagicCard
        className="h-full rounded-2xl"
        gradientSize={260}
        gradientFrom="#ff5a1f"
        gradientTo="#ffb27a"
        gradientColor="rgba(255,90,31,0.10)"
      >
        <div className="flex h-full flex-col justify-between gap-6 p-6">{children}</div>
      </MagicCard>
    </BlurFade>
  )
}

function CardLabel({ icon: Icon, children }) {
  return (
    <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
      <Icon className="size-4 text-primary" />
      {children}
    </span>
  )
}

function useGlobeConfig() {
  const { theme } = useTheme()
  return useMemo(() => {
    const dark = theme === 'dark'
    return {
      width: 800,
      height: 800,
      onRender: () => {},
      devicePixelRatio: 2,
      phi: 4.2,
      theta: 0.25,
      dark: dark ? 1 : 0,
      diffuse: 0.6,
      mapSamples: 12000,
      mapBrightness: dark ? 4 : 1.2,
      baseColor: dark ? [0.2, 0.2, 0.2] : [1, 1, 1],
      markerColor: [1, 0.35, 0.12],
      glowColor: dark ? [0.15, 0.15, 0.15] : [1, 1, 1],
      markers: [{ location: [47.75, 7.34], size: 0.12 }], // Mulhouse
    }
  }, [theme])
}

export function About() {
  const globeConfig = useGlobeConfig()

  return (
    <section id="about" className="relative w-full pb-24 sm:pb-32">
      <div className="mx-auto w-full overflow-hidden py-10 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <Marquee pauseOnHover className="[--duration:45s] [--gap:0.75rem]">
          {TECHNOLOGIES.map((tech) => (
            <Badge key={tech} variant="outline" className="h-8 rounded-full px-4 text-sm">
              {tech}
            </Badge>
          ))}
        </Marquee>
      </div>

      {/* Manifeste : les mots s'allument au scroll */}
      <TextReveal className="h-[170vh]">
        Je construis des applications web de bout en bout, de l'API à l'interface, avec le goût du détail et de la performance.
      </TextReveal>

      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading eyebrow="À propos" title="Un peu plus sur moi." />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          <BentoCard className="md:col-span-4" delay={0.05}>
            <CardLabel icon={SquareTerminal}>Qui suis-je</CardLabel>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              {SITE.photo && (
                <img src={SITE.photo} alt={`Portrait de ${SITE.name}`} loading="lazy" decoding="async" className="aspect-[4/5] w-40 shrink-0 rounded-2xl object-cover" />
              )}
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>
                  Étudiant en Licence Pro Métiers de l'Informatique à l'UHA 4.0, je suis développeur full-stack en
                  alternance au NCU ÉLAN, à l'Université de Haute-Alsace.
                </p>
                <p>
                  J'y travaille sur Goelan, un chatbot qui aide les lycéens à s'orienter, et sur la plateforme qui le
                  supervise. J'aime suivre un projet de la base de données jusqu'à l'interface.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {SOFT_SKILLS.map((s) => (
                <Badge key={s} variant="secondary" className="h-6 px-3">{s}</Badge>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="md:col-span-2" delay={0.1}>
            <CardLabel icon={MapPin}>Basé à</CardLabel>
            <div className="relative -mx-6 -mb-6 h-44 overflow-hidden">
              <Suspense fallback={null}>
                <Globe config={globeConfig} className="top-2 max-w-none" />
              </Suspense>
              <div className="pointer-events-none absolute inset-x-0 top-0 px-6">
                <p className="font-display text-3xl font-bold tracking-tight">Mulhouse</p>
                <p className="text-sm text-muted-foreground">Alsace, France</p>
              </div>
            </div>
          </BentoCard>

          {STATS.map((stat, i) => (
            <BentoCard key={stat.label} className="md:col-span-2" delay={0.15 + i * 0.05}>
              <p className="font-display text-5xl font-bold tracking-tight text-primary">
                <NumberTicker value={stat.value} />
                {stat.suffix}
              </p>
              <p className="text-muted-foreground">{stat.label}</p>
            </BentoCard>
          ))}

          <BlurFade inView delay={0.3} className="md:col-span-3">
            <Terminal className="h-full max-w-none rounded-2xl">
              <TypingAnimation>&gt; whoami</TypingAnimation>
              <AnimatedSpan className="text-primary">julien.muller — développeur full-stack</AnimatedSpan>
              <TypingAnimation>&gt; cat stack.txt</TypingAnimation>
              <AnimatedSpan>React · TypeScript · Python · FastAPI</AnimatedSpan>
              <AnimatedSpan>PostgreSQL · MySQL · Docker · MQTT</AnimatedSpan>
              <TypingAnimation>&gt; echo $STATUS</TypingAnimation>
              <AnimatedSpan className="text-emerald-500">alternant · ouvert aux échanges ✓</AnimatedSpan>
            </Terminal>
          </BlurFade>

          <div className="grid gap-4 md:col-span-3">
            <BentoCard delay={0.35}>
              <CardLabel icon={Languages}>Langues</CardLabel>
              <ul className="space-y-2">
                {LANGUAGES.map((l) => (
                  <li key={l.language} className="flex items-center justify-between border-b border-border/60 pb-2 last:border-0 last:pb-0">
                    <span className="font-medium">{l.language}</span>
                    <span className="text-muted-foreground">{l.level}</span>
                  </li>
                ))}
              </ul>
            </BentoCard>
            <BentoCard delay={0.4}>
              <CardLabel icon={GlobeIcon}>Hors du code</CardLabel>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((i) => (
                  <Badge key={i} variant="outline" className="h-7 px-3 text-sm">{i}</Badge>
                ))}
              </div>
            </BentoCard>
          </div>
        </div>
      </div>
    </section>
  )
}
