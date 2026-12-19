import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp, FileDown, Mail } from 'lucide-react'

import { Dock, DockIcon } from '@/components/ui/dock'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { GithubIcon, LinkedinIcon } from '@/components/common/icons'
import { SITE } from '@/data/site'

const ITEMS = [
  { label: 'Haut de page', icon: ArrowUp, onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
  { label: 'GitHub', icon: GithubIcon, href: SITE.github },
  { label: 'LinkedIn', icon: LinkedinIcon, href: SITE.linkedin },
  { label: 'Email', icon: Mail, href: `mailto:${SITE.email}` },
  { label: 'Télécharger le CV', icon: FileDown, href: SITE.cv, download: true },
]

/** Dock macOS-like : apparaît une fois le hero dépassé (desktop). */
export function QuickDock() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="fixed inset-x-0 bottom-5 z-40 hidden justify-center md:flex"
        >
          <Dock className="mt-0 bg-background/80 shadow-lg" iconSize={38} iconMagnification={56}>
            {ITEMS.map(({ label, icon: Icon, href, download, onClick }) => (
              <DockIcon key={label} className="bg-muted/60 transition-colors hover:bg-primary hover:text-primary-foreground">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      href ? (
                        <a href={href} download={download} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label} />
                      ) : (
                        <button type="button" onClick={onClick} aria-label={label} />
                      )
                    }
                    className="flex size-full items-center justify-center"
                  >
                    <Icon className="size-1/2" />
                  </TooltipTrigger>
                  <TooltipContent side="top">{label}</TooltipContent>
                </Tooltip>
              </DockIcon>
            ))}
          </Dock>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
