import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'

import { Toaster } from '@/components/ui/sonner'
import { CustomCursor } from '@/components/common/CustomCursor'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { QuickDock } from '@/components/layout/QuickDock'
import Home from '@/pages/Home'
const ProjectPage = lazy(() => import('@/pages/ProjectPage'))
const ReportPage = lazy(() => import('@/pages/ReportPage'))

/** Gère le scroll entre routes : ancre (#section) ou retour en haut. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // laisse le temps à la page de se monter
      const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  return (
    <>
      <ScrollManager />
      <CustomCursor />
      <ScrollProgress className="top-0 z-[60] h-0.5 bg-none bg-primary" />
      <Navbar />
      <main className="w-full bg-background text-foreground">
        <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projets/:id" element={<Suspense fallback={<div className="min-h-svh" />}><ProjectPage /></Suspense>} />
          <Route path="/rapports/:id" element={<Suspense fallback={<div className="min-h-svh" />}><ReportPage /></Suspense>} />
          <Route path="*" element={<Home />} />
        </Routes>
        </motion.div>
      </main>
      <Footer />
      <QuickDock />
      <Toaster position="bottom-right" />
    </>
  )
}
