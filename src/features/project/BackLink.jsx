import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import { cn } from '@/lib/utils'

export function BackLink({ className }) {
  return (
    <Link
      to={{ pathname: '/', hash: '#projects' }}
      viewTransition
      className={cn('group inline-flex items-center gap-2 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground', className)}
    >
      <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> Tous les projets
    </Link>
  )
}
