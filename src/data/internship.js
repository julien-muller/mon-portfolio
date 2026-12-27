import { HADI, JULIEN, MAXIME } from './people'
import { publicPath } from '@/lib/public-path'

/** L'alternance au NCU ÉLAN : le cadre commun de Goelan et de Goelan Metrics. */
export const INTERNSHIP = {
  projects: ['goelan', 'goelan-metrics'],
  short: 'Depuis septembre 2025, à l’Université de Haute-Alsace. Deux projets menés en binôme avec Maxime Gangneux : le chatbot d’orientation, et la plateforme qui sert à le piloter.',
  title: 'En alternance au NCU ÉLAN.',
  text: [
    "ÉLAN est le projet de l'Université de Haute-Alsace pour la réussite et l'orientation des étudiants, financé par France 2030. J'y suis développeur en alternance depuis septembre 2025.",
    "Avec Maxime Gangneux, nous avons rejoint l'équipe pour reprendre GOELAN et l'ouvrir à d'autres universités. Nous travaillons sur deux projets : le chatbot lui-même, et Goelan Metrics, qui permet de le superviser.",
  ],
  team: [JULIEN, MAXIME, HADI],
  partners: [
    { src: publicPath('logos/uha.svg'), name: 'Université de Haute-Alsace' },
    { src: publicPath('logos/elan.svg'), name: 'Projet ÉLAN' },
    { src: publicPath('logos/france-2030.svg'), name: 'France 2030' },
    { src: publicPath('logos/anr.svg'), name: 'Agence nationale de la recherche' },
  ],
}
