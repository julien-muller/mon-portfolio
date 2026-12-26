import { cn } from '@/lib/utils'

/** Couverture du rapport, légèrement inclinée ; se redresse au survol du parent `.group`. */
export function ReportCover({ report, className }) {
  return (
    <img
      src={report.cover}
      alt={`Couverture du rapport ${report.year}`}
      loading="lazy"
      decoding="async"
      className={cn(
        'mx-auto w-40 -rotate-2 rounded-md border border-border shadow-xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105 sm:w-44',
        className,
      )}
    />
  )
}
