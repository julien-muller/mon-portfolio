import { useCallback, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'theme'

const subscribe = (cb) => {
  const observer = new MutationObserver(cb)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}
const getSnapshot = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

/** Thème clair/sombre — la classe `dark` sur <html> est la source de vérité. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => 'light')

  const setTheme = useCallback((next) => {
    document.documentElement.classList.toggle('dark', next === 'dark')
    localStorage.setItem(STORAGE_KEY, next)
  }, [])

  const toggleTheme = useCallback(() => setTheme(getSnapshot() === 'dark' ? 'light' : 'dark'), [setTheme])

  return { theme, setTheme, toggleTheme }
}
