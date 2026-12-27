import { ArrowUpRight, Copy, Mail, Phone } from 'lucide-react'
import { toast } from 'sonner'

import { SectionHeading } from '@/components/common/SectionHeading'
import { GithubIcon, LinkedinIcon } from '@/components/common/icons'
import { BlurFade } from '@/components/ui/blur-fade'
import { Button } from '@/components/ui/button'
import { Ripple } from '@/components/ui/ripple'
import { SITE } from '@/data/site'

const withoutProtocol = (url) => url?.replace(/^https?:\/\/(www\.)?/, '')

/** `copy` : la valeur peut aussi être copiée. Un moyen de contact sans `href` n'est pas affiché. */
const CONTACTS = [
  { label: 'Email', icon: Mail, value: SITE.email, href: `mailto:${SITE.email}`, copy: true },
  { label: 'Téléphone', icon: Phone, value: SITE.phone, href: `tel:${SITE.phone.replaceAll(' ', '')}`, copy: true },
  { label: 'GitHub', icon: GithubIcon, value: withoutProtocol(SITE.github), href: SITE.github },
  { label: 'LinkedIn', icon: LinkedinIcon, value: withoutProtocol(SITE.linkedin), href: SITE.linkedin },
].filter(({ href }) => href)

async function copyToClipboard(label, value) {
  try {
    await navigator.clipboard.writeText(value)
    toast.success(`${label} copié`)
  } catch {
    toast.error('La copie n’a pas fonctionné')
  }
}

function ContactRow({ label, icon: Icon, value, href, copy }) {
  const external = href.startsWith('http')
  return (
    <div className="flex items-center gap-2 border-b border-border">
      <a
        href={href}
        {...(external && { target: '_blank', rel: 'noreferrer' })}
        className="group flex min-w-0 flex-1 items-center gap-4 py-6 sm:gap-6 sm:py-8"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-background transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="size-5" />
        </span>
        <span className="min-w-0">
          <span className="block text-sm text-muted-foreground">{label}</span>
          <span className="block font-display text-lg leading-tight font-semibold tracking-tight break-words sm:text-3xl">{value}</span>
        </span>
        {!copy && (
          <ArrowUpRight className="mr-3 ml-auto size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </a>
      {copy && (
        <Button variant="ghost" size="icon" className="size-11 shrink-0 rounded-full text-muted-foreground" aria-label={`Copier : ${label}`} onClick={() => copyToClipboard(label, value)}>
          <Copy className="size-5" />
        </Button>
      )}
    </div>
  )
}

export function Contact() {
  return (
    <section id="contact" className="relative w-full overflow-hidden bg-muted/30 py-24 sm:py-32">
      <Ripple mainCircleSize={260} className="[mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto grid w-full max-w-7xl gap-x-20 px-6 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <SectionHeading
          eyebrow="Contact"
          title="Travaillons ensemble."
          description="Je recherche une alternance pour un éventuel Master, à partir de septembre 2027. Écrivez-moi ou appelez-moi."
        />
        <div className="border-t border-border">
          {CONTACTS.map((contact, i) => (
            <BlurFade key={contact.label} inView delay={0.1 + i * 0.08}>
              <ContactRow {...contact} />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}
