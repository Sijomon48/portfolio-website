import { useState, type FormEvent } from 'react'
import { profile } from '../data/portfolio'
import { Icon } from './Icon'
import { ContactLinks } from './ContactLinks'
import './Contact.css'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const sending = status === 'sending'

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (sending || !form.reportValidity()) return

    const data = new FormData(form)
    const message = String(data.get('message')).trim()
    if (!message) {
      const field = form.elements.namedItem('message') as HTMLTextAreaElement
      field.setCustomValidity('Please enter a message.')
      field.reportValidity()
      return
    }
    data.set('message', message)
    setStatus('sending')
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!response.ok) {
        setError(response.status === 429
          ? 'Too many submissions. Please wait a minute and try again.'
          : 'Formspree could not accept your message. Check your details and try again.')
        setStatus('error')
        return
      }
      form.reset()
      setStatus('success')
    } catch {
      setError('Could not confirm submission. Check your connection and try again.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="wrap block duo contact" aria-labelledby="contact-heading">
      <div className="contact-intro">
        <h2 id="contact-heading">Let's Work <span>Together</span></h2>
        <p>Have a Guidewire integration project in mind? I’d love to hear about your team and the systems you’re connecting.</p>
        <dl className="contact-details">
          <div>
            <dt><span className="tile"><Icon name="mail" /></span>Email</dt>
            <dd>{profile.email}</dd>
          </div>
          <div>
            <dt><span className="tile"><Icon name="pin" /></span>Location</dt>
            <dd>{profile.location}</dd>
          </div>
        </dl>
        <div className="social-buttons"><ContactLinks iconsOnly /></div>
      </div>
      <form className="panel contact-form" action="https://formspree.io/f/mdegravd" method="post"
        onSubmit={sendMessage} onInput={() => setStatus('idle')} aria-labelledby="message-heading">
        <h3 id="message-heading">Send a Message</h3>
        <div className="sender-fields">
          <label>Name <span aria-hidden="true">*</span>
            <input name="name" autoComplete="name" required readOnly={sending} pattern={'.*\\S.*'} title="Enter your name." maxLength={120} />
          </label>
          <label>Email <span aria-hidden="true">*</span>
            <input name="email" type="email" autoComplete="email" required readOnly={sending} />
          </label>
        </div>
        <label>Subject <small>(optional)</small><input name="subject" readOnly={sending} maxLength={180} /></label>
        <label>Message <span aria-hidden="true">*</span>
          <textarea name="message" rows={5} required readOnly={sending} maxLength={4000}
            onInput={event => event.currentTarget.setCustomValidity('')} />
        </label>
        <button type="submit" className="button primary" disabled={sending}>
          {sending ? <span className="send-spinner" aria-hidden="true" /> : <Icon name="send" size={17} />}
          {sending ? 'Sending…' : 'Send Message'}
        </button>
        <div role="status" className="send-status" data-state={status}>
          {status === 'success' && 'Thank you! Your message was submitted successfully.'}
          {status === 'error' && error}
        </div>
      </form>
    </section>
  )
}
