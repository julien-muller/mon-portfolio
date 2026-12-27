import { NextProject } from '@/features/project/NextProject'
import { GameHero } from './GameHero'
import { Challenge } from './Challenge'
import { Gameplay } from './Gameplay'
import { Bestiary } from './Bestiary'
import { City } from './City'
import { Network } from './Network'

/** Mise en page des projets de jeu : la vidéo d'abord, puis le thème du site ; `--game` ne sert qu'aux petites touches. */
export function GamePage({ project: game, next }) {
  return (
    <>
      <article style={{ '--game': game.accent }}>
        <GameHero game={game} />
        <Challenge challenge={game.challenge} repository={game.repository} />
        <Gameplay steps={game.gameplay} controls={game.controls} />
        <Bestiary zombies={game.zombies} />
        <City places={game.city} />
        <Network network={game.network} accent={game.accent} />
      </article>
      <NextProject project={next} />
    </>
  )
}
