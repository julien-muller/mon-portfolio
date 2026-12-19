import { cn } from '@/lib/utils'

/**
 * Fenêtre de navigateur stylisée (tokens shadcn, clair/sombre).
 * Affiche l'image dans son ratio d'origine — pas de recadrage.
 */
export function BrowserFrame({ url, className, children }) {
  return (
    <div className={cn('overflow-hidden rounded-xl border border-border bg-card shadow-xl ring-1 ring-foreground/5', className)}>
      <div className="flex items-center gap-3 border-b border-border bg-muted/60 px-3 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-amber-400/80" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" />
        </div>
        {url && (
          <div className="mx-auto w-full max-w-xs truncate rounded-md bg-background px-3 py-1 text-center text-[11px] text-muted-foreground">
            {url}
          </div>
        )}
        <div className="hidden w-12 sm:block" aria-hidden />
      </div>
      {children}
    </div>
  )
}
