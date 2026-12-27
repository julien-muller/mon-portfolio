import { ArrowUpRight } from 'lucide-react'

/** Carte d'un membre de l'équipe, avec un lien vers son GitHub ou son site. `work` : ce qu'il a fait, si on veut le préciser. */
export function TeamMember({ name, initials, url, note, work }) {
  return (
    <div className="border-t border-border pt-6">
      <a href={url} target="_blank" rel="noreferrer" aria-label={`Page de ${name}`} className="group flex items-center gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-foreground font-display font-bold text-background transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          {initials}
        </span>
        <span>
          <span className="block font-display text-2xl leading-tight font-semibold">{name}</span>
          {note && <span className="text-sm text-muted-foreground">{note}</span>}
        </span>
        <ArrowUpRight className="ml-auto size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
      {work && (
        <ul className="mt-5 space-y-1.5 text-muted-foreground">
          {work.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
