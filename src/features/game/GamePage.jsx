import { NextProject } from '@/features/project/NextProject'
import { GameHero } from './GameHero'
import { Challenge } from './Challenge'
import { Gameplay } from './Gameplay'
import { Bestiary } from './Bestiary'
import { City } from './City'
import { Network } from './Network'

/** Mise en page des projets de jeu : la vidéo d'abord, puis le thème du site. */
export function GamePage({ project: game, next }) {
  return (
    <>
      <article>
        <GameHero game={game} />
        <Challenge challenge={game.challenge} repository={game.repository} />
        <Gameplay steps={game.gameplay} controls={game.controls} />
        <Bestiary zombies={game.zombies} />
        <City places={game.city} />
        <Network network={game.network} />
      </article>
      <NextProject project={next} />
    </>
  )
}
