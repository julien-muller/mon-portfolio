import { MEGA_BYTES } from '../people'
import { publicPath } from '@/lib/public-path'

/** Nuit de l'Info 2026 — équipe Les Mega Bytes. Les vidéos sont tournées dans le jeu lui-même. */
const asset = (file) => publicPath(`projects/nuit-info/${file}`)

export const NUIT_INFO = {
  id: 'nuit-info',
  title: 'Nuit de l’Info',
  tagline: 'Un musée 3D, un casino et un robot guide, codés à six en une nuit',
  summary:
    "Une nuit pour inventer et livrer un site complet. Notre équipe a construit un musée spatial à visiter en 3D, où chaque défi d'entreprise est une vraie salle. J'ai développé Bip, le robot guide et copilote IA.",
  accent: '#8b5cf6',
  coverPlain: true,
  cover: asset('casino.webp'),
  teaser: asset('teaser.webm'),
  stack: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Tailwind', 'shadcn/ui', 'Ollama', 'Blender'],
  context: {
    role: 'Copilote IA et mascotte (défis 3 et 4)',
    company: 'Équipe Les Mega Bytes',
    period: '3 — 4 déc. 2026',
    team: 'Six développeurs',
  },
  next: 'zoby-zombs',

  presentation: {
    title: 'Une nuit, un sujet, un site à rendre.',
    description:
      "La Nuit de l'Info est une compétition nationale. Chaque année en décembre, des équipes d'étudiants découvrent un sujet à la tombée de la nuit et ont jusqu'au matin pour rendre un site qui fonctionne. En parallèle, des entreprises et des écoles proposent des défis à intégrer au projet.",
    image: asset('musee.webp'),
    highlights: [
      'Un musée à visiter à la première personne, dans le navigateur',
      'Cinq défis relevés, réunis dans un même univers',
      'Bip et les objets exposés modélisés sous Blender',
    ],
  },

  team: { title: 'Six développeurs, une nuit.', members: MEGA_BYTES },

  casino: {
    title: 'Un casino qui dit la vérité.',
    text: "Le défi de CGI. On s'assoit devant une borne et le jeu tourne vraiment, à l'intérieur de la scène 3D. Les jetons sont fictifs, et une IA explique les probabilités au lieu de les cacher.",
    games: [
      { id: 'course-agent', name: 'Course de l’IA', text: 'Six chevaux, six cotes. On choisit son champion et on suit la course en 3D jusqu’à la ligne d’arrivée.' },
      { id: 'roulette', name: 'Roulette', text: 'On pose ses jetons sur le tapis et la roue tourne. Un croupier IA simule l’avenir de tes mises.' },
      { id: 'trou-noir', name: 'Black Hole Crash', text: 'Le multiplicateur grimpe avec le trou noir. Il faut encaisser avant l’effondrement.' },
      { id: 'machine-a-sous', name: 'Musée Jackpot', text: 'Trois rouleaux remplis d’objets du musée, et un conseiller sans illusions sur tes chances.' },
    ].map((game) => ({ ...game, video: asset(`borne-${game.id}.webm`), poster: asset(`borne-${game.id}.webp`) })),
  },

  story: {
    eyebrow: 'Ma part',
    title: 'Bip, le robot guide.',
    description: 'Deux défis en un seul personnage : le copilote responsable de l’École polytechnique de Sousse et la mascotte d’interface du CESI Arras.',
    chapters: [
      {
        label: 'Le copilote',
        title: 'Une IA qui répond, puis qui agit',
        text: [
          "On parle à Bip avec la touche T. Il cherche dans les fiches du musée, répond en citant ses sources et propose une action, comme une téléportation vers la bonne salle.",
          "S'il ne sait pas, il le dit. S'il s'agit d'une tentative de piratage, il refuse. Et si le modèle ne répond plus, un mode manuel prend le relais et l'annonce.",
        ],
        video: { src: asset('bip.webm'), poster: asset('bip.webp'), caption: 'Bip refuse de donner une clé, puis téléporte au casino. Filmé en mode manuel, sans le modèle IA.' },
      },
      {
        label: 'La mascotte',
        title: 'Un compagnon qui sait se taire',
        text: [
          "Bip marche à côté du visiteur dans le jeu et le suit sur le reste du site, avec des humeurs qui changent selon la situation.",
          "Un curseur règle la fréquence de ses interventions, un bouton le rend muet, et tout s'utilise au clavier.",
        ],
        image: { src: asset('site-defi4.webp'), caption: 'La page de la mascotte : ses humeurs et ses réglages.' },
      },
    ],
  },

  challenges: {
    title: 'Cinq défis, un seul site.',
    items: [
      { name: 'Casino Chronos', by: 'CGI', text: 'Quatre jeux et une IA qui explique les probabilités.' },
      { name: 'Laser Game', by: 'Laser Game Evolution', text: 'Un labyrinthe dans le noir, contre la montre et des bots.' },
      { name: 'Copilote responsable', by: 'École polytechnique de Sousse', text: 'Une IA utile et transparente sur ses limites.', mine: true },
      { name: 'Mascotte d’interface', by: 'CESI Arras', text: 'Un compagnon qui aide et sait se faire oublier.', mine: true },
      { name: 'GreenSkill', by: 'IUT de Villetaneuse', text: 'Deux skills Claude contre le code énergivore.' },
    ],
  },

  gallery: [
    { src: asset('musee.webp'), title: 'Le Musée des Étoiles', caption: 'Les objets du quotidien, d’aujourd’hui à 2046.' },
    { src: asset('casino.webp'), title: 'Le Casino Chronos', caption: 'Figé à 23:59:59, en plein jackpot.' },
    { src: asset('bandits.webp'), title: 'Les machines à sous', caption: 'Des joueurs figés dans le temps, autour des quatre bornes jouables.' },
    { src: asset('bip-casino.webp'), title: 'Bip', caption: 'Le robot guide, modélisé sous Blender.' },
    { src: asset('surveillance.webp'), title: 'La salle de surveillance', caption: 'L’entrée du Laser Game.' },
    { src: asset('site-defi3.webp'), title: 'La page du copilote', caption: 'Le parcours d’une question, expliqué au visiteur.' },
  ],
}
