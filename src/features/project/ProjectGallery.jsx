import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

import { SectionHeading } from '@/components/common/SectionHeading'
import { BlurFade } from '@/components/ui/blur-fade'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { Lens } from '@/components/ui/lens'
import { cn } from '@/lib/utils'

// En sombre : verre teinté, pour garder la transparence tout en restant lisible sur les captures claires.
const ARROW =
  'size-10 rounded-full dark:border-white/25 dark:bg-black/50 dark:text-white dark:backdrop-blur-md dark:hover:bg-black/70 dark:hover:text-white'

export function ProjectGallery({ items }) {
  const [api, setApi] = useState()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    onSelect()
    api.on('select', onSelect)
    return () => api.off('select', onSelect)
  }, [api])

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading
          eyebrow="Galerie"
          title="Le travail réalisé."
          description="Survolez une capture pour zoomer, faites glisser pour naviguer."
          className="mx-auto text-center"
        />
        <BlurFade inView offset={24}>
          <Carousel setApi={setApi} opts={{ loop: true, align: 'center' }} className="mx-auto w-full">
            <CarouselContent>
              {items.map((item) => (
                <CarouselItem key={item.src} className="md:basis-[88%]">
                  <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                    <Lens zoomFactor={1.8} lensSize={190}>
                      <img src={item.src} alt={item.title} loading="lazy" decoding="async" className="block aspect-[16/10] w-full object-contain" />
                    </Lens>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className={cn('left-2', ARROW)} />
            <CarouselNext className={cn('right-2', ARROW)} />
          </Carousel>

          <div className="mx-auto mt-6 max-w-2xl text-center">
            <motion.div key={current} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <p className="font-display text-xl font-semibold">{items[current].title}</p>
              <p className="mt-1 text-muted-foreground">{items[current].caption}</p>
            </motion.div>
            <div className="mt-4 flex justify-center gap-1.5">
              {items.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`Image ${i + 1}`}
                  onClick={() => api?.scrollTo(i)}
                  className={cn('h-1.5 rounded-full transition-all', i === current ? 'w-6 bg-primary' : 'w-1.5 bg-foreground/25 hover:bg-foreground/50')}
                />
              ))}
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
