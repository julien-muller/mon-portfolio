import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'
const INTERACTIVE = 'a, button, [role="button"], select, label[for], [data-cursor]'
const TEXT_FIELD = 'input, textarea'

/**
 * Curseur custom — flèche orange + tooltip dynamique (data-cursor="…").
 *
 * - Aucun re-render React : position via motion values, état via data-attributes
 *   posés directement sur le DOM.
 * - Sur un élément interactif, la flèche disparaît et le curseur natif
 *   (pointer / text) reprend la main ; le tooltip, lui, reste affiché.
 * - Pas de mix-blend-mode : il s'annule dans un groupe d'empilement isolé
 *   (la cause du curseur invisible en thème clair).
 * - Désactivé sur tactile.
 */
export function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const tipX = useSpring(x, { stiffness: 500, damping: 45, mass: 0.4 })
  const tipY = useSpring(y, { stiffness: 500, damping: 45, mass: 0.4 })

  const rootRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER).matches) return
    const root = rootRef.current
    const html = document.documentElement

    const apply = (target, field) => {
      const label = target?.dataset?.cursor ?? ''
      root.dataset.interactive = target ? 'true' : 'false'
      root.dataset.label = label ? 'true' : 'false'
      // seul le caret texte natif reprend la main (champs de saisie)
      html.classList.toggle('cursor-native', Boolean(field))
      root.dataset.hidden = field ? 'true' : 'false'
      if (labelRef.current.textContent !== label) labelRef.current.textContent = label
    }

    const onMove = (e) => {
      if (root.dataset.visible !== 'true') {
        tipX.jump(e.clientX)
        tipY.jump(e.clientY)
        root.dataset.visible = 'true'
        html.classList.add('has-custom-cursor')
      }
      x.set(e.clientX)
      y.set(e.clientY)
      apply(e.target.closest?.(INTERACTIVE), e.target.closest?.(TEXT_FIELD))
    }
    const hide = () => {
      root.dataset.visible = 'false'
      html.classList.remove('has-custom-cursor', 'cursor-native')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      hide()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [x, y, tipX, tipY])

  return (
    <div
      ref={rootRef}
      aria-hidden
      data-visible="false"
      data-interactive="false"
      data-label="false"
      data-hidden="false"
      className="group/cursor pointer-events-none fixed inset-0 z-[9999] opacity-0 data-[visible=true]:opacity-100 data-[hidden=true]:opacity-0"
    >
      {/* flèche (repos) */}
      <motion.div style={{ x, y }} className="absolute top-0 left-0">
        <svg
          viewBox="0 0 40 40"
          className="-translate-x-[3px] -translate-y-[2px] size-6 text-primary drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)] transition-[opacity,transform] duration-150 group-data-[interactive=true]/cursor:scale-50 group-data-[interactive=true]/cursor:opacity-0"
        >
          <path
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
            d="M1.8 4.4 7 36.2c.3 1.8 2.6 2.3 3.6.8l3.9-5.7c1.7-2.5 4.5-4.1 7.5-4.3l6.9-.5c1.8-.1 2.5-2.4 1.1-3.5L5 2.5c-1.4-1.1-3.5 0-3.3 1.9Z"
          />
        </svg>
      </motion.div>

      {/* survol : halo orange qui épouse la position + point central, avec ressort */}
      <motion.div style={{ x: tipX, y: tipY }} className="absolute top-0 left-0">
        <div className="-translate-x-1/2 -translate-y-1/2">
          <div className="flex size-12 scale-50 items-center justify-center rounded-full border-2 border-primary bg-primary/15 opacity-0 shadow-[0_0_30px_-4px_var(--primary)] backdrop-blur-[2px] transition-[opacity,transform] duration-200 ease-out group-data-[interactive=true]/cursor:scale-100 group-data-[interactive=true]/cursor:opacity-100">
            <span className="size-1.5 rounded-full bg-primary" />
          </div>
        </div>
      </motion.div>

      {/* tooltip dynamique, suit avec un léger retard */}
      <motion.div style={{ x: tipX, y: tipY }} className="absolute top-0 left-0">
        <div className="translate-x-4 translate-y-5 origin-top-left scale-90 opacity-0 transition-[opacity,transform] duration-150 ease-out group-data-[label=true]/cursor:scale-100 group-data-[label=true]/cursor:opacity-100">
          <span
            ref={labelRef}
            className="block rounded-full border border-border bg-popover px-3 py-1.5 text-sm font-medium whitespace-nowrap text-popover-foreground shadow-lg"
          />
        </div>
      </motion.div>
    </div>
  )
}
