import { PROJECTS } from './projects'
import { REPORTS, isPublished } from './reports'
import { SITE } from './site'

const SUFFIX = SITE.name

/** Pages connues des moteurs de recherche. `path` : adresse dans le site, sans la base. */
export const PAGES = [
  {
    path: '/',
    title: `${SITE.name} — ${SITE.role} à Mulhouse`,
    description:
      'Portfolio de Julien Muller, développeur full-stack à Mulhouse (React, Python, FastAPI, IA), en recherche d’alternance pour un Master en 2027.',
  },
  ...PROJECTS.map((project) => ({
    path: `/projets/${project.id}`,
    title: `${project.title} — ${SUFFIX}`,
    description: project.summary,
  })),
  ...REPORTS.filter(isPublished).map((report) => ({
    path: `/rapports/${report.id}`,
    title: `Rapport d’alternance ${report.year} — ${SUFFIX}`,
    description: report.title,
  })),
]

export const getPage = (path) => PAGES.find((page) => page.path === path) ?? PAGES[0]

/** Fiche « personne » lue par Google (schema.org). */
export const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  jobTitle: SITE.role,
  address: { '@type': 'PostalAddress', addressLocality: 'Mulhouse', addressCountry: 'FR' },
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Université de Haute-Alsace' },
  knowsAbout: ['React', 'TypeScript', 'Python', 'FastAPI', 'Intelligence artificielle'],
  sameAs: [SITE.github, SITE.linkedin].filter(Boolean),
}
