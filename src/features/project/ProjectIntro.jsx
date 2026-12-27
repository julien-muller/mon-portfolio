import { SectionHeading } from '@/components/common/SectionHeading'
import { CheckList } from '@/components/common/CheckList'
import { BlurFade } from '@/components/ui/blur-fade'
import { MagicCard } from '@/components/ui/magic-card'

/** Bloc texte + illustration, utilisé pour « Présentation » et « Problématique ». */
export function ProjectIntro({ project, eyebrow, title, text, list, image, imageAlt = '', reverse = false, muted = false }) {
  return (
    <section className={muted ? 'bg-muted/30 py-24 sm:py-32' : 'py-24 sm:py-32'}>
      <div className={`mx-auto grid w-full max-w-7xl items-center gap-12 px-6 ${reverse ? 'lg:grid-cols-[1.35fr_1fr]' : 'lg:grid-cols-[1fr_1.35fr]'}`}>
        <div className={reverse ? 'lg:order-2' : undefined}>
          <SectionHeading eyebrow={eyebrow} title={title} className="mb-6" />
          <BlurFade inView delay={0.1}>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">{text}</p>
          </BlurFade>
          <CheckList items={list} />
        </div>
        <BlurFade inView delay={0.15} offset={20} className={reverse ? 'lg:order-1' : undefined}>
          <MagicCard className="rounded-3xl" gradientFrom={project.accent} gradientTo="#ff5a1f" gradientColor="rgba(255,90,31,0.08)">
            <img src={image} alt={imageAlt} loading="lazy" decoding="async" className="w-full rounded-3xl object-cover" />
          </MagicCard>
        </BlurFade>
      </div>
    </section>
  )
}
