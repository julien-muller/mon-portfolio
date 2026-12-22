import { BlurFade } from '@/components/ui/blur-fade'

export function GameHeading({ title, children }) {
  return (
    <BlurFade inView className="mb-12 max-w-2xl sm:mb-16">
      <h2 className="font-display text-4xl leading-none font-bold tracking-tight text-balance sm:text-6xl">{title}</h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{children}</p>}
    </BlurFade>
  )
}
