import { SectionHeading } from '@/components/common/SectionHeading'
import { TeamMember } from '@/components/common/TeamMember'
import { BlurFade } from '@/components/ui/blur-fade'

/** L'équipe au complet, comme dans la salle des remerciements du musée. */
export function Team({ team }) {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading eyebrow="L’équipe" title={team.title} />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.members.map((member, i) => (
            <li key={member.name}>
              <BlurFade inView delay={i * 0.05}>
                <TeamMember {...member} />
              </BlurFade>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
