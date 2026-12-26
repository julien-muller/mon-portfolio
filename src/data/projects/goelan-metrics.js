const asset = (file) => `/projects/metrics/${file}`

export const GOELAN_METRICS = {
  id: 'goelan-metrics',
  title: 'Goelan Metrics',
  tagline: 'La tour de contrôle du chatbot GOELAN : activité, scripts et qualité des réponses.',
  summary:
    "Notre premier chantier d'alternance, conçu en binôme avec Maxime Gangneux : superviser l'activité du chatbot, lancer des scripts suivis en temps réel et évaluer objectivement la qualité des réponses.",
  url: 'metrics · goelan',
  cover: asset('dashboard.webp'),
  stack: ['React', 'TypeScript', 'React Flow', 'Tailwind', 'FastAPI', 'SQLAlchemy', 'SSE', 'APScheduler', 'MySQL', 'Docker'],
  context: {
    role: 'Co-concepteur et développeur full-stack',
    company: 'NCU ÉLAN, Université de Haute-Alsace',
    period: 'Févr. — déc. 2026',
    team: 'Binôme avec Maxime Gangneux',
  },
  report: 'alternance-2025-2026',
  next: 'nuit-info',

  questions: {
    lead: 'GOELAN allait accueillir des milliers de lycéens pour Parcoursup, et personne ne pouvait répondre à ces questions.',
    items: ['Combien de conversations ?', 'Quels outils sont appelés ?', 'Combien de temps pour répondre ?', 'Les réponses sont-elles bonnes ?'],
  },

  modules: {
    title: 'Trois modules, une interface',
    items: [
      {
        id: 'supervision',
        name: 'Supervision',
        text: "Requêtes, temps de réponse, satisfaction et utilisateurs uniques, comparés à la période précédente. Chaque conversation peut être relue avec les outils qu'elle a déclenchés.",
        shots: [
          { src: asset('dashboard.webp'), caption: 'Tableau de bord' },
          { src: asset('conversation.webp'), caption: 'Relecture d’une conversation' },
          { src: asset('formations.webp'), caption: 'Formations les plus proposées' },
        ],
      },
      {
        id: 'scripts',
        name: 'Scripts',
        text: 'Ingestion, synchronisation, tests : chaque script se lance à la demande, se planifie ou s’enchaîne dans un workflow. L’exécution se suit étape par étape, avec pause et annulation.',
        shots: [
          { src: asset('pipeline-live.webp'), caption: 'Exécution en direct' },
          { src: asset('catalogue.webp'), caption: 'Catalogue des scripts' },
        ],
      },
      {
        id: 'benchmarks',
        name: 'Benchmarks',
        text: 'Des questions de référence, des réponses attendues et un LLM juge qui note. On compare deux configurations avant de mettre en production, au lieu de se fier à une impression.',
        shots: [
          { src: asset('benchmark-template.webp'), caption: 'Le workflow en nœuds' },
          { src: asset('benchmark-live.webp'), caption: 'Benchmark en cours' },
          { src: asset('benchmark-note.webp'), caption: 'Barème et note' },
          { src: asset('benchmark-graph.webp'), caption: 'Verdicts du juge' },
        ],
      },
    ],
  },

  run: {
    title: 'Un benchmark, étape par étape',
    text: "GOELAN pousse l'état de chaque étape par Server-Sent Events et l'interface se met à jour aussitôt, sans rechargement.",
    steps: [
      { name: 'collect_goelan_responses', label: 'Collecte des réponses' },
      { name: 'judge_goelan_responses', label: 'Notation par le juge' },
      { name: 'dataset', label: 'Mise en tableau' },
      { name: 'note', label: 'Calcul de la note' },
      { name: 'graphique', label: 'Verdicts en graphique' },
    ],
  },

  architecture: {
    title: 'Une seule source de vérité',
    text: "Metrics lit la base de GOELAN sans rien copier. Il ne garde dans sa propre base que ce qui lui appartient : scripts, exécutions, workflows et benchmarks. Les comptes utilisateurs sont synchronisés entre les deux.",
  },

  contribution: {
    title: 'Ma part : du serveur au temps réel',
    text: [
      "Côté serveur, je me suis concentré sur la conception de l'API, la persistance des données liées aux scripts et la synchronisation des comptes entre GOELAN et Metrics.",
      "Côté interface, j'ai développé le module Scripts, de l'écran de déclenchement à la visualisation des pipelines en direct.",
    ],
    shot: { src: asset('pipeline-live.webp'), caption: 'Le module Scripts : étapes, logs et progression en temps réel.' },
  },
}
