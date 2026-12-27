import { OTHER_PROJECTS, PROJECTS } from './projects'

export const SKILL_GROUPS = [
  { id: 'frontend', label: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML / CSS'] },
  { id: 'backend', label: 'Backend', items: ['Python', 'FastAPI', 'PHP', 'Symfony', 'SQL', 'C'] },
  { id: 'data', label: 'Données & IA', items: ['PostgreSQL', 'MySQL', 'SQLAlchemy', 'LangChain', 'RAG', 'Mistral AI'] },
  { id: 'tools', label: 'Outils', items: ['Git', 'Docker', 'Jira', 'Confluence', 'WordPress', 'MQTT'] },
]

/** Noms différents entre la liste des compétences et les fiches projet. */
const ALIASES = { 'Tailwind CSS': 'Tailwind' }
const MAX_NAMES = 3

/** « Goelan, Kidslab » : les projets dont la fiche cite cette compétence, ou `null`. */
export function projectsUsing(skill) {
  const names = [...PROJECTS, ...OTHER_PROJECTS]
    .filter(({ stack }) => stack.includes(skill) || stack.includes(ALIASES[skill]))
    .map(({ title }) => title)
  if (!names.length) return null
  const rest = names.length - MAX_NAMES
  return names.slice(0, MAX_NAMES).join(', ') + (rest > 0 ? ` et ${rest} autre${rest > 1 ? 's' : ''}` : '')
}
