import { Check } from 'lucide-react'

import { BlurFade } from '@/components/ui/blur-fade'
import { cn } from '@/lib/utils'

/** Liste à puces « check » avec apparition en cascade. */
export function CheckList({ items, className, columns = false }) {
  return (
    <ul className={cn(columns ? 'grid gap-3 md:grid-cols-2' : 'space-y-3', className)}>
      {items.map((item, i) => (
        <li key={item}>
          <BlurFade inView delay={0.05 + i * 0.05} direction="left" offset={-12} className="flex gap-3 text-muted-foreground">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Check className="size-3" />
            </span>
            {item}
          </BlurFade>
        </li>
      ))}
    </ul>
  )
}
