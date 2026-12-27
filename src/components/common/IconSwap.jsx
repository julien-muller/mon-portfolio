import { AnimatePresence, motion } from 'motion/react'

const HIDDEN = { opacity: 0, scale: 0.5, filter: 'blur(2px)' }
const TRANSITION = { duration: 0.15, ease: [0.16, 1, 0.3, 1] }

/** Remplace une icône par une autre en fondu. `id` : change quand l'icône change. */
export function IconSwap({ id, children }) {
  return (
    <span className="relative inline-flex">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={id}
          className="inline-flex"
          initial={HIDDEN}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', transition: TRANSITION }}
          exit={{ ...HIDDEN, transition: TRANSITION }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
