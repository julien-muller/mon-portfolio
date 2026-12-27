import { Tooltip, TooltipArrow, TooltipContent, TooltipTrigger } from '@animate-ui/react/primitives/tooltip'

// Au doigt, un appui ouvrirait l'infobulle au lieu de simplement agir.
const CAN_HOVER = window.matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * Infobulle partagée : elle glisse d'un élément à l'autre au lieu de se rouvrir.
 * `children` : un seul élément, qui reste l'élément affiché. Sans `text`, il est rendu tel quel.
 */
export function Hint({ text, side = 'top', sideOffset = 10, children }) {
  if (!text || !CAN_HOVER) return children
  return (
    <Tooltip side={side} sideOffset={sideOffset}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent className="pointer-events-none w-max max-w-sm rounded-lg bg-foreground px-3 py-1.5 text-center text-xs font-medium text-background">
        {text}
        <TooltipArrow className="fill-foreground" width={10} height={5} />
      </TooltipContent>
    </Tooltip>
  )
}
