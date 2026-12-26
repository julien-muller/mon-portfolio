import { ArrowUpRight } from 'lucide-react'

import { BlurFade } from '@/components/ui/blur-fade'

/** Liseuse PDF intégrée, avec lien de repli si le navigateur ne sait pas l'afficher. */
export function ReportViewer({ report }) {
  return (
    <BlurFade inView delay={0.1} className="mt-14">
      <div className="overflow-hidden rounded-2xl border border-border bg-muted shadow-xl">
        <object data={`${report.pdf}#view=FitH`} type="application/pdf" aria-label={report.title} className="block h-[85svh] w-full">
          <div className="flex h-[40svh] flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="text-muted-foreground">Votre navigateur ne peut pas afficher le PDF ici.</p>
            <a href={report.pdf} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-medium text-primary">
              Ouvrir le rapport <ArrowUpRight className="size-4" />
            </a>
          </div>
        </object>
      </div>
    </BlurFade>
  )
}
