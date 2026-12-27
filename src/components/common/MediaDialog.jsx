import { XIcon } from 'lucide-react'

import { DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog'

/**
 * Affichage en grand d'une image ou d'une vidéo, sur fond sombre.
 * Le média tient toujours en entier dans l'écran : rien ne défile.
 */
export function MediaDialog({ title, children }) {
  return (
    <DialogContent
      showCloseButton={false}
      className="dark block w-fit max-w-none rounded-xl bg-transparent p-0 text-foreground ring-0 sm:max-w-none"
      overlayClassName="bg-black/85"
    >
      <DialogTitle className="sr-only">{title}</DialogTitle>
      {children}
      <DialogClose
        aria-label="Fermer"
        className="absolute right-0 bottom-full mb-2 flex size-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
      >
        <XIcon className="size-5" />
      </DialogClose>
    </DialogContent>
  )
}
