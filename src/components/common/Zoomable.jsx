import { Maximize2 } from 'lucide-react'

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

/** Rend son contenu cliquable : ouvre l'image `src` agrandie dans une modale. */
export function Zoomable({ src, alt, children }) {
  return (
    <Dialog>
      <DialogTrigger
        render={<button type="button" />}
        data-cursor="Agrandir"
        aria-label={`Agrandir : ${alt}`}
        className="group relative block w-full cursor-zoom-in text-left"
      >
        {children}
        <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          <Maximize2 className="size-4" />
        </span>
      </DialogTrigger>
      <DialogContent className="max-h-[92svh] w-[96vw] max-w-[96vw] overflow-auto p-3 sm:max-w-[96vw]">
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <img src={src} alt={alt} className="mx-auto block h-auto max-w-full rounded-lg bg-white" />
      </DialogContent>
    </Dialog>
  )
}
