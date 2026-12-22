import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { GameHeading } from './GameHeading'

export function City({ places }) {
  return (
    <section className="overflow-hidden py-24 sm:py-36">
      <div className="mx-auto w-full max-w-6xl px-6">
        <GameHeading title="Une ville sous la lune de sang">
          Casino, hôtel, station-service, ruelles : le centre-ville a été assemblé quartier par quartier, puis plongé dans un brouillard volumétrique.
        </GameHeading>
        <Carousel opts={{ align: 'start' }}>
          <CarouselContent className="[&]:overflow-visible">
            {places.map(({ src, title, note }) => (
              <CarouselItem key={src} className="basis-[88%] sm:basis-3/4">
                <figure data-cursor="Glisser">
                  <img src={src} alt={title} loading="lazy" decoding="async" draggable={false} className="block aspect-video w-full rounded-2xl object-cover ring-1 ring-white/10" />
                  <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-3 font-display text-xl font-semibold">
                    {title}
                    {note && <span className="font-sans text-base font-normal text-muted-foreground">{note}</span>}
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-6 flex gap-2">
            <CarouselPrevious className="static size-11 translate-none rounded-full" />
            <CarouselNext className="static size-11 translate-none rounded-full" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
