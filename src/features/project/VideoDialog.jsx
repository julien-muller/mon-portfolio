import { Play } from 'lucide-react'

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

/** Bouton lecture : la vidéo s'ouvre en grand et ne se charge qu'à ce moment. */
export function VideoDialog({ src, poster, title, children }) {
  return (
    <Dialog>
      <DialogTrigger className="inline-flex items-center gap-3 rounded-full bg-foreground py-2 pr-6 pl-2 font-medium text-background transition-transform duration-300 hover:scale-[1.03] focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none">
        <span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Play className="size-4 translate-x-px fill-current" />
        </span>
        {children}
      </DialogTrigger>
      <DialogContent className="dark overflow-hidden bg-black p-0 sm:max-w-6xl">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <video src={src} poster={poster} controls autoPlay playsInline className="block aspect-video w-full" />
      </DialogContent>
    </Dialog>
  )
}
