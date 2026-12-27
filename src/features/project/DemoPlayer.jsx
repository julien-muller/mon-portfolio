import { BrowserFrame } from '@/components/common/BrowserFrame'
import { LoopVideo } from '@/components/common/LoopVideo'
import { VideoCover } from './VideoDialog'

/** Média principal : une boucle muette (`teaser`), une vidéo de démo, ou à défaut la capture d'écran. */
export function DemoPlayer({ project }) {
  if (project.teaser) {
    return (
      <LoopVideo
        src={project.teaser}
        poster={project.cover}
        label={`Extraits de ${project.title}`}
        className="aspect-video rounded-2xl shadow-2xl ring-1 ring-border"
      />
    )
  }

  return (
    <BrowserFrame url={project.url} className="shadow-2xl">
      {project.video ? (
        <VideoCover src={project.video} poster={project.cover} title={`Démo de ${project.title}`} alt={`Interface ${project.title}`} />
      ) : (
        <img src={project.cover} alt={`Interface ${project.title}`} decoding="async" className="block w-full" />
      )}
    </BrowserFrame>
  )
}
