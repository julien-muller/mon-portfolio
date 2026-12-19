import { Hero } from '@/features/home/Hero'
import { VelocityBand } from '@/features/home/VelocityBand'
import { About } from '@/features/home/About'
import { Projects } from '@/features/home/Projects'
import { Journey } from '@/features/home/Journey'
import { Contact } from '@/features/home/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <VelocityBand />
      <About />
      <Projects />
      <Journey />
      <Contact />
    </>
  )
}
