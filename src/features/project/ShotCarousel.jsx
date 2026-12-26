import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'

/** Grandes images à faire glisser, qui débordent du cadre pour inviter à continuer. */
export function ShotCarousel({ shots, aspect = 'aspect-video' }) {
  return (
    <Carousel opts={{ align: 'start' }}>
      <CarouselContent>
        {shots.map(({ src, title, note }) => (
          <CarouselItem key={src} className="basis-[92%] lg:basis-[82%]">
            <figure>
              <img src={src} alt={title} loading="lazy" decoding="async" draggable={false} className={`block w-full rounded-2xl object-cover object-top ring-1 ring-border ${aspect}`} />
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
  )
}
