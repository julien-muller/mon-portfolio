import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, LoaderCircle } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SITE } from '@/data/site'
import { cn } from '@/lib/utils'

const SUBJECTS = ['Une opportunité', 'Un projet', 'Une question']

/** Service d'envoi (Formspree ou équivalent). Sans lui, le formulaire ouvre la messagerie du visiteur. */
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT

async function sendMessage(message) {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(message),
  })
  if (!response.ok) throw new Error(`Envoi refusé (${response.status})`)
}

function openMailClient({ subject, name, email, message }) {
  const title = encodeURIComponent(`${subject} — ${name}`)
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
  window.location.href = `mailto:${SITE.email}?subject=${title}&body=${body}`
}

function Confirmation({ onReset }) {
  return (
    <div role="status" className="flex h-full min-h-96 flex-col items-center justify-center text-center">
      <CheckCircle2 className="size-12 text-emerald-500" aria-hidden />
      <p className="mt-5 font-display text-3xl font-bold tracking-tight">{ENDPOINT ? 'Message envoyé.' : 'Plus qu’à envoyer.'}</p>
      <p className="mt-2 max-w-sm text-muted-foreground">
        {ENDPOINT
          ? 'Merci, je vous réponds dès que possible.'
          : `Votre messagerie s’ouvre avec le message déjà écrit. Rien ne se passe ? Écrivez-moi à ${SITE.email}.`}
      </p>
      <Button variant="outline" className="mt-6 h-10 rounded-full px-5" onClick={onReset}>
        Écrire un autre message
      </Button>
    </div>
  )
}

export function ContactForm() {
  const [subject, setSubject] = useState(SUBJECTS[0])
  const [status, setStatus] = useState('idle') // idle · sending · sent · error

  const onSubmit = async (event) => {
    event.preventDefault()
    const message = { subject, ...Object.fromEntries(new FormData(event.currentTarget)) }
    if (!ENDPOINT) {
      openMailClient(message)
      setStatus('sent')
      return
    }
    setStatus('sending')
    try {
      await sendMessage(message)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') return <Confirmation onReset={() => setStatus('idle')} />

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Vous m’écrivez pour</legend>
        <div className="flex flex-wrap gap-2">
          {SUBJECTS.map((label) => (
            <button
              key={label}
              type="button"
              aria-pressed={label === subject}
              onClick={() => setSubject(label)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                label === subject ? 'border-foreground bg-foreground text-background' : 'border-border text-muted-foreground hover:text-foreground',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nom</Label>
          <Input id="name" name="name" required autoComplete="name" className="h-11" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" className="h-11" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" required rows={6} />
      </div>
      <Button type="submit" size="lg" disabled={status === 'sending'} className="group h-12 w-full rounded-full text-base">
        {status === 'sending' ? (
          <>
            <LoaderCircle className="animate-spin" /> Envoi en cours
          </>
        ) : (
          <>
            {ENDPOINT ? 'Envoyer' : 'Préparer l’email'}
            <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </Button>
      {status === 'error' ? (
        <p role="alert" className="text-center text-sm text-destructive">
          L’envoi n’a pas fonctionné. Écrivez-moi directement à {SITE.email}.
        </p>
      ) : (
        !ENDPOINT && <p className="text-center text-sm text-muted-foreground">Ouvre votre messagerie avec le message déjà écrit.</p>
      )}
    </form>
  )
}
