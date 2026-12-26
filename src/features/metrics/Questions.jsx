import { motion } from 'motion/react'

import { ProjectHeading } from '@/features/project/ProjectHeading'

/** Les questions sans réponse qui ont lancé le projet, en très grand. */
export function Questions({ questions }) {
  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6">
        <ProjectHeading title="Piloter une IA en production">{questions.lead}</ProjectHeading>
        <ul>
          {questions.items.map((question) => (
            <li key={question} className="group overflow-hidden border-t border-border last:border-b">
              <motion.p
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="py-6 font-display text-3xl leading-tight font-bold tracking-tight transition-[color,padding] duration-500 group-hover:pl-6 group-hover:text-primary sm:py-8 sm:text-6xl"
              >
                {question}
              </motion.p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
