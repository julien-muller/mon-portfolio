import { Building2, CalendarDays, User, Users } from 'lucide-react'

import { BlurFade } from '@/components/ui/blur-fade'

const META = [
  { key: 'role', icon: User, label: 'Rôle' },
  { key: 'company', icon: Building2, label: 'Structure' },
  { key: 'period', icon: CalendarDays, label: 'Période' },
  { key: 'team', icon: Users, label: 'Équipe' },
]

export function ProjectMeta({ context }) {
  return (
    <section className="border-y border-border bg-muted/30 py-10">
      <dl className="mx-auto grid w-full max-w-6xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {META.map(({ key, icon: Icon, label }, i) => (
          <BlurFade key={key} inView delay={i * 0.06}>
            <dt className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              <Icon className="size-4 text-primary" /> {label}
            </dt>
            <dd className="font-medium">{context[key]}</dd>
          </BlurFade>
        ))}
      </dl>
    </section>
  )
}
