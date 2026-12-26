import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, useScrollFx, MOTION_OK } from '../lib/gsap'
import { IMAGES, STORY, PROGRAMS, fill } from '../data'
import InkFilm from '../components/InkFilm'
import Split from '../components/Split'
import { InkPhoto, ProgramCover } from '../components/Ink'

const MISSION = [
  ['Break'], ['gender,', 'b'], ['racial,', 'b'], ['and'], ['socioeconomic', 'b'], ['barriers'],
  ['through'], ['student-driven', 'b'], ['STEM', 'b'], ['education.', 'b'],
]

export default function Home() {
  const root = useRef(null)

  // InkFilm (a child) builds its pinned scene first, so these triggers measure after its pin space.
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.fromTo('.mission__text span', { opacity: 0.12 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '.mission', start: 'top 70%', end: 'bottom 65%', scrub: true },
      })
      gsap.fromTo('.event__frame', { clipPath: 'inset(10% 12% 10% 12%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: '.event', start: 'top 85%', end: 'center center', scrub: true },
      })
    })
    // The story reads like a comic strip sliding past.
    mm.add(`${MOTION_OK} and (min-width: 900px)`, () => {
      const track = root.current.querySelector('.strip__track')
      const distance = () => track.scrollWidth - window.innerWidth
      gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: {
          trigger: '.strip', start: 'top top+=76', end: () => `+=${distance()}`,
          pin: true, scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set('.strip__progress i', { scaleX: self.progress }),
        },
      })
    })
  }, { scope: root })

  useScrollFx(root)

  return (
    <div ref={root}>
      <InkFilm />

      <section className="section mission">
        <div className="wrap split">
          <div>
            <p className="tag" data-reveal>Our mission</p>
            <p className="mission__text">{MISSION.map(([w, b], i) => <span key={i} className={b ? 'b' : ''}>{w} </span>)}</p>
          </div>
          <div className="mission__art" data-reveal>
            <InkPhoto src={fill(IMAGES.hero, 900, 900)} alt="STEMY volunteers with a class of elementary students" duo />
          </div>
        </div>
      </section>

      <section className="strip section--ink" aria-labelledby="story-title">
        <div className="wrap strip__head">
          <p className="tag tag--green">Our story</p>
          <h2 className="h2" id="story-title">From a science fair club to a citywide movement</h2>
        </div>
        <div className="strip__track">
          {STORY.map((s, i) => (
            <article className="strip__panel" key={s.year}>
              <InkPhoto src={fill(s.image, 800, 500)} />
              <div className="strip__body">
                <span className="strip__num">Panel 0{i + 1}</span>
                <p className="strip__year">{s.year}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
          <article className="strip__panel strip__panel--cta">
            <h3>Run by students, for students.</h3>
            <Link className="btn btn--paper" to="/about">Read our story</Link>
          </article>
        </div>
        <div className="wrap strip__progress" aria-hidden="true"><i /></div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h2" data-reveal>Pick an <em>issue</em></h2>
            <p data-reveal>Hands-on workshops in Louisville schools, a student research journal, and the teams that keep it all running.</p>
          </div>
          <ul className="covers" data-stagger>
            {PROGRAMS.map((p, i) => <li key={p.slug}><ProgramCover p={p} i={i} /></li>)}
          </ul>
        </div>
      </section>

      <section className="section section--paper2 event">
        <div className="wrap">
          <div className="sec-head"><h2 className="h2" data-reveal>Now showing</h2><p data-reveal>Our annual September fundraiser.</p></div>
        </div>
        <Link to="/events/sepstember" className="event__frame">
          <img src={fill(IMAGES.sepstember, 1600, 653)} alt="sepSTEMber, a STEMY initiative" loading="lazy" />
          <div className="event__cap narr">
            <strong>sepSTEMber</strong>
            <span>Teams of members compete to fund a new year of workshops.</span>
          </div>
        </Link>
      </section>

      <section className="section section--green joinband">
        <div className="wrap">
          <Split as="h2" text="Join us!" className="shout" />
          <div className="bubble" data-reveal>High schooler who loves STEM, design, outreach, or working with kids? Help us bridge the STEM gap in Louisville.</div>
          <div className="btns btns--center" data-reveal>
            <Link className="btn btn--paper" to="/members#join">Become a member</Link>
            <Link className="btn btn--ink" to="/donate">Support our work</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
