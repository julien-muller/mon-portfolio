/** Cadre commun des schémas dessinés en HTML : ils suivent le thème clair ou sombre. */
export function DiagramFrame({ caption, children }) {
  return (
    <figure>
      <div className="rounded-2xl border border-border bg-muted/40 p-4 sm:p-6">{children}</div>
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  )
}
