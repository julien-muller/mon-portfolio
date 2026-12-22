import { NextProject } from '@/features/project/NextProject'
import { GameHero } from './GameHero'
import { Challenge } from './Challenge'
import { Gameplay } from './Gameplay'
import { Bestiary } from './Bestiary'
import { City } from './City'
import { Network } from './Network'

/** Mise en page des projets de jeu : toujours sombre, la vidéo d'abord. */
export function GamePage({ game, next }) {
  return (
    <>
      <article className="dark bg-background text-foreground" style={{ '--game': game.accent }}>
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
