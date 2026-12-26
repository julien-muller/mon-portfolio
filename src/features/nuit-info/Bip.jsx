import { LoopVideo } from '@/components/common/LoopVideo'
import { BlurFade } from '@/components/ui/blur-fade'
import { ProjectHeading } from '@/features/project/ProjectHeading'
import { ProjectShot } from '@/features/project/ProjectShot'

/** Ma contribution : le copilote IA et la mascotte. */
export function Bip({ bip }) {
  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title={bip.title}>{bip.text}</ProjectHeading>
        <BlurFade inView offset={40} duration={0.8}>
          <figure>
            <LoopVideo src={bip.video.src} label={bip.video.label} className="aspect-[16/10] rounded-2xl ring-1 ring-border" />
            <figcaption className="mt-4 text-muted-foreground">{bip.note}</figcaption>
          </figure>
        </BlurFade>
        <dl className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {bip.principles.map(({ title, text }, i) => (
            <BlurFade key={title} inView delay={i * 0.07} className="border-t-2 border-primary pt-5">
              <dt className="font-display text-2xl leading-tight font-bold">{title}</dt>
              <dd className="mt-3 leading-relaxed text-muted-foreground">{text}</dd>
            </BlurFade>
          ))}
        </dl>
        <div className="mt-20 space-y-16">
          {bip.shots.map((shot, i) => (
            <ProjectShot key={shot.src} {...shot} className={i % 2 ? 'lg:ml-[12%]' : 'lg:mr-[12%]'} />
          ))}
        </div>
      </div>
    </section>
  )
}
