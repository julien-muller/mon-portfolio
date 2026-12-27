import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Hint } from './Hint'
import { IconSwap } from './IconSwap'

/** Copie `value` ; l'icône devient une coche pendant deux secondes. */
export function CopyButton({ label, value }) {
  const [copies, setCopies] = useState(0) // 0 : rien de copié récemment

  useEffect(() => {
    if (!copies) return
    const t = setTimeout(() => setCopies(0), 2000)
    return () => clearTimeout(t)
  }, [copies])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopies((n) => n + 1)
      toast.success(`${label} copié`)
    } catch {
      toast.error('La copie n’a pas fonctionné')
    }
  }

  return (
    <Hint text={`Copier : ${label.toLowerCase()}`}>
      <Button variant="ghost" size="icon" className="size-11 shrink-0 rounded-full text-muted-foreground" aria-label={`Copier : ${label}`} onClick={copy}>
        <IconSwap id={copies ? 'copied' : 'copy'}>
          {copies ? <Check className="size-5 text-primary" /> : <Copy className="size-5" />}
        </IconSwap>
      </Button>
    </Hint>
  )
}
