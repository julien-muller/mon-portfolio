import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { INTRO_DURATION, finishIntro, introPending } from '@/lib/intro'
import { SITE } from '@/data/site'

const CURTAIN = { duration: 0.85, ease: [0.76, 0, 0.24, 1] }

/** Rideau d'ouverture : le nom se remplit, puis le panneau se lève en arrondi sur l'accueil. */
export function Intro() {
  const [visible, setVisible] = useState(introPending)

  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(() => {
      finishIntro()
      setVisible(false)
    }, INTRO_DURATION * 1000)
    return () => clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div aria-hidden exit={{ y: '-115%' }} transition={CURTAIN} className="fixed inset-0 z-[80] bg-primary text-primary-foreground">
          <motion.div
            exit={{ scaleY: 0 }}
            transition={CURTAIN}
            className="absolute inset-x-[-10%] top-full h-[14vh] origin-top -translate-y-1/2 rounded-[50%] bg-primary"
          />
          <div className="relative flex h-full items-center justify-center px-6">
            <p className="relative font-display text-[13vw] leading-none font-bold tracking-tight whitespace-nowrap sm:text-[9vw]">
              <span className="opacity-25">{SITE.name}</span>
              <motion.span
                initial={{ clipPath: 'inset(-10% 100% -10% 0)' }}
                animate={{ clipPath: 'inset(-10% 0% -10% 0)' }}
                transition={{ duration: INTRO_DURATION - 0.15, ease: [0.65, 0, 0.35, 1] }}
                className="absolute inset-0"
              >
                {SITE.name}
              </motion.span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
