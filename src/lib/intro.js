/** L'intro ne joue qu'à la première ouverture de l'accueil dans la session. */
const KEY = 'intro-vue'
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const INTRO_DURATION = 1.15

let pending = window.location.pathname === '/' && !window.location.hash && !reduced && !sessionStorage.getItem(KEY)

export const introPending = () => pending

export function finishIntro() {
  pending = false
  sessionStorage.setItem(KEY, '1')
}
