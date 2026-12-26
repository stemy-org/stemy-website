import { useRef } from 'react'
import { useScrollFx } from '../lib/gsap'
import { IMAGES, LEADERSHIP, MEMBERS, CONTACT, fill } from '../data'
import PageHero from '../components/PageHero'
import { InkPhoto } from '../components/Ink'

/** A member as a trading card: inked photo, role tag, bio in a speech bubble. */
function Person({ p, big }) {
  const school = p.school ? (p.school.startsWith('Class') ? p.school : `${p.school} High School`) : 'STEMY member'
  return (
    <article className="card-p">
      {p.role && <p className="tag tag--green card-p__role">{p.role}</p>}
      <InkPhoto src={fill(p.photo, big ? 520 : 400, big ? 520 : 400)} alt={p.name} />
      <h3>{p.name}</h3>
      <p className="card-p__school">{school}</p>
      <p className="bubble bubble--up">{p.bio}</p>
    </article>
  )
}

export default function Members() {
  const root = useRef(null)
  useScrollFx(root)
  // Officers appear once, in the leadership section.
  const members = MEMBERS.filter((m) => !LEADERSHIP.some((l) => l.name === m.name))

  return (
    <div ref={root}>
      <PageHero kicker="Members" title="The students behind STEMY" image={fill(IMAGES.team, 900, 990)}
        intro="Every workshop, journal issue, and fundraiser is planned and run by high schoolers from across the Louisville area." />

      <section className="section">
        <div className="wrap">
          <div className="sec-head"><h2 className="h2" data-reveal>Leadership <em>team</em></h2><p data-reveal>Each officer also heads one of our programs or departments.</p></div>
          <ul className="people people--lead" data-stagger>{LEADERSHIP.map((p) => <li key={p.name}><Person p={p} big /></li>)}</ul>
        </div>
      </section>

      <section className="section section--paper2">
        <div className="wrap">
          <div className="sec-head"><h2 className="h2" data-reveal>Our <em>members</em></h2><p data-reveal>Meet the next generation of STEMY.</p></div>
          <ul className="people" data-stagger>{members.map((p) => <li key={p.name}><Person p={p} /></li>)}</ul>
        </div>
      </section>

      <section className="section" id="join">
        <div className="wrap split">
          <div className="join__art" data-reveal><InkPhoto src={fill(IMAGES.join, 900, 900)} alt="STEMY members at a workshop" duo /></div>
          <div>
            <p className="tag" data-reveal>Become a member</p>
            <h2 className="h2" data-reveal>Help break STEM barriers in <em>Louisville</em></h2>
            <p data-reveal>Are you a high schooler who enjoys STEM, outreach, design, or working with kids? New members complete six months of training with STEMY while teaching workshops, making memories, and bridging the STEM gap at home. After training, you join a program team as a full member.</p>
            <div className="stamp" data-reveal>
              <b>Closed</b>
              <div><strong>Applications for the 2026 cycle are closed.</strong><span>The next application cycle opens in early 2027.</span></div>
            </div>
            <div className="btns" data-reveal>
              <a className="btn" href={`mailto:${CONTACT.email}?subject=Notify%20me%20when%20member%20applications%20open`}>Notify me</a>
              <a className="btn btn--paper" href={`mailto:${CONTACT.email}`}>Ask a question</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
