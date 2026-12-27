import { publicPath } from '@/lib/public-path'

const asset = (file) => publicPath(`projects/metrics/${file}`)

export const GOELAN_METRICS = {
  id: 'goelan-metrics',
  title: 'Goelan Metrics',
  tagline: 'Plateforme de supervision, de scripts et de benchmarks pour l’IA de GOELAN',
  summary:
    "Plateforme de pilotage conçue en binôme avec Maxime Gangneux, notre premier chantier : supervision de l'activité du chatbot, exécution de scripts suivie en temps réel et évaluation objective de la qualité des réponses.",
  accent: '#10b981',
  logo: publicPath('logos/goelan-metrics.webp'),
  url: 'metrics · goelan',
  cover: asset('dashboard.webp'),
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
    image: asset('conversation.webp'),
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
    image: asset('formations.webp'),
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
        image: { src: asset('dashboard.webp'), caption: 'Tableau de bord : indicateurs clés comparés à la période précédente.' },
      },
      {
        label: 'Module 2 · Scripts',
        title: 'Lancer et suivre des opérations techniques en direct',
        text: [
          "Chaque script est un dossier du catalogue avec un point d'entrée Python héritant d'un ScriptEngine, des schémas d'entrées et de sorties, des hooks et un timeout. Il peut être lancé à la demande, planifié (cron) ou enchaîné dans un workflow.",
          "L'exécution s'affiche en pipeline : étapes terminées, en cours, en attente, avec les logs filtrables par niveau et par étape, et la possibilité de mettre en pause ou d'annuler.",
        ],
        image: { src: asset('catalogue.webp'), caption: 'Catalogue des scripts : nom, description et mode de déclenchement.' },
      },
      {
        label: 'Module 3 · Workflows & benchmarks',
        title: 'Évaluer objectivement la qualité des réponses',
        text: [
          "Ce module définit des jeux de tests de référence (des questions associées à des réponses attendues) et les soumet à des scripts d'évaluation automatisés. Les résultats sont présentés sous forme de scores, avec leur évolution dans le temps.",
          "Une vue de comparaison confronte deux configurations du système : de quoi valider objectivement une modification avant de la mettre en production. Les évaluations s'enchaînent en workflows de scripts reliés en nœuds.",
        ],
        image: { src: asset('benchmark-live.webp'), caption: 'Benchmark en cours : collecte des réponses puis notation par le juge.' },
      },
      {
        label: 'Ma contribution',
        title: 'Du serveur à l’interface temps réel',
        text: [
          "La répartition avec Maxime nous a permis de couvrir chacun toutes les couches du projet. Côté serveur, je me suis concentré sur la conception de l'API, la persistance des données liées aux scripts et la synchronisation des comptes utilisateurs entre GOELAN et Goelan Metrics.",
          "Côté interface, j'ai développé le module Scripts, de l'écran de déclenchement à la visualisation des pipelines en temps réel.",
        ],
        image: { src: asset('pipeline-live.webp'), caption: 'Le module Scripts que j’ai développé : exécution suivie étape par étape, logs en temps réel.' },
      },
    ],
  },
  gallery: [
    { src: asset('dashboard.webp'), title: 'Dashboard', caption: 'Indicateurs clés et évolution des métriques sur le mois.' },
    { src: asset('conversation.webp'), title: 'Relecture d’une conversation', caption: 'Chaque requête avec les outils appelés et leur durée.' },
    { src: asset('catalogue.webp'), title: 'Catalogue de scripts', caption: 'Modes de déclenchement, dernière exécution, activité récente.' },
    { src: asset('pipeline-live.webp'), title: 'Exécution en direct', caption: 'Pipeline d’étapes et logs streamés en SSE.' },
    { src: asset('benchmark-template.webp'), title: 'Template de benchmark', caption: 'Workflow en nœuds : collecte → juge → dataset → note → graphique.' },
    { src: asset('benchmark-note.webp'), title: 'Barème & note', caption: 'Calcul d’une valeur sur le dataset et notation selon un barème.' },
    { src: asset('benchmark-graph.webp'), title: 'Verdicts du juge', caption: 'Visualisation de la répartition des verdicts du LLM juge.' },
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
  next: 'nuit-info',
}
