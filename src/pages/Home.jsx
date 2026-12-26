import { Hero } from '@/features/home/Hero'
import { VelocityBand } from '@/features/home/VelocityBand'
import { About } from '@/features/home/About'
import { Projects } from '@/features/home/Projects'
import { Journey } from '@/features/home/Journey'
import { Reports } from '@/features/home/Reports'
import { Contact } from '@/features/home/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <VelocityBand />
      <About />
      <Projects />
      <Reports />
      <Journey />
      <Contact />
    </>
  )
}
