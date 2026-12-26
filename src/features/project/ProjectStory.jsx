import { SectionHeading } from '@/components/common/SectionHeading'
import { BrowserFrame } from '@/components/common/BrowserFrame'
import { Zoomable } from '@/components/common/Zoomable'
import { BlurFade } from '@/components/ui/blur-fade'
import { MetricsArchitecture } from './MetricsArchitecture'
import { cn } from '@/lib/utils'

/** Schémas dessinés en HTML, référencés par clé depuis les données (`chapter.diagram`). */
const DIAGRAMS = {
  'metrics-architecture': MetricsArchitecture,
}

function Captioned({ caption, children }) {
  return (
    <figure>
      {children}
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  )
}

/** Média d'un chapitre : schéma HTML, figure du rapport (fond blanc) ou capture d'écran. */
function ChapterMedia({ chapter, url }) {
  const Diagram = DIAGRAMS[chapter.diagram]
  if (Diagram) return <Diagram />

  if (chapter.figure) {
    const { src, caption, narrow } = chapter.figure
    return (
      <Captioned caption={caption}>
        <Zoomable src={src} alt={caption}>
          <div className="overflow-hidden rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
            <img
              src={src}
              alt={caption}
              loading="lazy"
              decoding="async"
              className={cn('mx-auto block h-auto', narrow ? 'max-h-[30rem] w-auto' : 'w-full')}
            />
          </div>
        </Zoomable>
      </Captioned>
    )
  }

  if (chapter.image) {
    const { src, caption } = chapter.image
    return (
      <Captioned caption={caption}>
        <Zoomable src={src} alt={caption}>
          <BrowserFrame url={url} className="transition-transform duration-500 group-hover:scale-[1.01]">
            <img src={src} alt={caption} loading="lazy" decoding="async" className="block w-full" />
          </BrowserFrame>
        </Zoomable>
      </Captioned>
    )
  }

  return null
}

function ChapterText({ chapter, index, accent }) {
  return (
    <>
      <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em]" style={{ color: accent }}>
        <span
          className="flex size-8 items-center justify-center rounded-full border font-display text-sm"
          style={{ borderColor: `${accent}66`, background: `${accent}14` }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        {chapter.label}
      </p>
      <h3 className="font-display text-2xl leading-tight font-bold tracking-tight text-balance sm:text-3xl">{chapter.title}</h3>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
        {chapter.text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </>
  )
}

/** Récit du projet : chapitres numérotés, texte et média en alternance. */
export function ProjectStory({ project }) {
  const { story, accent, url } = project
  if (!story) return null

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionHeading eyebrow={story.eyebrow} title={story.title} description={story.description} />

        <ol className="space-y-20 sm:space-y-28">
          {story.chapters.map((chapter, i) => {
            const flip = i % 2 === 1
            return (
              <li key={chapter.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                <BlurFade inView offset={16} className={cn(flip && 'lg:order-2')}>
                  <ChapterText chapter={chapter} index={i} accent={accent} />
                </BlurFade>
                <BlurFade inView delay={0.12} offset={20} className={cn(flip && 'lg:order-1')}>
                  <ChapterMedia chapter={chapter} url={url} />
                </BlurFade>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
