import { ZOBY_ZOMBS } from './zoby-zombs'

const img = (project, file) => `/projects/${project}/${file}`

export const PROJECTS = [
  {
    id: 'goelan',
    title: 'Goelan',
    tagline: "Chatbot IA d'orientation post-bac de l'Université de Haute-Alsace",
    summary:
      "Agent conversationnel qui aide les lycéens à choisir leur formation. Avec Maxime Gangneux, nous l'avons préparé à couvrir plusieurs universités pour Parcoursup 2026 : refonte de l'architecture RAG, migration vers Qdrant et pipeline LLM adaptative.",
    accent: '#2563eb',
    url: 'goelan.uha.fr',
    cover: img('goelan', 'home.webp'),
    video: img('goelan', 'demo-chat.webm'),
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
      image: img('goelan', 'chat.webp'),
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
      image: img('goelan', 'problem.png'),
      needs: [
        'Des données rangées à plat : deux formations homonymes de deux universités deviennent indistinguables',
        'Des vecteurs stockés en fichiers (FAISS) : pas de filtrage, des performances qui se dégradent avec le volume',
        'Aucun outil de pilotage pour suivre l’activité et la qualité des réponses',
      ],
    },
    story: {
      eyebrow: 'Ma première année d’alternance',
      title: 'Préparer GOELAN au multi-établissements.',
      description:
        "Réalisé en binôme avec Maxime Gangneux, sous le pilotage d'Elias et l'expertise scientifique d'Ali El Hadi Ismail Fawaz.",
      chapters: [
        {
          label: 'Prise en main',
          title: 'Comprendre GOELAN en le reconstruisant',
          text: [
            "La passation avec Théo et Elias a commencé par des exercices pratiques : manipuler l'API Mistral, monter un pipeline RAG avec LangChain et concevoir un agent capable d'enchaîner des outils. Bref, reconstruire un mini-GOELAN pour comprendre ses choix d'architecture de l'intérieur.",
            "En étudiant le projet, un manque est apparu tout de suite : aucun outil pour suivre l'activité du chatbot. C'est devenu notre premier chantier, Goelan Metrics, avant même la refonte du RAG.",
          ],
          figure: { src: img('goelan', 'fig-pipeline-v1.webp'), caption: 'Pipeline de traitement d’une requête dans la version initiale.' },
        },
        {
          label: 'Le constat',
          title: 'Une v1 solide, pensée pour un seul établissement',
          text: [
            "La première version reposait sur trois outils : le détail d'une formation, le listing de formations et un outil généraliste de repli. Les documents étaient vectorisés et rangés sur le serveur dans une arborescence classée uniquement par intitulé de formation.",
            "Cette structure ne porte aucune information géographique ou institutionnelle. Impossible de distinguer deux « BUT Informatique » de deux universités, ou de filtrer « toutes les licences de l'UNISTRA » sans parcourir tout le corpus.",
          ],
          figure: { src: img('goelan', 'fig-structure-v1.webp'), caption: 'Structure initiale : à plat, sans contexte institutionnel.' },
        },
        {
          label: 'Refonte RAG · Structure',
          title: 'Une hiérarchie à dix niveaux',
          text: [
            "Nous avons défini une structure qui reflète la réalité géographique et institutionnelle : région, université, ville, campus, composante, domaine, formation, niveau, parcours, puis le vectorstore qui contient les données.",
            "Le contexte est désormais porté par la structure elle-même, et non plus par des conventions de nommage fragiles : deux formations homonymes restent distinctes, et une recherche peut cibler précisément une partie du corpus.",
          ],
          figure: { src: img('goelan', 'fig-structure-v2.webp'), caption: 'Nouvelle hiérarchie, illustrée pour l’UHA et l’UNISTRA.' },
        },
        {
          label: 'Ma contribution',
          title: 'Une administration repensée autour de cette structure',
          text: [
            "C'est l'essentiel de ma part sur ce chantier : ajout des champs de contexte institutionnel (région, université, campus, composante, domaine) dans la base SQL, et refonte complète de l'interface d'administration pour les renseigner à l'ajout ou à la modification d'une formation.",
            "Les administrateurs gèrent ainsi l'arbre villes → campus → composantes de chaque université directement depuis l'interface.",
          ],
          image: { src: img('goelan', 'admin-structure.webp'), caption: 'Administration : structure d’une université (villes, campus, composantes).' },
        },
        {
          label: 'Qdrant & pipeline',
          title: 'Filtrer avant de chercher, et n’appeler que les LLM utiles',
          text: [
            "Le stockage vectoriel est passé de FAISS à Qdrant, qui stocke vecteurs et métadonnées ensemble avec un filtrage natif. Pour une question sur Mulhouse, le LLM transmet un filtre de ville et Qdrant réduit le corpus avant la recherche sémantique : plus précis et plus rapide. L'outil de listage, lui, interroge directement la base SQL.",
            "La pipeline est devenue adaptative : un premier LLM répond directement ou lance des outils, un deuxième synthétise et peut relancer des outils, et un troisième n'intervient que dans ce cas pour consolider la réponse. Les requêtes simples restent rapides, les complexes gagnent en qualité.",
          ],
          figure: { src: img('goelan', 'fig-llm-pipeline.webp'), caption: 'Arbre de décision de la pipeline LLM adaptative.', narrow: true },
        },
      ],
    },
    gallery: [
      { src: img('goelan', 'home.webp'), title: "Page d'accueil", caption: 'L’entrée du chatbot sur goelan.uha.fr.' },
      { src: img('goelan', 'chat.webp'), title: 'Réponse du chatbot', caption: 'L’outil Catalogue liste les formations d’ingénieur de l’UHA.' },
      { src: img('goelan', 'learnmore-hero.webp'), title: 'Page « En savoir plus »', caption: 'Présentation publique de GOELAN sur goelan.uha.fr.' },
      { src: img('goelan', 'learnmore-steps.webp'), title: 'Comment ça marche', caption: 'Le parcours proposé au lycéen, en trois étapes.' },
      { src: img('goelan', 'learnmore-compare.webp'), title: 'Face aux chatbots généralistes', caption: 'Données officielles, IA spécialisée et respect de la vie privée.' },
      { src: img('goelan', 'admin-structure.webp'), title: 'Admin · Université', caption: 'Gestion de la hiérarchie villes, campus et composantes.' },
      { src: img('goelan', 'admin.png'), title: 'Admin · Formations', caption: 'Gestion des formations et de la base de connaissances.' },
    ],
    results: {
      title: 'Bilan de l’année',
      stats: [
        { label: 'Niveaux de hiérarchie', value: '10' },
        { label: 'Universités visées', value: 'UHA · UNISTRA' },
        { label: 'Base vectorielle', value: 'Qdrant' },
        { label: 'LLM mobilisés', value: '1 à 3' },
      ],
      features: [
        'Structure de données hiérarchique, multi-établissements',
        'Migration FAISS → Qdrant avec filtrage institutionnel natif',
        'Outils adaptés : filtres de métadonnées, listage via SQL',
        'Pipeline LLM adaptative selon la complexité de la requête',
        'Administration refaite pour gérer la structure des universités',
        'Suite : intégrer et tester les données UHA + UNISTRA avant Parcoursup 2026',
      ],
    },
    next: 'goelan-metrics',
  },
  {
    id: 'goelan-metrics',
    title: 'Goelan Metrics',
    tagline: 'Plateforme de supervision, de scripts et de benchmarks pour l’IA de GOELAN',
    summary:
      "Plateforme de pilotage conçue en binôme avec Maxime Gangneux, notre premier chantier : supervision de l'activité du chatbot, exécution de scripts suivie en temps réel et évaluation objective de la qualité des réponses.",
    accent: '#f97316',
    url: 'metrics · goelan',
    cover: img('metrics', 'dashboard.webp'),
    video: null,
    stack: ['React', 'TypeScript', 'React Flow', 'Tailwind', 'FastAPI', 'SQLAlchemy', 'SSE', 'APScheduler', 'MySQL', 'Docker'],
    context: {
      role: 'Co-concepteur & développeur full-stack',
      company: 'NCU ÉLAN — Université de Haute-Alsace',
      period: 'Févr. — déc. 2026',
      team: 'Binôme avec Maxime Gangneux',
    },
    report: 'alternance-2025-2026',
    presentation: {
      description:
        "Goelan Metrics est né pendant ma prise en main du projet : GOELAN allait affronter des milliers de lycéens pour Parcoursup, mais personne ne pouvait voir ce qui se passait. Combien de conversations ? Quels outils sont appelés ? Combien de temps pour répondre ? Les réponses sont-elles bonnes ? La plateforme rassemble ces réponses dans une seule interface.",
      image: img('metrics', 'conversation.webp'),
      highlights: [
        'Supervision : indicateurs clés, tendances et relecture des conversations',
        'Scripts : catalogue, déclenchement manuel, planifié ou en workflow',
        'Suivi des exécutions en temps réel via Server-Sent Events',
        'Benchmark IA : jeux de tests de référence et comparaison de configurations',
        'Premier chantier de l’alternance, avant la refonte RAG',
      ],
    },
    problem: {
      title: 'Piloter une IA en production',
      description:
        "Sans outil de pilotage, impossible de détecter un problème, de repérer les questions mal traitées ou de prouver qu'une modification améliore vraiment le chatbot. Il fallait aussi donner aux administrateurs un moyen sûr de lancer les opérations techniques — ingestion de données, synchronisations — sans passer par un terminal.",
      image: img('metrics', 'formations.webp'),
      needs: [
        'Mesurer l’activité sans dupliquer les données de GOELAN',
        'Rejouer et analyser une conversation, outil par outil',
        'Exécuter des scripts sensibles avec droits, historique et logs',
        'Comparer objectivement deux versions du système avant mise en prod',
      ],
    },
    story: {
      eyebrow: 'Architecture & modules',
      title: 'Trois modules, une source de vérité.',
      description:
        "Metrics lit directement la base de GOELAN pour l'analyse, et garde sa propre base pour les scripts, workflows et benchmarks.",
      chapters: [
        {
          label: 'Architecture',
          title: 'Séparer les responsabilités entre les deux systèmes',
          text: [
            "Pour l'analyse, Metrics interroge la base de GOELAN sans rien copier : GOELAN reste la seule source de vérité. Pour les scripts, Metrics possède sa propre base MySQL et en assure la persistance.",
            "Les deux systèmes communiquent par Server-Sent Events : GOELAN pousse l'état des exécutions au fil de l'eau et l'interface se met à jour instantanément. Les comptes utilisateurs sont synchronisés entre les deux plateformes.",
          ],
          diagram: 'metrics-architecture',
        },
        {
          label: 'Module 1 · Supervision',
          title: 'Comprendre l’activité du chatbot',
          text: [
            "Le tableau de bord affiche requêtes, temps de réponse moyen, satisfaction et utilisateurs uniques, comparés à la période précédente, avec des courbes filtrables par thème (performance, engagement, qualité, activité).",
            "Un onglet recense les formations les plus proposées par GOELAN, un autre permet de relire chaque conversation avec son horodatage, sa durée et les outils déclenchés.",
          ],
          image: { src: img('metrics', 'dashboard.webp'), caption: 'Tableau de bord : indicateurs clés comparés à la période précédente.' },
        },
        {
          label: 'Module 2 · Scripts',
          title: 'Lancer et suivre des opérations techniques en direct',
          text: [
            "Chaque script est un dossier du catalogue avec un point d'entrée Python héritant d'un ScriptEngine, des schémas d'entrées et de sorties, des hooks et un timeout. Il peut être lancé à la demande, planifié (cron) ou enchaîné dans un workflow.",
            "L'exécution s'affiche en pipeline : étapes terminées, en cours, en attente, avec les logs filtrables par niveau et par étape, et la possibilité de mettre en pause ou d'annuler.",
          ],
          image: { src: img('metrics', 'catalogue.webp'), caption: 'Catalogue des scripts : nom, description et mode de déclenchement.' },
        },
        {
          label: 'Module 3 · Workflows & benchmarks',
          title: 'Évaluer objectivement la qualité des réponses',
          text: [
            "Ce module définit des jeux de tests de référence (des questions associées à des réponses attendues) et les soumet à des scripts d'évaluation automatisés. Les résultats sont présentés sous forme de scores, avec leur évolution dans le temps.",
            "Une vue de comparaison confronte deux configurations du système : de quoi valider objectivement une modification avant de la mettre en production. Les évaluations s'enchaînent en workflows de scripts reliés en nœuds.",
          ],
          image: { src: img('metrics', 'benchmark-live.webp'), caption: 'Benchmark en cours : collecte des réponses puis notation par le juge.' },
        },
        {
          label: 'Ma contribution',
          title: 'Du serveur à l’interface temps réel',
          text: [
            "La répartition avec Maxime nous a permis de couvrir chacun toutes les couches du projet. Côté serveur, je me suis concentré sur la conception de l'API, la persistance des données liées aux scripts et la synchronisation des comptes utilisateurs entre GOELAN et Goelan Metrics.",
            "Côté interface, j'ai développé le module Scripts, de l'écran de déclenchement à la visualisation des pipelines en temps réel.",
          ],
          image: { src: img('metrics', 'pipeline-live.webp'), caption: 'Le module Scripts que j’ai développé : exécution suivie étape par étape, logs en temps réel.' },
        },
      ],
    },
    gallery: [
      { src: img('metrics', 'dashboard.webp'), title: 'Dashboard', caption: 'Indicateurs clés et évolution des métriques sur le mois.' },
      { src: img('metrics', 'conversation.webp'), title: 'Relecture d’une conversation', caption: 'Chaque requête avec les outils appelés et leur durée.' },
      { src: img('metrics', 'catalogue.webp'), title: 'Catalogue de scripts', caption: 'Modes de déclenchement, dernière exécution, activité récente.' },
      { src: img('metrics', 'pipeline-live.webp'), title: 'Exécution en direct', caption: 'Pipeline d’étapes et logs streamés en SSE.' },
      { src: img('metrics', 'benchmark-template.webp'), title: 'Template de benchmark', caption: 'Workflow en nœuds : collecte → juge → dataset → note → graphique.' },
      { src: img('metrics', 'benchmark-note.webp'), title: 'Barème & note', caption: 'Calcul d’une valeur sur le dataset et notation selon un barème.' },
      { src: img('metrics', 'benchmark-graph.webp'), title: 'Verdicts du juge', caption: 'Visualisation de la répartition des verdicts du LLM juge.' },
    ],
    results: {
      title: 'Bilan',
      stats: [
        { label: 'Modules', value: '3' },
        { label: 'Équipe', value: 'Binôme' },
        { label: 'Suivi', value: 'Temps réel · SSE' },
        { label: 'Données dupliquées', value: '0' },
      ],
      features: [
        'Tableau de bord avec comparaison à la période précédente',
        'Relecture détaillée des conversations et des outils appelés',
        'Scripts manuels, planifiés (cron) ou enchaînés en workflow',
        'Logs en temps réel, pause et annulation des exécutions',
        'Benchmark IA : jeux de tests, scores et comparaison de configurations',
        'Comptes utilisateurs synchronisés avec GOELAN',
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
    url: 'kidslab.uha.fr',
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
  ZOBY_ZOMBS,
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
