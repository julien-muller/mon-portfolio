/**
 * ZOBY ZOMB'S — contenu de la page dédiée (features/game).
 * Les chiffres (vie, dégâts, vitesse, manches…) viennent des ressources du jeu Godot.
 */
const asset = (file) => `/projects/zoby-zombs/${file}`

export const ZOBY_ZOMBS = {
  id: 'zoby-zombs',
  layout: 'game',
  title: "ZOBY ZOMB'S",
  tagline: 'Survis à la nuit. De 1 à 4 joueurs.',
  summary:
    "Un défi entre deux amis : créer un jeu de zombies coopératif complet sous Godot. Une ville ouverte de nuit, des manches de plus en plus dures et un serveur maison pour jouer à quatre en ligne.",
  accent: '#e5322d',
  cover: asset('cover.jpg'),
  stack: ['Godot 4', 'GDScript', 'Multijoueur', 'Docker'],
  context: { period: 'Nov. — Déc. 2026' },
  next: 'goelan',

  media: { teaser: asset('teaser.mp4'), trailer: asset('trailer.mp4') },

  // Dépôt privé : passer `public` à true pour afficher le lien.
  repository: { url: 'https://github.com/Maxime-Gangneux/ZOBY-ZOMB-S', public: false },

  challenge: {
    title: 'Deux amis, un défi.',
    text: [
      "Avec mon ami Maxime Gangneux, on s'est lancé un défi : partir d'un projet Godot vide et en faire un vrai jeu de zombies, jouable à plusieurs, dans une ville qu'on aurait construite nous-mêmes.",
      "Du premier commit le 4 novembre au jeu terminé fin novembre, puis quelques jours de corrections réseau : un mois à toucher à tout, de la 3D à l'IA des zombies, de l'animation au multijoueur en ligne.",
    ],
    team: [
      {
        name: 'Julien Muller',
        initials: 'JM',
        url: 'https://github.com/julien-muller',
        work: ['Armes et tir', 'IA et animations des zombies', 'Système de manches', 'Station-service et éclairages', 'Menus et serveurs'],
      },
      {
        name: 'Maxime Gangneux',
        initials: 'MG',
        url: 'https://github.com/Maxime-Gangneux',
        work: ['Construction de la ville', 'Personnage jouable', 'Déplacements et saut', 'Brouillard et ambiance'],
      },
    ],
  },

  gameplay: [
    {
      title: 'Tiens la rue',
      text: "Les zombies arrivent par vagues et te traquent dans toute la ville. Tu recules, tu vises, tu recharges au bon moment : le chargeur ne contient que 8 balles, et une balle dans la tête fait deux fois plus de dégâts.",
      video: asset('loop-tps.mp4'),
      poster: asset('loop-tps.jpg'),
    },
    {
      title: 'Change de point de vue',
      text: "À la troisième personne pour surveiller tes arrières, ou à la première pour viser juste. Une touche suffit pour passer de l'une à l'autre, en pleine partie.",
      video: asset('loop-fps.mp4'),
      poster: asset('loop-fps.jpg'),
    },
    {
      title: 'Survivez ensemble',
      text: "Jusqu'à quatre joueurs. Si tu tombes, tes coéquipiers doivent finir la manche pour te faire revenir. Si tout le monde tombe, la partie est finie.",
      video: asset('loop-coop.mp4'),
      poster: asset('loop-coop.jpg'),
    },
  ],

  controls: [
    { keys: ['Z', 'Q', 'S', 'D'], label: 'Se déplacer' },
    { keys: ['Maj'], label: 'Sprinter' },
    { keys: ['Espace'], label: 'Sauter' },
    { keys: ['Clic gauche'], label: 'Tirer' },
    { keys: ['Clic droit'], label: 'Viser' },
    { keys: ['R'], label: 'Recharger' },
    { keys: ['V'], label: 'Changer de vue' },
    { keys: ['X'], label: "Changer d'épaule" },
  ],

  zombies: [
    { id: 'classic', name: 'Classique', from: 1, health: 150, damage: 25, speed: 1.4, note: 'La base de chaque vague. Lent, mais jamais seul.' },
    { id: 'shambler', name: 'Traînard', from: 1, health: 100, damage: 20, speed: 0.9, note: 'Il boite et ne sprinte jamais. Il disparaît après la manche 10.' },
    { id: 'aggressive', name: 'Agressif', from: 2, health: 130, damage: 25, speed: 2.0, note: 'De plus en plus présent au fil des manches.' },
    { id: 'runner', name: 'Coureur', from: 4, health: 90, damage: 15, speed: 3.6, note: 'Fragile et rapide. Il frappe plus vite que les autres.' },
    { id: 'brute', name: 'Brute', from: 7, health: 450, damage: 50, speed: 1.1, note: 'Deux coups suffisent. À la manche 10, elles arrivent en horde.' },
  ],

  city: [
    { src: asset('city-casino.jpg'), title: 'Le casino' },
    { src: asset('city-station.jpg'), title: 'La station-service' },
    { src: asset('city-street.jpg'), title: 'La rue de départ' },
    { src: asset('city-bus.jpg'), title: "L'abribus", note: 'Touche-le. Puis tire dessus.' },
  ],

  network: {
    title: 'Le serveur décide de tout.',
    text: "Les joueurs envoient leurs actions, le serveur les valide et renvoie l'état du monde. Les tirs, la vie et les apparitions de zombies sont calculés à un seul endroit : tout le monde voit la même partie, et personne ne peut tricher sur ses dégâts.",
    facts: [
      { value: 'Un salon, un processus', label: "Chaque partie tourne à part. Si l'une plante, les autres continuent." },
      { value: "Jusqu'à 10 parties", label: 'Hébergées en parallèle par un seul conteneur Docker.' },
      { value: 'En ligne ou en local', label: 'Le même code sert au serveur dédié et à une partie en réseau local.' },
      { value: 'Ville chargée à la volée', label: 'Seuls les bâtiments proches ou visibles restent en mémoire.' },
    ],
  },
}
