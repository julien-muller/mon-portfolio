import { LineShadowText } from '@/components/ui/line-shadow-text'
import { SITE } from '@/data/site'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-8">
        <p className="font-display text-[14vw] leading-none font-bold tracking-tighter sm:text-[9rem]">
          <LineShadowText data-text="Muller." shadowColor="var(--primary)">Muller.</LineShadowText>
        </p>
        <div className="mt-10 flex flex-col items-start justify-between gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE.name}. Tous droits réservés.</p>
          <p>React · Tailwind · shadcn/ui · Motion</p>
        </div>
      </div>
    </footer>
  )
}
