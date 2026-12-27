import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import { Pointer } from '@/components/ui/pointer'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'
const INTERACTIVE = 'a, button, [role="button"], [role="tab"], select, summary, label[for], input[type="range"]'
const NATIVE = 'input:not([type="range"]), textarea, object, embed, iframe'
/** Décalages qui calent la pointe de la flèche, puis le bout du doigt, sur le point cliqué. */
const ARROW_OFFSET = { marginLeft: -7, marginTop: -1 }
const HAND_OFFSET = { marginLeft: -10, marginTop: -2 }

/** Main du survol, dessinée dans le même style que la flèche de Magic UI. */
function Hand() {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="black" stroke="white" strokeWidth="1.5" strokeLinejoin="round" aria-hidden>
      <path d="M6 14V4a2 2 0 0 1 4 0v5a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82Z" />
    </svg>
  )
}

function pointerMode(target) {
  if (document.fullscreenElement || target.closest?.(NATIVE)) return 'native'
  return target.closest?.(INTERACTIVE) ? 'hand' : 'arrow'
}

/**
 * Curseur Pointer de Magic UI sur tout le site (souris uniquement) : flèche, puis main sur ce qui se clique.
 * Le curseur natif reprend la main dans les champs de texte, le lecteur PDF et en plein écran.
 */
export function SitePointer() {
  const [enabled] = useState(() => window.matchMedia(FINE_POINTER).matches)
  const [mode, setMode] = useState('arrow')

  useEffect(() => {
    if (!enabled) return
    const onOver = (e) => setMode(pointerMode(e.target))
    const onFullscreen = () => setMode(pointerMode(document.body))
    document.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('fullscreenchange', onFullscreen)
    return () => {
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('fullscreenchange', onFullscreen)
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.toggle('has-pointer', mode !== 'native')
    return () => document.documentElement.classList.remove('has-pointer')
  }, [enabled, mode])

  if (!enabled) return null
  return createPortal(
    <Pointer style={{ zIndex: 9999, visibility: mode === 'native' ? 'hidden' : 'visible', ...(mode === 'hand' ? HAND_OFFSET : ARROW_OFFSET) }}>
      {mode === 'hand' ? <Hand /> : null}
    </Pointer>,
    document.body,
  )
}
