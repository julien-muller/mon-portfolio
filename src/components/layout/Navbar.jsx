import { Link, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import { Menu } from 'lucide-react'
import { Highlight, HighlightItem } from '@animate-ui/react/primitives/effects/highlight'

import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { useActiveSection } from '@/hooks/use-active-section'
import { NAV_LINKS } from '@/data/site'
import { cn } from '@/lib/utils'

const IDS = NAV_LINKS.map((l) => l.id)
// Le fond de l'onglet actif glisse à l'horizontale seulement, sans rebond
const SLIDE = { duration: 0.35, ease: [0.16, 1, 0.3, 1], top: { duration: 0 }, height: { duration: 0 } }
const to = (id) => ({ pathname: '/', hash: `#${id}` })

export function Navbar() {
  const { pathname } = useLocation()
  const [sectionActive, selectSection] = useActiveSection(IDS, pathname)
  const active = pathname.startsWith('/projets') ? 'projects' : pathname.startsWith('/rapports') ? 'reports' : sectionActive

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5"
    >
      <div className="flex w-full max-w-7xl items-center justify-between rounded-full border border-border/80 bg-background/80 px-3 py-2 shadow-sm backdrop-blur-md sm:px-4">
        <Link to="/" aria-label="Accueil" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-full border border-foreground text-sm font-semibold tracking-tight">
            MJ
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <Highlight
            mode="parent"
            controlledItems
            value={active}
            click={false}
            transition={SLIDE}
            containerClassName="flex items-center gap-1"
            className="rounded-full bg-muted"
          >
            {NAV_LINKS.map((link) => (
              <HighlightItem key={link.id} value={link.id}>
                <Link
                  to={to(link.id)}
                  onClick={() => selectSection(link.id)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={cn(
                    'block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                    active === link.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {link.label}
                </Link>
              </HighlightItem>
            ))}
          </Highlight>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger
              render={<Button variant="ghost" size="icon-lg" className="rounded-full md:hidden" aria-label="Ouvrir le menu" />}
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetTitle className="px-6 pt-6 font-display text-xl">Menu</SheetTitle>
              <nav className="flex flex-col gap-1 px-4">
                {NAV_LINKS.map((link) => (
                  <SheetClose
                    key={link.id}
                    nativeButton={false}
                    render={<Link to={to(link.id)} onClick={() => selectSection(link.id)} />}
                    className={cn(
                      'rounded-xl px-4 py-3 text-lg font-medium transition-colors',
                      active === link.id ? 'bg-muted text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  )
}
