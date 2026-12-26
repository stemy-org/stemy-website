import { useRef } from 'react'
import { useScrollFx } from '../lib/gsap'
import { SPONSORS_PUBLIC, SPONSORS_PRIVATE, CONTACT } from '../data'
import PageHero from '../components/PageHero'
import Split from '../components/Split'

export default function Sponsors() {
  const root = useRef(null)
  useScrollFx(root)
  return (
    <div ref={root}>
      <PageHero kicker="About us · Sponsors" title="Thank you to our sponsors"
        intro="STEMY is made possible by the individuals, businesses, and foundations whose donations help us spark a passion for STEM among diverse groups of students." />

      <section className="section"><div className="wrap">
        <div className="sec-head"><h2 className="h2" data-reveal><em>Organizations</em></h2></div>
        <ul className="orgs" data-stagger>{SPONSORS_PUBLIC.map((s) => <li key={s}>{s}</li>)}</ul>
      </div></section>

      <section className="section section--paper2"><div className="wrap">
        <h2 className="h2" data-reveal>Individual sponsors</h2>
        <p data-reveal>With special thanks to everyone who has contributed $200 or more to our mission and programs.</p>
        <ul className="names" data-reveal>{SPONSORS_PRIVATE.map((s) => <li key={s}>{s}</li>)}</ul>
      </div></section>

      <section className="section section--green"><div className="wrap narrow center">
        <Split as="h2" text="Become a sponsor" className="shout" />
        <p className="bubble" data-reveal style={{ display: 'inline-block', marginTop: 20 }}>Sponsors are recognized on our website, in the Innovation journal, and in STEMY publications for a year after donating.</p>
        <div className="btns btns--center" data-reveal>
          <a className="btn btn--paper" href={`mailto:${CONTACT.email}?subject=Sponsoring%20STEMY`}>Contact us</a>
        </div>
      </div></section>
    </div>
  )
}
