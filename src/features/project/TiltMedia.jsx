import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

/** Média principal couché en perspective, qui se redresse pendant qu'on défile. */
export function TiltMedia({ children, className }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 20%'] })
  const rotateX = useTransform(scrollYProgress, [0.1, 1], [24, 0])
  const scale = useTransform(scrollYProgress, [0.1, 1], [0.9, 1])

  return (
    <div ref={ref} className={className} style={{ perspective: 1400 }}>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div style={reduced ? undefined : { rotateX, scale, transformOrigin: '50% 0%' }}>{children}</motion.div>
      </motion.div>
    </div>
  )
}
