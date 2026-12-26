/**
 * Nuit de l'Info 2026 — équipe Les Mega Bytes.
 * Les heures de la chronologie viennent de l'historique git du projet.
 */
const asset = (file) => `/projects/nuit-info/${file}`

export const NUIT_INFO = {
  id: 'nuit-info',
  title: 'Nuit de l’Info',
  tagline: 'Un musée 3D, un casino et un robot guide, codés à six en une nuit.',
  summary:
    "Une nuit pour inventer et livrer un site complet. Notre équipe de six a construit un musée spatial à visiter en 3D, où chaque défi d'entreprise est une vraie pièce. J'ai donné vie à Bip, le robot guide et copilote IA.",
  coverPlain: true,
  cover: asset('jeu-casino.webp'),
  stack: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Tailwind', 'shadcn/ui', 'Ollama', 'Blender'],
  context: {
    role: 'Copilote IA et mascotte (défis 3 et 4)',
    company: 'Équipe Les Mega Bytes',
    period: '3 — 4 déc. 2026',
    team: 'Six développeurs',
  },
  next: 'zoby-zombs',

  media: { teaser: asset('demo-musee.webm'), poster: asset('jeu-musee.webp') },

  event: {
    title: 'Coder du coucher au lever du soleil',
    text: [
      "La Nuit de l'Info est une compétition nationale. Chaque année en décembre, des équipes d'étudiants découvrent un sujet à la tombée de la nuit et ont jusqu'au matin pour rendre un site qui fonctionne.",
      "En parallèle, des entreprises et des écoles proposent des défis. Chaque équipe choisit les siens et les intègre à son projet. Nous en avons relevé cinq, tous réunis dans un même univers : Bip et le Musée des Étoiles.",
    ],
    numbers: [
      { value: 1, label: 'nuit' },
      { value: 6, label: 'développeurs' },
      { value: 5, label: 'défis relevés' },
      { value: 90, label: 'commits' },
    ],
  },

  rooms: {
    title: 'Un musée qui flotte dans l’espace',
    text: "On s'y promène à la première personne, dans le navigateur. Des portails relient les salles, et chacune abrite un défi. Bip et les objets exposés ont été modélisés sous Blender ; les décors assemblent aussi des packs 3D existants.",
    items: [
      { src: asset('jeu-musee.webp'), title: 'Le Musée des Étoiles', note: 'Les objets du quotidien, d’aujourd’hui à 2046.' },
      { src: asset('jeu-casino.webp'), title: 'Le Casino Chronos', note: 'Figé à 23:59:59, en plein jackpot.' },
      { src: asset('jeu-surveillance.webp'), title: 'La salle de surveillance', note: 'L’entrée du Laser Game.' },
    ],
  },

  casino: {
    title: 'Un casino qui dit la vérité',
    text: "On s'assoit devant une borne et la caméra plonge dans la machine : le jeu tourne vraiment, à l'intérieur de la scène 3D. Les jetons sont fictifs, et une IA explique les probabilités au lieu de les cacher.",
    video: { src: asset('demo-jackpot.webm'), label: 'Une partie de Musée Jackpot, puis le Conseiller IA' },
    games: [
      { name: 'Black Hole Crash', text: 'Encaisser avant l’effondrement du trou noir.' },
      { name: 'Course de l’IA', text: 'Deviner le cheval vainqueur.' },
      { name: 'Roulette', text: 'Un croupier IA simule l’avenir de tes mises.' },
      { name: 'Musée Jackpot', text: 'Trois rouleaux et un conseiller sans illusions.' },
    ],
  },

  bip: {
    title: 'Ma part : Bip, le robot guide',
    text: "Bip marche à côté du visiteur dans le jeu et le suit sur le reste du site. On lui parle avec la touche T : il cherche dans les fiches du musée, répond et propose une action, comme une téléportation.",
    video: { src: asset('demo-copilote.webm'), label: 'Conversation avec Bip dans le jeu, puis téléportation au casino' },
    note: 'Vidéo filmée sans le serveur IA de la nuit : Bip est ici en mode manuel, et il le dit.',
    principles: [
      { title: 'Il cite ses sources', text: 'Chaque réponse indique si elle s’appuie sur les fiches, en partie seulement, ou sur rien.' },
      { title: 'Il refuse d’inventer', text: 'Question hors sujet ou tentative de piratage : il le dit et propose autre chose.' },
      { title: 'Il marche sans IA', text: 'Si le modèle ne répond pas, un mode manuel prend le relais et l’annonce clairement.' },
      { title: 'Il sait se taire', text: 'Un curseur règle ses interventions, un bouton le rend muet. Tout se fait au clavier.' },
    ],
    shots: [
      { src: asset('site-defi3.webp'), caption: 'La page qui explique comment Bip fonctionne' },
      { src: asset('site-defi4.webp'), caption: 'Les humeurs et les réglages de la mascotte' },
    ],
  },

  challenges: {
    title: 'Cinq défis, un seul site',
    items: [
      { name: 'Casino Chronos', by: 'CGI', text: 'Quatre jeux de casino et une IA qui explique les probabilités.' },
      { name: 'Laser Game', by: 'Laser Game Evolution', text: 'Un labyrinthe dans le noir, contre la montre et contre des bots.' },
      { name: 'Copilote responsable', by: 'École polytechnique de Sousse', text: 'Une IA utile, transparente sur ses limites.', mine: true },
      { name: 'Mascotte d’interface', by: 'CESI Arras', text: 'Un compagnon qui aide vraiment et sait se faire oublier.', mine: true },
      { name: 'GreenSkill', by: 'IUT de Villetaneuse', text: 'Deux skills Claude qui repèrent et corrigent le code énergivore.' },
    ],
  },

  timeline: {
    title: 'Ma nuit, heure par heure',
    items: [
      { time: '00:23', text: 'Premier copilote en ligne : streaming, étapes visibles et mode sans IA.' },
      { time: '01:48', text: 'Bip naît. Copilote, mascotte et robot du jeu 3D deviennent un seul personnage.' },
      { time: '03:18', text: 'Ses réglages pilotent aussi le robot dans le jeu.' },
      { time: '05:08', text: 'Il devient plus discret, et plus drôle. Le jeu passe en plein écran.' },
      { time: '06:39', text: 'Dernières corrections.' },
      { time: '07:12', text: 'Dernier commit de l’équipe. On rend.' },
    ],
  },
}
