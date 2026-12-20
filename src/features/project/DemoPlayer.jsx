import { useState } from 'react'
import { Play } from 'lucide-react'

import { BrowserFrame } from '@/components/common/BrowserFrame'

/**
 * Média principal : la capture d'écran, puis la vidéo de démo au clic.
 * La vidéo n'est chargée qu'à ce moment (preload none) — les fichiers sont lourds.
 */
export function DemoPlayer({ project }) {
  const [playing, setPlaying] = useState(false)

  return (
    <BrowserFrame url={project.frameUrl ?? `${project.id}.uha.fr`} className="drop-shadow-2xl">
      <div className="relative bg-background">
        {playing ? (
          <video
            src={project.video}
            poster={project.cover}
            controls
            autoPlay
            playsInline
            preload="none"
            className="block w-full"
          />
        ) : (
          <>
            <img src={project.cover} alt={`Interface ${project.title}`} decoding="async" className="block w-full" />
            {project.video && (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                data-cursor="Lire la démo"
                aria-label={`Lire la démo de ${project.title}`}
                className="group absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors hover:bg-foreground/10"
              >
                <span className="flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="size-8 translate-x-0.5 fill-current" />
                </span>
              </button>
            )}
          </>
        )}
      </div>
    </BrowserFrame>
  )
}
