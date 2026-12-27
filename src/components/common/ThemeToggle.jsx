import { Moon, Sun } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useTheme } from '@/hooks/use-theme'
import { Hint } from './Hint'
import { IconSwap } from './IconSwap'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <Hint text={isDark ? 'Thème clair' : 'Thème sombre'} side="bottom">
      <Button
        variant="ghost"
        size="icon-lg"
        className="rounded-full"
        onClick={toggleTheme}
        aria-label={isDark ? 'Passer en thème clair' : 'Passer en thème sombre'}
      >
        <IconSwap id={theme}>{isDark ? <Sun /> : <Moon />}</IconSwap>
      </Button>
    </Hint>
  )
}
