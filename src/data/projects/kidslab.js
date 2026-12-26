const asset = (file) => `/projects/kidslab/${file}`

export const KIDSLAB = {
  id: 'kidslab',
  title: 'Kidslab',
  tagline: 'Des valises connectées, une bombe, et une heure pour la désamorcer.',
  summary:
    "L'interface web d'un escape game pédagogique construit autour de valises connectées : lancer une partie, la suivre en temps réel, analyser les résultats et dépanner le matériel.",
  url: 'kidslab.uha.fr',
  cover: asset('launch.png'),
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
      { src: asset('login.png'), title: 'Le code secret', text: 'La bombe centrale affiche quatre chiffres. Il faut les saisir pour prendre la main.' },
      { src: asset('launch.png'), title: 'Le réglage', text: 'Nom, lieu, difficulté, nombre de valises, joueurs et durée se règlent autour de la bombe.' },
    ],
  },

  outcome: {
    title: 'Et à la fin ?',
    options: [
      { id: 'victory', label: 'Désamorcée', src: asset('victory.png'), text: 'Confettis, récapitulatif de la partie et accès direct aux statistiques.' },
      { id: 'defeat', label: 'Explosée', src: asset('defeat.png'), text: 'Tout saute. On consulte les statistiques, ou on retourne au menu pour retenter.' },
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
      { src: asset('maintenance.png'), caption: 'Maintenance : l’état de chaque valise' },
      { src: asset('statistics1.png'), caption: 'Temps passé par valise' },
      { src: asset('statistics2.png'), caption: 'Temps passé par module' },
    ],
  },

  testimonial: {
    quote:
      "Solution robuste pour piloter l'expérience pédagogique : supervision temps réel et statistiques exploitables pour améliorer les modules.",
    author: 'Nahel Boulahdid',
    role: 'Contributeur et documentateur',
  },
}
