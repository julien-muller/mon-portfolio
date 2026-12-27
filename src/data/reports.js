import { publicPath } from '@/lib/public-path'

/**
 * Rapports d'alternance.
 * Pour publier un nouveau rapport : déposer le PDF (et une couverture .webp) dans /public/rapports,
 * renseigner `pdf` / `cover` / `pages`, puis passer `status` à 'published'.
 */
const SCHOOL = 'UHA 4.0 — Licence Pro Métiers de l’informatique'
const ORGANISATION = 'Service ÉLAN — Université de Haute-Alsace'

export const REPORTS = [
  {
    id: 'alternance-2025-2026',
    year: '2025 — 2026',
    level: '2e année UHA 4.0 · 1re année d’alternance',
    status: 'published',
    title: "Extension de l'architecture RAG et développement d'une plateforme de supervision pour le chatbot GOELAN",
    organisation: ORGANISATION,
    school: SCHOOL,
    pdf: publicPath('rapports/rapport-alternance-2025-2026.pdf'),
    cover: publicPath('rapports/rapport-alternance-2025-2026.webp'),
    pages: 25,
    summary:
      "Comment faire évoluer GOELAN, dans son architecture comme dans ses outils de pilotage, pour un déploiement élargi à plusieurs établissements dans le cadre de Parcoursup 2026 ? Le rapport présente le service ÉLAN, le chatbot existant et ses limites, puis les deux réalisations de l'année : la plateforme Goelan Metrics et la refonte de l'architecture RAG.",
    keywords: ['RAG', 'LLM', 'Base vectorielle', 'Qdrant', 'Supervision applicative', 'Chatbot d’orientation'],
    chapters: [
      'Le service ÉLAN, organisme d’accueil',
      'GOELAN : du chatbot existant au projet d’élargissement',
      'Goelan Metrics — plateforme de supervision et de métriques',
      'Refonte de l’architecture RAG : hiérarchie à 10 niveaux et Qdrant',
      'Annexes : supervision, scripts, payload Qdrant, technologies',
    ],
    projects: ['goelan', 'goelan-metrics'],
  },
  {
    id: 'alternance-2026-2027',
    year: '2026 — 2027',
    level: '3e année UHA 4.0 · 2e année d’alternance',
    status: 'upcoming',
    title: 'Rapport de 3e année',
    organisation: ORGANISATION,
    school: SCHOOL,
    pdf: null,
    cover: null,
    summary:
      "Deuxième année d'alternance sur GOELAN : intégration des données de l'UHA et de l'UNISTRA dans la nouvelle architecture, mise en production pour Parcoursup 2026 et évolutions du chatbot. Le rapport sera publié ici à la fin de l'année.",
    keywords: ['Parcoursup 2026', 'Mise en production', 'Benchmarks IA', 'UNISTRA'],
    chapters: [],
    projects: ['goelan', 'goelan-metrics'],
  },
]

export const isPublished = (report) => report?.status === 'published'

/** Rapport consultable (publié) ; `undefined` sinon. */
export const getPublishedReport = (id) => REPORTS.find((r) => r.id === id && isPublished(r))

/** Dernier rapport publié, mis en avant sur l'accueil. */
export const LATEST_REPORT = REPORTS.filter(isPublished).at(-1)
