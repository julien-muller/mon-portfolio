import { SectionHeading } from '@/components/common/SectionHeading'
import { BrowserFrame } from '@/components/common/BrowserFrame'
import { LoopVideo } from '@/components/common/LoopVideo'
import { Zoomable } from '@/components/common/Zoomable'
import { BlurFade } from '@/components/ui/blur-fade'
import { PipelineDiagram } from '@/features/goelan/PipelineDiagram'
import { StructureDiagram } from '@/features/goelan/StructureDiagram'
import { MetricsArchitecture } from '@/features/metrics/MetricsArchitecture'

/** Schémas dessinés en HTML, référencés par clé depuis les données (`chapter.diagram`). */
const DIAGRAMS = {
  'goelan-structure': StructureDiagram,
  'goelan-pipeline': PipelineDiagram,
  'metrics-architecture': MetricsArchitecture,
}

function Shot({ src, title, caption, url }) {
  return (
    <figure>
      <Zoomable src={src} alt={caption}>
        <BrowserFrame url={url} className="transition-transform duration-500 group-hover:scale-[1.01]">
          <img src={src} alt={caption} loading="lazy" decoding="async" className="block w-full" />
        </BrowserFrame>
      </Zoomable>
      <figcaption className="mt-4 text-muted-foreground">
        {title && <span className="font-semibold text-foreground">{title}. </span>}
        {caption}
      </figcaption>
    </figure>
  )
}

/** Vidéo, capture seule, ou une grande capture suivie des autres côte à côte. */
function ChapterMedia({ chapter, url }) {
  if (chapter.video) {
    const { src, poster, caption } = chapter.video
    return (
      <figure>
        <LoopVideo src={src} poster={poster} label={caption} className="rounded-2xl shadow-xl ring-1 ring-border" />
        <figcaption className="mt-4 text-muted-foreground">{caption}</figcaption>
      </figure>
    )
  }
  if (chapter.shots) {
    const [first, ...others] = chapter.shots
    return (
      <div className="space-y-10">
        <Shot {...first} url={url} />
        <div className="grid gap-8 md:grid-cols-2">
          {others.map((shot) => (
            <Shot key={shot.src} {...shot} url={url} />
          ))}
        </div>
      </div>
    )
  }
  return <Shot {...chapter.image} url={url} />
}

function ChapterLabel({ chapter, index, accent }) {
  return (
    <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em]" style={{ color: accent }}>
      <span
        className="flex size-8 items-center justify-center rounded-full border font-display text-sm"
        style={{ borderColor: `${accent}66`, background: `${accent}14` }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      {chapter.label}
    </p>
  )
}

function ChapterTitle({ children }) {
  return <h3 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">{children}</h3>
}

function ChapterText({ paragraphs }) {
  return (
    <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  )
}

/** Un schéma se lit à côté de son texte ; une capture prend toute la largeur, sous le sien. */
function Chapter({ chapter, index, accent, url }) {
  const Diagram = DIAGRAMS[chapter.diagram]
  if (Diagram) {
    return (
      <li className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <BlurFade inView offset={16}>
          <ChapterLabel chapter={chapter} index={index} accent={accent} />
          <ChapterTitle>{chapter.title}</ChapterTitle>
          <div className="mt-5">
            <ChapterText paragraphs={chapter.text} />
          </div>
        </BlurFade>
        <BlurFade inView delay={0.12} offset={20}>
          <Diagram />
        </BlurFade>
      </li>
    )
  }
  return (
    <li>
      <BlurFade inView offset={16} className="mb-10 grid gap-x-16 gap-y-5 lg:grid-cols-2">
        <div>
          <ChapterLabel chapter={chapter} index={index} accent={accent} />
          <ChapterTitle>{chapter.title}</ChapterTitle>
        </div>
        <ChapterText paragraphs={chapter.text} />
      </BlurFade>
      <BlurFade inView delay={0.12} offset={20}>
        <ChapterMedia chapter={chapter} url={url} />
      </BlurFade>
    </li>
  )
}

/** Récit du projet, en chapitres numérotés. */
export function ProjectStory({ project }) {
  const { story, accent, url } = project
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading eyebrow={story.eyebrow} title={story.title} description={story.description} />
        <ol className="space-y-24 sm:space-y-32">
          {story.chapters.map((chapter, i) => (
            <Chapter key={chapter.title} chapter={chapter} index={i} accent={accent} url={url} />
          ))}
        </ol>
      </div>
    </section>
  )
}
