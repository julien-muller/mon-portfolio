import { publicPath } from '@/lib/public-path'

const asset = (file) => publicPath(`projects/goelan/${file}`)

export const GOELAN = {
  id: 'goelan',
  title: 'Goelan',
  tagline: "Chatbot IA d'orientation post-bac de l'Université de Haute-Alsace",
  summary:
    "Agent conversationnel qui aide les lycéens à choisir leur formation. Avec Maxime Gangneux, nous avons redessiné son interface, amélioré ses outils de recherche, refait son administration et préparé son architecture à accueillir l'Université de Strasbourg.",
  accent: '#2563eb',
  logo: publicPath('logos/goelan.webp'),
  url: 'goelan.uha.fr',
  live: 'https://goelan.uha.fr',
  cover: asset('home.webp'),
  video: asset('demo-chat.webm'),
  stack: ['React', 'Python', 'FastAPI', 'LangChain', 'Mistral AI', 'Qdrant', 'MySQL', 'WebSocket', 'Docker'],
  context: {
    role: 'Développeur IA en alternance',
    company: 'NCU ÉLAN — Université de Haute-Alsace',
    period: 'Depuis sept. 2025',
    team: 'Binôme avec Maxime Gangneux',
  },
  report: 'alternance-2025-2026',
  presentation: {
    description:
      "GOELAN est la principale réalisation technique du projet ÉLAN de l'UHA. C'est un agent conversationnel doté de capacités d'action : au lieu de répondre « de mémoire », un LLM orchestrateur choisit l'outil adapté à la question, va chercher les passages pertinents dans une base vectorielle (RAG), puis rédige une réponse contextualisée, transmise en temps réel par WebSocket.",
    image: asset('chat.webp'),
    highlights: [
      'LLM orchestrateur Mistral AI avec appel d’outils (function calling)',
      'Recherche sémantique (RAG) sur les documents des formations',
      'Réponses streamées en temps réel via WebSocket',
      'Ambition : UHA + Université de Strasbourg pour Parcoursup 2026',
    ],
  },
  problem: {
    title: 'Passer d’une université à plusieurs',
    description:
      "À notre arrivée en septembre 2025, Théo et Elias avaient livré une première version opérationnelle pour l'UHA. L'objectif avait changé : ouvrir GOELAN à l'UNISTRA et le préparer à Parcoursup 2026. D'où la problématique de mon année : comment faire évoluer GOELAN, dans son architecture comme dans ses outils de pilotage, pour un déploiement élargi à plusieurs établissements ?",
    image: asset('problem.webp'),
    needs: [
      'Des données rangées à plat : deux formations homonymes de deux universités deviennent indistinguables',
      'Des vecteurs stockés en fichiers (FAISS) : pas de filtrage, des performances qui se dégradent avec le volume',
      'Aucun outil de pilotage pour suivre l’activité et la qualité des réponses',
    ],
  },
  story: {
    eyebrow: 'Le travail réalisé',
    title: 'Ce que nous avons changé.',
    description: "Réalisé en binôme avec Maxime Gangneux, sous le pilotage d'Elias Mouaheb et avec l'expertise scientifique d'Ali El Hadi Ismail Fawaz.",
    chapters: [
      {
        label: 'Interface',
        title: 'Un chat entièrement redessiné',
        text: [
          "Nous avons repris tout le visuel du site : page d'accueil, conversation et page de présentation.",
          "La réponse s'écrit en direct, l'outil utilisé est affiché avec sa durée, et chaque formation d'une liste se déplie au clic.",
        ],
        video: { src: asset('demo-chat.webm'), poster: asset('home.webp'), caption: 'Une question posée sur goelan.uha.fr, de l’accueil à la réponse.' },
      },
      {
        label: 'Outils',
        title: 'Des recherches qui visent juste',
        text: [
          "Pour lister des formations, GOELAN interroge directement la base SQL : la liste est complète, au lieu d'être devinée à partir de documents.",
          "Pour en détailler une, il filtre d'abord par université, campus ou niveau, puis cherche dans les bons documents. Une recherche web complète le tout.",
        ],
        shots: [
          { src: asset('outil-liste.webp'), title: 'Lister', caption: 'Toutes les formations d’ingénieur de l’UHA.' },
          { src: asset('outil-detail.webp'), title: 'Détailler', caption: 'Une formation, avec ses parcours et ses compétences.' },
          { src: asset('outil-web.webp'), title: 'S’informer', caption: 'Le calendrier officiel de Parcoursup.' },
        ],
      },
      {
        label: 'Administration',
        title: 'Un espace admin pour gérer chaque université',
        text: [
          "L'administration a été refaite : formations, bases de connaissances, utilisateurs et droits d'accès par université.",
          "Les villes, campus et composantes se gèrent dans un arbre. Ajouter un établissement ne demande plus de toucher au code.",
        ],
        image: { src: asset('admin-structure.webp'), caption: 'La structure de l’UHA : villes, campus et composantes.' },
      },
      {
        label: 'Architecture',
        title: 'Une structure prête pour l’UNISTRA',
        text: [
          "Les formations étaient rangées par intitulé, sans université ni ville. Avec un deuxième établissement, deux licences du même nom devenaient impossibles à distinguer.",
          "Nous avons créé une hiérarchie à dix niveaux, de la région jusqu'aux documents, et remplacé FAISS par Qdrant, une base vectorielle qui sait filtrer sur ces niveaux avant de chercher.",
        ],
        diagram: 'goelan-structure',
      },
      {
        label: 'Pipeline',
        title: 'Une pipeline ajustée à la question',
        text: [
          "Un seul LLM faisait tout. Nous avons gardé le principe et ajouté deux étapes, utilisées seulement quand il le faut.",
          "Une question simple reçoit sa réponse tout de suite. Une question complexe prend plus de temps, mais la réponse est mieux vérifiée.",
        ],
        diagram: 'goelan-pipeline',
      },
    ],
  },
  gallery: [
    { src: asset('home.webp'), title: 'Page d’accueil', caption: 'L’entrée du chatbot sur goelan.uha.fr.' },
    { src: asset('chat.webp'), title: 'Réponse du chatbot', caption: 'Les formations d’ingénieur de l’UHA, à déplier une par une.' },
    { src: asset('learnmore-hero.webp'), title: 'Page « En savoir plus »', caption: 'Présentation publique de GOELAN sur goelan.uha.fr.' },
    { src: asset('learnmore-steps.webp'), title: 'Comment ça marche', caption: 'Le parcours proposé au lycéen, en trois étapes.' },
    { src: asset('learnmore-compare.webp'), title: 'Face aux chatbots généralistes', caption: 'Données officielles, IA spécialisée et respect de la vie privée.' },
    { src: asset('admin-structure.webp'), title: 'Admin · Université', caption: 'Gestion des villes, campus et composantes.' },
    { src: asset('admin.webp'), title: 'Admin · Formations', caption: 'Gestion des formations et de leurs parcours.' },
  ],
  results: {
    title: 'Bilan de l’année',
    stats: [
      { label: 'Niveaux de hiérarchie', value: '10' },
      { label: 'Universités prévues', value: 'UHA · UNISTRA' },
      { label: 'Base vectorielle', value: 'Qdrant' },
      { label: 'LLM selon la question', value: '1 à 3' },
    ],
    features: [
      'Interface du chat redessinée, réponses affichées en direct',
      'Outils de liste et de détail refaits, recherche web ajoutée',
      'Administration des universités, formations et utilisateurs',
      'Architecture multi-établissements, prête pour l’UNISTRA',
      'Migration de FAISS vers Qdrant, avec filtres',
      'Pipeline LLM qui s’adapte à la complexité de la question',
    ],
  },
  next: 'goelan-metrics',
}
