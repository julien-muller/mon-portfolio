const img = (project, file) => `/projects/${project}/${file}`

export const PROJECTS = [
  {
    id: 'goelan',
    title: 'Goelan',
    tagline: "Chatbot intelligent d'orientation post-bac",
    summary:
      "Assistant conversationnel IA qui guide lycéens et étudiants dans leur orientation, avec des données locales fiables, actualisées et hébergées en interne.",
    accent: '#2563eb',
    cover: img('goelan', 'home.png'),
    video: img('goelan', 'demo.webm'),
    stack: ['React', 'Python', 'FastAPI', 'MySQL', 'LangChain', 'Mistral AI', 'Docker'],
    context: {
      role: 'Développeur Full-Stack en alternance',
      company: 'NUC ELAN — Université de Haute-Alsace',
      period: 'Depuis sept. 2025',
      team: 'Équipe NUC ELAN',
    },
    presentation: {
      description:
        "Goelan est un chatbot conversationnel développé par NUC ELAN (service de l'UHA) pour accompagner les jeunes dans leur orientation post-bac. Propulsé par Mistral AI et un système RAG (Retrieval-Augmented Generation), il fournit des informations précises et contextualisées sur les formations, les universités, les cours et les services associés (CROUS, horaires, etc.).",
      image: img('goelan', 'presentation.png'),
      highlights: [
        'IA Mistral hébergée localement pour la confidentialité',
        'Système RAG pour des données actualisées et pertinentes',
        'Interface admin complète pour la gestion des contenus',
        '3 outils spécialisés : liste des formations, détails, infos générales',
        "Extension prévue avec l'Université de Strasbourg (NORIA)",
      ],
    },
    problem: {
      title: 'La problématique',
      description:
        "Ces dernières années, l'IA a explosé dans l'éducation. Les professeurs de l'UHA ont constaté que les jeunes se tournent de plus en plus vers ChatGPT pour s'informer sur les formations et universités. Or ChatGPT ne dispose pas de données spécifiques, actualisées et fiables sur les établissements locaux.",
      image: img('goelan', 'problem.png'),
      needs: [
        'Fournir des données internes précises et à jour sur les formations',
        'Garantir la confidentialité avec une IA hébergée localement',
        "Permettre aux établissements d'alimenter facilement la base de connaissances",
        'Répondre aux questions variées (formations, CROUS, horaires…)',
        'Enrichir les réponses avec des recherches web si nécessaire',
      ],
    },
    gallery: [
      { src: img('goelan', 'home.png'), title: "Page d'accueil", caption: "Interface d'accueil du chatbot avec présentation et démarrage de conversation." },
      { src: img('goelan', 'tool1.png'), title: 'Outil 1 · Formations', caption: 'Liste des formations disponibles en réponse à une requête utilisateur.' },
      { src: img('goelan', 'tool2.png'), title: 'Outil 2 · Détail', caption: "Affichage détaillé d'une formation avec programme et débouchés." },
      { src: img('goelan', 'tool3.png'), title: 'Outil 3 · Infos', caption: 'Réponses sur le CROUS, les horaires et les services via la base de connaissances.' },
      { src: img('goelan', 'admin.png'), title: 'Panel admin', caption: 'Gestion des formations, de la base de connaissances, des utilisateurs et des statistiques.' },
    ],
    results: {
      title: 'Fonctionnalités & architecture',
      stats: [
        { label: 'Outils IA', value: '3' },
        { label: 'Formats supportés', value: 'PDF · XLSX · TXT' },
        { label: 'Zones couvertes', value: 'Mulhouse & Colmar' },
        { label: 'Hébergement', value: '100 % local' },
      ],
      features: [
        'Système RAG pour un contexte dynamique et pertinent',
        'Interface admin multi-sections (formations, connaissances, utilisateurs, stats)',
        'Gestion des rôles et des permissions',
        'Import de documents (PDF, Excel, texte, maquettes)',
        'Recherche web intégrée pour compléter les réponses',
        'Architecture modulaire : outils déclenchés selon la requête',
      ],
    },
    next: 'kidslab',
  },
  {
    id: 'kidslab',
    title: 'Kidslab',
    tagline: 'Escape game pédagogique connecté',
    summary:
      "Plateforme web de supervision d'un escape game éducatif basé sur des valises connectées : lancement des parties, suivi temps réel, statistiques et maintenance.",
    accent: '#fd9644',
    cover: img('kidslab', 'launch.png'),
    video: img('kidslab', 'demo.webm'),
    stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL', 'MQTT', 'Docker', 'Raspberry Pi', 'Arduino'],
    context: {
      role: 'Développeur Full-Stack',
      company: 'UHA 4.0 — projet collaboratif avec Kidslab',
      period: 'Janv. — Fév. 2024',
      team: 'Équipe projet UHA 4.0',
    },
    presentation: {
      description:
        "Développement d'une interface web dédiée à la promotion, au lancement et à la supervision d'un escape game pédagogique composé de valises matérielles communicantes. L'interface s'adapte en temps réel à l'avancement des valises et fournit des outils au Game Master : lancement, monitoring, statistiques et maintenance.",
      image: img('kidslab', 'launch.png'),
      highlights: [
        'Supervision temps réel des valises via MQTT',
        'Interface Game Master pour valider et monitorer les modules',
        'Statistiques post-partie par valise et par module',
        'Module de maintenance pour diagnostiquer et reconnecter les valises',
        'Thèmes visuels et design sonore configurables',
      ],
    },
    problem: {
      title: 'La problématique',
      description:
        "Permettre à un Game Master de lancer et superviser des parties multi-utilisateurs composées de valises matérielles (Raspberry / Arduino), tout en collectant des statistiques fiables, en gardant une latence minimale et en fournissant des outils de maintenance conviviaux.",
      image: img('kidslab', 'problem.png'),
      needs: [
        "Supervision temps réel de l'état des valises et de leurs modules",
        'Configuration simple des parties (nom, lieu, difficulté, joueurs, durée, thème)',
        'Enregistrement automatique des parties et statistiques détaillées',
        'Outils de maintenance et de diagnostic pour reconnecter les valises',
        'UX adaptée : sons, thèmes, retours visuels clairs pour le GM et les joueurs',
      ],
    },
    gallery: [
      { src: img('kidslab', 'login.png'), title: 'Connexion', caption: 'Saisie du code à 4 chiffres affiché sur la bombe centrale.' },
      { src: img('kidslab', 'launch.png'), title: 'Lancement', caption: 'Configuration du nom, du lieu, de la difficulté, du nombre de valises et de la durée.' },
      { src: img('kidslab', 'victory.png'), title: 'Victoire', caption: "Popup de fin de partie : accès direct aux statistiques détaillées." },
      { src: img('kidslab', 'defeat.png'), title: 'Défaite', caption: "Popup de fin de partie : options « Statistiques » et « Retour au menu »." },
      { src: img('kidslab', 'statistics1.png'), title: 'Stats · valises', caption: 'Visualisation du temps passé par valise.' },
      { src: img('kidslab', 'statistics2.png'), title: 'Stats · modules', caption: 'Visualisation du temps passé par module.' },
      { src: img('kidslab', 'maintenance.png'), title: 'Maintenance', caption: 'Monitoring des modules, diagnostics et actions réservées au Game Master.' },
    ],
    results: {
      title: 'Résultats & points forts',
      stats: [
        { label: 'Parties', value: 'Stockées en base' },
        { label: 'Top 3', value: 'Classement auto' },
        { label: 'Monitoring', value: 'Temps réel · MQTT' },
      ],
      features: [
        'Lancement simple et flexible des parties',
        'Tableau Game Master clair avec codes couleurs (non validé / validé GM / réussi)',
        'Graphiques interactifs : temps par valise et par module',
        'Page de maintenance pour identifier rapidement les modules problématiques',
      ],
      testimonial: {
        quote:
          "Solution robuste pour piloter l'expérience pédagogique : supervision temps réel et statistiques exploitables pour améliorer les modules.",
        author: 'Nahel Boulahdid',
        role: 'Contributeur / Documentateur',
      },
    },
    next: 'zoby-zombs',
  },
  {
    id: 'zoby-zombs',
    title: "ZOBY ZOMB'S",
    tagline: 'Jeu de survie coopératif en ligne',
    summary:
      "Jeu de zombies coopératif jusqu'à 4 joueurs, développé sous Godot : manches de vagues, serveur autoritaire et plusieurs parties hébergées en parallèle via Docker, en LAN comme en ligne.",
    accent: '#ff3b1f',
    frameUrl: 'zobyzombs.exe',
    cover: img('zoby-zombs', 'cover.jpg'),
    video: img('zoby-zombs', 'demo.webm'),
    stack: ['Godot 4', 'GDScript', 'Multijoueur', 'UDP', 'Docker'],
    context: {
      role: 'Game developer',
      company: 'Projet personnel — en équipe',
      period: 'Nov. — Déc. 2026',
      team: 'Projet en équipe',
    },
    presentation: {
      description:
        "ZOBY ZOMB'S est un jeu de survie à la troisième personne : jusqu'à quatre joueurs défendent une ville plongée dans la nuit contre des vagues de zombies de plus en plus nombreuses et coriaces. Le serveur décide de tout — tirs, dégâts, apparitions — et les joueurs n'envoient que leurs intentions, ce qui garde le jeu fiable en LAN comme en ligne.",
      image: img('zoby-zombs', 'joueur.jpg'),
      highlights: [
        'Coopération jusqu\'à 4 joueurs, solo possible',
        'Serveur autoritaire : le serveur valide chaque action',
        'Manches progressives avec zombies de types variés',
        'Ambiance nocturne : brouillard volumétrique, lampadaires, lune de sang',
        'Salon, lobby et navigateur de serveurs intégrés',
      ],
    },
    problem: {
      title: 'Le défi technique',
      description:
        "Faire jouer plusieurs personnes ensemble sans triche ni désynchronisation, et pouvoir héberger plusieurs parties sur un seul serveur peu coûteux. Chaque salon est un processus Godot indépendant : une partie qui plante n'affecte pas les autres, et un salon terminé redémarre à neuf tout seul.",
      image: img('zoby-zombs', 'approche.jpg'),
      needs: [
        'Un serveur qui fait autorité sur la vie, les tirs et les apparitions',
        'Synchronisation fluide des positions et des animations',
        'Équilibrage des vagues : nombre, vitesse et résistance des zombies',
        'IA de poursuite sur navmesh, avec obstacles et escaliers',
        'Déploiement simple : un `docker compose up` suffit',
      ],
    },
    gallery: [
      { src: img('zoby-zombs', 'joueur.jpg'), title: 'Le survivant', caption: 'Vue à la troisième personne par-dessus l\'épaule, avec recul d\'arme et réticule dynamique.' },
      { src: img('zoby-zombs', 'approche.jpg'), title: 'La horde approche', caption: 'Les zombies convergent vers les joueurs en suivant le navmesh de la ville.' },
      { src: img('zoby-zombs', 'horde.jpg'), title: 'Corps à corps', caption: 'Plusieurs types de zombies : classiques, traînards, agressifs, coureurs et brutes.' },
      { src: img('zoby-zombs', 'vue-haut.jpg'), title: 'Vue aérienne', caption: 'Une ville nocturne baignée de brouillard où chaque lampadaire est une planque.' },
      { src: img('zoby-zombs', 'titre.jpg'), title: 'Ambiance', caption: 'Direction artistique low-poly sombre, rehaussée par un éclairage volumétrique.' },
    ],
    results: {
      title: 'Fonctionnalités & architecture',
      stats: [
        { label: 'Joueurs', value: '1 à 4' },
        { label: 'Types de zombies', value: '5' },
        { label: 'Parties en parallèle', value: 'Jusqu\'à 10' },
        { label: 'Réseau', value: 'UDP · LAN & en ligne' },
      ],
      features: [
        'Réseau autoritaire serveur avec RPC validés côté serveur',
        'Gestionnaire de vagues configurable (pool, vitesse, vie, manches spéciales)',
        'Mort, réapparition à la fin de la manche et fin de partie coopérative',
        'Découverte automatique des parties en LAN',
        'Serveur dédié sans écran, empaqueté dans Docker',
        'Outils internes pour générer zombies, réticules et profils de recul',
      ],
    },
    next: 'goelan',
  },
]

