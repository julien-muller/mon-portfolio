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
