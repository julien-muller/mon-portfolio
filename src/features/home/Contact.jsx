import { useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { toast } from 'sonner'

import { SectionHeading } from '@/components/common/SectionHeading'
import { GithubIcon, LinkedinIcon } from '@/components/common/icons'
import { BlurFade } from '@/components/ui/blur-fade'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Ripple } from '@/components/ui/ripple'
import { InteractiveHoverButton } from '@/components/ui/interactive-hover-button'
import { SITE } from '@/data/site'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      toast.success('Adresse copiée dans le presse-papiers')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Impossible de copier l'adresse")
    }
  }

  // Pas de backend : le formulaire ouvre le client mail avec le message prérempli.
  const onSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Contact portfolio — ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative w-full overflow-hidden bg-muted/30 py-24 sm:py-32">
      <Ripple mainCircleSize={260} className="[mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Travaillons ensemble."
            description="Une opportunité, un projet, une question ? Écrivez-moi, je réponds rapidement."
            className="mb-8"
          />
          <BlurFade inView delay={0.2} className="space-y-3">
            <Button variant="outline" className="h-12 w-full justify-between rounded-xl px-4 text-base" onClick={copyEmail} data-cursor="Copier">
              <span className="flex items-center gap-2"><Mail className="text-primary" /> {SITE.email}</span>
              {copied ? <Check className="text-emerald-500" /> : <Copy className="text-muted-foreground" />}
            </Button>
            <div className="flex gap-3">
              <Button variant="outline" className="h-12 flex-1 rounded-xl" nativeButton={false} render={<a href={SITE.github} target="_blank" rel="noreferrer" />}>
                <GithubIcon /> GitHub
              </Button>
              <Button variant="outline" className="h-12 flex-1 rounded-xl" nativeButton={false} render={<a href={SITE.linkedin} target="_blank" rel="noreferrer" />}>
                <LinkedinIcon /> LinkedIn
              </Button>
            </div>
          </BlurFade>
        </div>

        <BlurFade inView delay={0.15}>
          <Card className="p-6 [--card-spacing:--spacing(0)]">
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom</Label>
                <Input id="name" name="name" required autoComplete="name" className="h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required autoComplete="email" className="h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" name="message" required rows={5} />
              </div>
              <InteractiveHoverButton type="submit" data-cursor="Envoyer" className="h-12 w-full text-base">
                Envoyer
              </InteractiveHoverButton>
            </form>
          </Card>
        </BlurFade>
      </div>
    </section>
  )
}
