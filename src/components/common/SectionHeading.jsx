import { BlurFade } from '@/components/ui/blur-fade'
import { cn } from '@/lib/utils'

export function SectionHeading({ eyebrow, title, description, className }) {
  return (
    <div className={cn('mb-12 max-w-2xl', className)}>
      <BlurFade inView>
        <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-primary">
          <span className="h-px w-8 bg-primary" />
          {eyebrow}
        </span>
      </BlurFade>
      <BlurFade inView delay={0.08}>
        <h2 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
          {title}
        </h2>
      </BlurFade>
      {description && (
        <BlurFade inView delay={0.16}>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
        </BlurFade>
      )}
    </div>
  )
}
