import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import { Toaster } from '@/components/ui/sonner'
import { Intro } from '@/components/common/Intro'
import { SitePointer } from '@/components/common/SitePointer'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { QuickDock } from '@/components/layout/QuickDock'
import Home from '@/pages/Home'

const loadProjectPage = () => import('@/pages/ProjectPage')
const loadReportPage = () => import('@/pages/ReportPage')
const ProjectPage = lazy(loadProjectPage)
const ReportPage = lazy(loadReportPage)

/** Gère le scroll entre routes : ancre (#section) ou retour en haut, sans défilement visible au changement de page. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  const previousPath = useRef(pathname)

  useLayoutEffect(() => {
    const pageChanged = previousPath.current !== pathname
    previousPath.current = pathname
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
    else if (pageChanged) document.querySelector(hash)?.scrollIntoView({ behavior: 'instant' })
  }, [pathname, hash])

  useEffect(() => {
    if (!hash) return
    // la page a pu bouger pendant son montage : on se recale
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 60)
    return () => clearTimeout(t)
  }, [pathname, hash])
  return null
}

/** Sur une page projet, tout le site prend la couleur du projet (voir `data-project` dans index.css). */
function useProjectColor(pathname) {
  const id = pathname.match(/^\/projets\/([\w-]+)/)?.[1]
  useLayoutEffect(() => {
    if (!id) return
    document.documentElement.dataset.project = id
    return () => {
      delete document.documentElement.dataset.project
    }
  }, [id])
}

/** Précharge les pages en tâche de fond : la transition ne révèle jamais une page vide. */
function usePreloadPages() {
  useEffect(() => {
    const timer = setTimeout(() => {
      loadProjectPage()
      loadReportPage()
    }, 1500)
    return () => clearTimeout(timer)
  }, [])
}

export default function App() {
  const { pathname } = useLocation()
  useProjectColor(pathname)
  usePreloadPages()

  return (
    <>
      <ScrollManager />
      <Intro />
      <SitePointer />
      <ScrollProgress className="top-0 z-[60] h-0.5 bg-none bg-primary" />
      <Navbar />
      <main className="w-full bg-background text-foreground">
        <Suspense fallback={<div className="min-h-svh" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projets/:id" element={<ProjectPage key={pathname} />} />
            <Route path="/rapports/:id" element={<ReportPage key={pathname} />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <QuickDock />
      <Toaster position="bottom-right" />
    </>
  )
}