export const getProject = (id) => PROJECTS.find((p) => p.id === id)

/**
 * Autres projets — cartes compactes, sans page dédiée.
 * `kind` : pro (alternance/stage), school (UHA 4.0), personal.
 */
export const OTHER_PROJECTS = [
  {
    id: 'evently',
    title: 'Evently',
    kind: 'personal',
    period: 'Projet personnel',
    summary:
      "Réseau social mobile centré sur les événements : chaque événement devient un espace social vivant, avant, pendant et après.",
    stack: ['React Native', 'Expo', 'NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'Socket.IO', 'TypeScript'],
  },
  {
    id: 'platify',
    title: 'Platify',
    kind: 'school',
    period: 'UHA 4.0 — fil rouge',
    summary:
      "Application mobile permettant aux clients d'un restaurant de découvrir la carte en 3D et en réalité augmentée en scannant un QR code, sans compte ni installation.",
    stack: ['React Native', 'Expo', 'FastAPI', 'MongoDB', 'Docker'],
  },
  {
    id: 'e-mersion',
    title: 'E-mersion Découverte',
    kind: 'school',
    period: 'UHA 4.0 × Lycée Henner',
    summary:
      "Application facilitant la découverte des formations et métiers de l'informatique pour des élèves en recherche d'orientation, en collaboration avec le lycée Jean-Jacques Henner (financement Noria).",
    stack: ['PHP', 'MySQL', 'Docker'],
  },
  {
    id: 'evaluation-rh',
    title: 'Evaluation RH',
    kind: 'school',
    period: 'UHA 4.0',
    summary: "Application full-stack de gestion des évaluations des ressources humaines.",
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Docker'],
  },
  {
    id: 'hoplacup',
    title: 'HoplaCup',
    kind: 'pro',
    period: 'Stage — mars à juin 2025',
    summary:
      "Solution WordPress sur mesure pour la gestion et la promotion de tournois de water-polo (Mulhouse Water Polo) : templates personnalisés et gestion d'événements.",
    stack: ['WordPress', 'PHP', 'MySQL', 'Docker'],
  },
]

export const PROJECT_KINDS = {
  pro: 'Professionnel',
  school: 'Formation',
  personal: 'Personnel',
}
