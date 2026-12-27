import { Maximize2 } from 'lucide-react'

import { Dialog, DialogTrigger } from '@/components/ui/dialog'
import { MediaDialog } from './MediaDialog'

/** Rend son contenu cliquable : ouvre l'image `src` en grand, entière à l'écran. */
export function Zoomable({ src, alt, children }) {
  return (
    <Dialog>
      <DialogTrigger
        render={<button type="button" />}
        aria-label={`Agrandir : ${alt}`}
        className="group relative block w-full cursor-zoom-in text-left"
      >
        {children}
        <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          <Maximize2 className="size-4" />
        </span>
      </DialogTrigger>
      <MediaDialog title={alt}>
        <img src={src} alt={alt} className="block h-auto max-h-[calc(100svh-7.5rem)] w-auto max-w-[96vw] rounded-xl bg-white" />
      </MediaDialog>
    </Dialog>
  )
}
