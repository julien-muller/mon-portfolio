import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import { Pointer } from '@/components/ui/pointer'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'

/** Curseur Pointer de Magic UI sur tout le site (souris uniquement). Les marges calent la pointe sur le clic. */
export function SitePointer() {
  const [enabled] = useState(() => window.matchMedia(FINE_POINTER).matches)

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-pointer')
    return () => document.documentElement.classList.remove('has-pointer')
  }, [enabled])

  if (!enabled) return null
  return createPortal(<Pointer className="site-pointer" style={{ zIndex: 9999, marginLeft: -7, marginTop: -1 }} />, document.body)
}
