import { Play } from 'lucide-react'

import { MediaDialog } from '@/components/common/MediaDialog'
import { VideoPlayer } from '@/components/common/VideoPlayer'
import { Dialog, DialogTrigger } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

const PILL = 'inline-flex items-center gap-3 rounded-full bg-foreground py-2 pr-6 pl-2 font-medium text-background transition-transform duration-300 hover:scale-[1.03] focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none'

function PlayIcon() {
  return (
    <span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
      <Play className="size-4 translate-x-px fill-current" />
    </span>
  )
}

/** Ouvre la vidéo en grand dans le lecteur du site ; elle ne se charge qu'à ce moment. */
function VideoLauncher({ src, poster, title, sound, children, ...trigger }) {
  return (
    <Dialog>
      <DialogTrigger {...trigger}>{children}</DialogTrigger>
      <MediaDialog title={title}>
        <VideoPlayer
          src={src}
          poster={poster}
          title={title}
          sound={sound}
          autoPlay
          className="aspect-(--ratio) w-[min(96vw,calc((100svh-7.5rem)*var(--ratio)))] rounded-xl"
        />
      </MediaDialog>
    </Dialog>
  )
}

/** Bouton lecture avec un libellé. */
export function VideoDialog({ children, ...video }) {
  return (
    <VideoLauncher {...video} className={PILL}>
      <PlayIcon />
      {children}
    </VideoLauncher>
  )
}

/** Image de couverture avec un bouton lecture au centre. */
export function VideoCover({ alt, className, ...video }) {
  return (
    <VideoLauncher {...video} aria-label={`Lire : ${video.title}`} className={cn('group relative block w-full', className)}>
      <img src={video.poster} alt={alt} decoding="async" className="block w-full" />
      <span className="absolute inset-0 flex items-center justify-center transition-colors group-hover:bg-foreground/10">
        <span className="flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl transition-transform duration-300 group-hover:scale-110">
          <Play className="size-8 translate-x-0.5 fill-current" />
        </span>
      </span>
    </VideoLauncher>
  )
}
