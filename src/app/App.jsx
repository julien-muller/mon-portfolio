import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import { TooltipProvider } from '@animate-ui/react/primitives/tooltip'

import { Toaster } from '@/components/ui/sonner'
import { Intro } from '@/components/common/Intro'
import { SitePointer } from '@/components/common/SitePointer'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { QuickDock } from '@/components/layout/QuickDock'
import { usePauseOffscreen } from '@/hooks/use-pause-offscreen'
import { getPage } from '@/data/seo'
import Home from '@/pages/Home'

const loadProjectPage = () => import('@/pages/ProjectPage')
const loadReportPage = () => import('@/pages/ReportPage')
const ProjectPage = lazy(loadProjectPage)
const ReportPage = lazy(loadReportPage)

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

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

/** Précharge les pages pendant l'intro : la transition ne révèle jamais une page vide. */
function usePreloadPages() {
  useEffect(() => {
    loadProjectPage()
    loadReportPage()
  }, [])
}

export default function App() {
  const { pathname } = useLocation()
  // la page est montée au lever de l'intro : ses animations d'entrée ne jouent pas derrière
  const [ready, setReady] = useState(reducedMotion)
  const reveal = useCallback(() => setReady(true), [])
  usePreloadPages()
  useEffect(() => {
    document.title = getPage(pathname).title
  }, [pathname])
  usePauseOffscreen(ready)

  return (
    <>
      {!reducedMotion && <Intro onReveal={reveal} />}
      <SitePointer />
      {ready && (
        <TooltipProvider openDelay={200}>
          <ScrollManager />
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
        </TooltipProvider>
      )}
      <Toaster position="bottom-right" />
    </>
  )
}
