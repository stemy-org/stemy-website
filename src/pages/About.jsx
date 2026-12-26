import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, useScrollFx, MOTION_OK } from '../lib/gsap'
import { IMAGES, STORY, fill } from '../data'
import PageHero from '../components/PageHero'

export default function About() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo('.tl__line i', { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.tl', start: 'top 60%', end: 'bottom 60%', scrub: true },
      })
      gsap.utils.toArray('.tl__item').forEach((el) => {
        const right = el.classList.contains('is-right')
        gsap.from(el, {
          autoAlpha: 0, x: right ? 80 : -80, rotation: right ? 4 : -4, duration: 0.8, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        })
      })
    })
  }, { scope: root })
  useScrollFx(root)

  return (
    <div ref={root}>
      <PageHero kicker="About us · Our story" title="STEM + Youth = STEMY" image={fill(IMAGES.about, 900, 990)}
        intro="STEMY is an entirely student-run nonprofit on a mission to break entrenched racial, gender, and socioeconomic barriers in science, technology, engineering, and mathematics." />

      <section className="section">
        <div className="wrap narrow">
          <p className="tag" data-reveal>Who we are</p>
          <p className="lead" data-reveal>As a youth-driven organization of passionate high school STEM students, we are uniquely equipped to build enthusiasm and connect with our STEM-disadvantaged peers. Through peer-to-peer workshops with elementary and middle schoolers, a formal scientific journal, and science kits, we’ve directly reached over <em>2,500 students</em>.</p>
        </div>
      </section>

      <section className="section section--paper2">
        <div className="wrap">
          <div className="sec-head"><h2 className="h2" data-reveal>How we got <em>here</em></h2></div>
          <div className="tl">
            <div className="tl__line" aria-hidden="true"><i /></div>
            {STORY.map((s, i) => (
              <article key={s.year} className={`tl__item ${i % 2 ? 'is-right' : ''}`}>
                <div className="panel"><p className="tl__year">{s.year}</p><h3>{s.title}</h3><p>{s.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--top" data-stagger>
          <div className="panel" style={{ padding: 32 }}>
            <h2 className="h2">Stay in the loop</h2>
            <p>Want updates on what STEMY is doing? Send us a note and we’ll add you to our mailing list.</p>
            <Link to="/contact" className="btn">Join the mailing list</Link>
          </div>
          <div className="panel" style={{ padding: 32, background: 'var(--green)' }}>
            <h2 className="h2">Meet the team</h2>
            <p>Every program at STEMY is planned and taught by high school students from across Louisville.</p>
            <Link to="/members" className="btn btn--paper">Our members</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
