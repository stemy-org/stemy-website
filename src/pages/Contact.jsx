import { useRef, useState } from 'react'
import { useScrollFx } from '../lib/gsap'
import { CONTACT } from '../data'
import PageHero from '../components/PageHero'
import { Socials } from '../components/Footer'

export default function Contact() {
  const root = useRef(null)
  const [sent, setSent] = useState(false)
  useScrollFx(root)

  // No backend: build an email in the visitor's own mail app.
  const onSubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `${f.get('message')}\n\n${f.get('name')}\n${f.get('email')}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(f.get('subject') || 'Hello from the website')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <div ref={root}>
      <PageHero kicker="Contact us" title="Let’s talk STEM"
        intro="Questions about workshops, sponsorship, membership, or science kits? We’d love to hear from you." />
      <section className="section"><div className="wrap split split--top">
        <form className="form panel" onSubmit={onSubmit} data-reveal>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Subject<input name="subject" /></label>
          <label>Message<textarea name="message" rows="6" required /></label>
          <button className="btn" type="submit">Send message</button>
          {sent && <p className="form__note" role="status">Your email app should open with your message ready to send.</p>}
        </form>
        <aside data-reveal>
          <p className="tag">Or email us</p>
          <p><a className="big-link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
          <p style={{ fontWeight: 700 }}>{CONTACT.city}</p>
          <Socials />
        </aside>
      </div></section>
    </div>
  )
}
