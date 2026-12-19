import { motion, useScroll } from 'motion/react'

/** Barre de progression — scaleX piloté par une motion value, sans re-render. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary"
    />
  )
}
