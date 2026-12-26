const asset = (file) => `/projects/goelan/${file}`

export const GOELAN = {
  id: 'goelan',
  title: 'Goelan',
  tagline: "Le chatbot IA qui aide les lycéens à choisir leur formation à l'Université de Haute-Alsace.",
  summary:
    "Un agent conversationnel pour l'orientation post-bac. En binôme avec Maxime Gangneux, nous l'avons préparé à couvrir plusieurs universités : refonte de l'architecture RAG, migration vers Qdrant et pipeline LLM adaptative.",
  url: 'goelan.uha.fr',
  cover: asset('chat.webp'),
  stack: ['React', 'Python', 'FastAPI', 'LangChain', 'Mistral AI', 'Qdrant', 'MySQL', 'WebSocket', 'Docker'],
  context: {
    role: 'Développeur IA en alternance',
    company: 'NCU ÉLAN, Université de Haute-Alsace',
    period: 'Depuis sept. 2025',
    team: 'Binôme avec Maxime Gangneux',
  },
  report: 'alternance-2025-2026',
  next: 'goelan-metrics',

  media: { demo: asset('demo-chat.webm'), poster: asset('home.webp') },

  intro:
    "GOELAN ne répond pas « de mémoire ». Un LLM choisit l'outil adapté à la question, va chercher les passages utiles dans les documents officiels, puis rédige une réponse affichée en temps réel.",

  journey: {
    title: 'Ce qui se passe quand on pose une question',
    question: 'Quelles formations d’ingénieur à Mulhouse ?',
    steps: [
      { id: 'question', title: 'La question arrive', text: 'Le lycéen écrit comme il parle. Son message part au serveur par WebSocket.' },
      { id: 'tool', title: 'Le LLM choisit un outil', text: 'Un premier modèle Mistral décide : répondre directement, ou appeler l’outil adapté à la demande.' },
      { id: 'filter', title: 'La recherche est ciblée', text: 'Le LLM transmet un filtre de ville. Qdrant réduit le corpus avant la recherche sémantique : plus précis et plus rapide.' },
      { id: 'answer', title: 'La réponse s’écrit en direct', text: 'Un deuxième LLM synthétise. S’il manque une information, il relance des outils et un troisième consolide la réponse.' },
    ],
  },

  structure: {
    title: 'D’une université à plusieurs',
    text: [
      "La première version rangeait les documents par intitulé de formation. Impossible de distinguer deux « BUT Informatique » de deux universités, ou de filtrer « toutes les licences de l'UNISTRA » sans parcourir tout le corpus.",
      'Nous avons défini une hiérarchie à dix niveaux qui reflète la réalité du terrain. Le contexte est porté par la structure elle-même, et non plus par des conventions de nommage fragiles.',
    ],
    levels: ['Région', 'Université', 'Ville', 'Campus', 'Composante', 'Domaine', 'Formation', 'Niveau', 'Parcours', 'Données'],
    before: { src: asset('fig-structure-v1.webp'), caption: 'Avant : tout à plat, sans contexte institutionnel.' },
    after: { src: asset('fig-structure-v2.webp'), caption: 'Après : la hiérarchie, illustrée pour l’UHA et l’UNISTRA.' },
  },

  contribution: {
    title: 'Ma part : l’administration',
    text: [
      "J'ai ajouté les champs de contexte institutionnel dans la base SQL et refait complètement l'interface d'administration pour les renseigner à chaque ajout ou modification de formation.",
      "Les administrateurs gèrent maintenant l'arbre villes, campus et composantes de chaque université directement depuis l'interface.",
    ],
    shot: { src: asset('admin-structure.webp'), caption: 'La structure d’une université, éditable en direct.' },
  },

  pipeline: {
    title: 'Seulement les LLM utiles',
    text: [
      'Le stockage vectoriel est passé de FAISS à Qdrant, qui garde vecteurs et métadonnées ensemble avec un filtrage natif. Pour lister des formations, l’outil interroge directement la base SQL.',
      'La pipeline s’adapte à la question. Une demande simple se règle avec un seul modèle et reste rapide. Une demande complexe en mobilise jusqu’à trois.',
    ],
    figure: { src: asset('fig-llm-pipeline.webp'), caption: 'L’arbre de décision de la pipeline.' },
  },

  gallery: {
    title: 'Côté lycéen',
    shots: [
      { src: asset('chat.webp'), title: 'Une réponse complète', note: 'L’outil Catalogue liste les formations d’ingénieur.' },
      { src: asset('learnmore-hero.webp'), title: 'La page de présentation' },
      { src: asset('learnmore-steps.webp'), title: 'Le parcours en trois étapes' },
      { src: asset('learnmore-compare.webp'), title: 'Face aux chatbots généralistes' },
    ],
  },
}
