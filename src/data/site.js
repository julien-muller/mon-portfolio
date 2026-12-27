import { publicPath } from '@/lib/public-path'

export const SITE = {
  name: 'Julien Muller',
  role: 'Développeur Full-Stack',
  status: 'En recherche d’alternance · Master 2027',
  location: 'Mulhouse, France',
  email: 'mullerjulien995@gmail.com',
  phone: '07 67 31 69 21',
  github: 'https://github.com/julien-muller',
  // `null` : le lien ou l'image n'est pas affiché. À remplir dès que c'est prêt.
  linkedin: null, // ex. 'https://www.linkedin.com/in/…'
  cv: publicPath('cv.pdf'),
  photo: publicPath('photo.webp'),
}

export const NAV_LINKS = [
  { label: 'Accueil', id: 'home' },
  { label: 'À propos', id: 'about' },
  { label: 'Projets', id: 'projects' },
  { label: 'Rapports', id: 'reports' },
  { label: 'Parcours', id: 'journey' },
  { label: 'Contact', id: 'contact' },
]
