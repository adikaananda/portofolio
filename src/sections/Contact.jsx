import { useState } from 'react'
import { CheckCircle, Github, Instagram, Linkedin, Mail, MapPin } from 'lucide-react'
import Head from '../components/Head'
import { profile } from '../data/site'
import { background } from '../lib/ui'

const SERVICE_ID = 'service_7q8ab6p'
const TEMPLATE_ID = 'template_ocbqvmi'
const PUBLIC_KEY = 'c-O1x_KTQSPhBPjcC'
const ICON = { LinkedIn: Linkedin, GitHub: Github, Instagram }

async function send({ name, email, message }) {
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({
      service_id: SERVICE_ID,
      template_id: TEMPLATE_ID,
      user_id: PUBLIC_KEY,
      template_params: { from_name: name, from_email: email, message, to_name: profile.name },
    }),
  })
  if (!res.ok) throw new Error(await res.text())
}

export default function Contact() {
  const [state, setState] = useState('idle')
  const [draft, setDraft] = useState('')
  const bg = background('silk-1', '/Background/AboutBG')

  const submit = async (e) => {
    e.preventDefault()
    const el = e.currentTarget
    const data = Object.fromEntries(new FormData(el))
    if (data.website) return setState('sent') // hidden field: only bots fill it
    setState('sending')
    try {
      await send(data)
      el.reset()
      setState('sent')
    } catch {
      // Keep what they typed, and offer it as a ready email instead.
      setDraft(`mailto:${profile.email}?subject=${encodeURIComponent(`Message from ${data.name}`)}&body=${encodeURIComponent(data.message)}`)
      setState('error')
    }
  }

  return (
    <section className={`contact section ${bg.className}`} style={bg.style} id="contact" aria-labelledby="contact-t">
      <div className="wrap">
        <Head id="contact-t" title="Get in touch" text="Hiring, or have a project in mind?" />
        <div className="contact__grid">
          <ul className="contact__cards">
            <li className="contact__wide"><a href={`mailto:${profile.email}`}><i><Mail size={22} /></i><span><small>Email</small>{profile.email}</span></a></li>
            <li className="contact__wide"><a href="https://maps.google.com/?q=Denpasar,Bali" target="_blank" rel="noreferrer"><i><MapPin size={22} /></i><span><small>Location</small>{profile.location}</span></a></li>
            {profile.links.map((l) => {
              const Icon = ICON[l.label]
              return <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer"><i><Icon size={22} /></i><span><small>{l.label}</small>{l.handle}</span></a></li>
            })}
          </ul>
          <form className="contact__form" onSubmit={submit}>
            <h3>Send a message</h3>
            <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
            <label>Message<textarea name="message" rows="5" maxLength={4000} required /></label>
            <label className="sr" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
            <button className="btn btn--light" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send message'}</button>
            <p role="status">
              {state === 'sent' && <><CheckCircle size={18} aria-hidden="true" /> Message sent. Thank you.</>}
              {state === 'error' && <>The message was not sent. <a className="link" href={draft}>Send it from your email app</a></>}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
