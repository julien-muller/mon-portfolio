import { GOELAN } from './goelan'
import { GOELAN_METRICS } from './goelan-metrics'
import { NUIT_INFO } from './nuit-info'
import { ZOBY_ZOMBS } from './zoby-zombs'
import { KIDSLAB } from './kidslab'

export { OTHER_PROJECTS, PROJECT_KINDS } from './others'

/**
 * Projets avec une page dédiée, dans l'ordre d'affichage.
 * Chaque projet a : un fichier de contenu ici, une mise en page dans `features/<projet>` (voir pages/ProjectPage)
 * et une couleur dans index.css (`[data-project='<id>']`).
 */
export const PROJECTS = [GOELAN, GOELAN_METRICS, NUIT_INFO, ZOBY_ZOMBS, KIDSLAB]

export const getProject = (id) => PROJECTS.find((p) => p.id === id)
