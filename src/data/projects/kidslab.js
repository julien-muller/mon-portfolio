import { publicPath } from '@/lib/public-path'

const asset = (file) => publicPath(`projects/kidslab/${file}`)

export const KIDSLAB = {
  id: 'kidslab',
  title: 'Kidslab',
  tagline: 'Des valises connectées, une bombe, et une heure pour la désamorcer.',
  summary:
    "L'interface web d'un escape game pédagogique construit autour de valises connectées : lancer une partie, la suivre en temps réel, analyser les résultats et dépanner le matériel.",
  accent: '#fd9644',
  url: 'kidslab.uha.fr',
  cover: asset('launch.webp'),
  stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL', 'MQTT', 'Docker', 'Raspberry Pi', 'Arduino'],
  context: {
    role: 'Développeur Full-Stack',
    company: 'UHA 4.0, projet collaboratif avec Kidslab',
    period: 'Janv. — Fév. 2024',
    team: 'Équipe projet UHA 4.0',
  },
  next: 'goelan',

  media: { bomb: asset('bombe.webp'), demo: asset('demo.webm') },

  intro:
    "Le Game Master lance la partie, valide les épreuves et garde un œil sur chaque valise. L'interface suit les joueurs en temps réel, avec le son, les thèmes et le suspense qui vont avec.",

  play: {
    title: 'Le déroulé d’une partie',
    steps: [
      { src: asset('login.webp'), title: 'Le code secret', text: 'La bombe centrale affiche quatre chiffres. Il faut les saisir pour prendre la main.' },
      { src: asset('launch.webp'), title: 'Le réglage', text: 'Nom, lieu, difficulté, nombre de valises, joueurs et durée se règlent autour de la bombe.' },
    ],
  },

  outcome: {
    title: 'Et à la fin ?',
    options: [
      { id: 'victory', label: 'Désamorcée', src: asset('victory.webp'), text: 'Confettis, récapitulatif de la partie et accès direct aux statistiques.' },
      { id: 'defeat', label: 'Explosée', src: asset('defeat.webp'), text: 'Tout saute. On consulte les statistiques, ou on retourne au menu pour retenter.' },
    ],
  },

  link: {
    title: 'Des valises qui parlent au navigateur',
    text: "Chaque valise embarque un Raspberry Pi et des Arduino. Elle publie son état par MQTT, l'API l'enregistre et l'interface du Game Master réagit aussitôt.",
    nodes: ['Valises', 'MQTT', 'FastAPI', 'Interface'],
  },

  control: {
    title: 'La salle de contrôle',
    text: 'Après la partie, les temps par valise et par module montrent où les joueurs ont bloqué. La maintenance repère le matériel déconnecté avant le groupe suivant.',
    shots: [
      { src: asset('maintenance.webp'), caption: 'Maintenance : l’état de chaque valise' },
      { src: asset('statistics1.webp'), caption: 'Temps passé par valise' },
      { src: asset('statistics2.webp'), caption: 'Temps passé par module' },
    ],
  },
}
