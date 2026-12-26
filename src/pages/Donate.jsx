import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useScrollFx } from '../lib/gsap'
import { PROGRAMS, CONTACT } from '../data'
import { accentVars } from '../lib/ink'
import PageHero from '../components/PageHero'
import Split from '../components/Split'

const USES = [
  { slug: 'tech-workshop', text: 'Materials for every session, from circuitry and 3D printing filament to snacks.' },
  { slug: 'stemechanics', text: 'Balsa wood, tri-folds, and building supplies for hands-on engineering projects.' },
  { slug: 'math-a-maniacs', text: 'Activity materials that make every math lesson hands-on.' },
  { slug: 'innovation', text: 'Design software, printing, and publication of each new edition of student research.' },
  { slug: 'science-kits', text: 'Lab materials such as pipettes, food coloring, and testing vials, plus our own laser-cut pieces.' },
]

export default function Donate() {
  const root = useRef(null)
  useScrollFx(root)
  return (
    <div ref={root}>
      <PageHero kicker="Donate" title="Where your donations go"
        intro="Every donation funds the materials our five programs need to keep teaching STEM across Louisville." />

      <section className="section"><div className="wrap">
        <ul className="uses" data-stagger>
          {USES.map((u) => {
            const p = PROGRAMS.find((x) => x.slug === u.slug)
            return <li key={u.slug} style={accentVars(p.color)}><Link to={`/programs/${p.slug}`}>{p.name} →</Link><p>{u.text}</p></li>
          })}
        </ul>
      </div></section>

      <section className="section section--green"><div className="wrap narrow center">
        <Split as="h2" text="Donate today" className="shout" />
        <p className="bubble" data-reveal style={{ display: 'inline-block', marginTop: 20 }}>STEMY is a 501(c)(3) nonprofit. Gifts of $200 or more are recognized on our sponsors page for a year.</p>
        <div className="btns btns--center" data-reveal>
          <a className="btn btn--paper" href={CONTACT.donateUrl} target="_blank" rel="noreferrer">Donate today</a>
          <Link className="btn btn--ink" to="/sponsors">Our sponsors</Link>
        </div>
      </div></section>
    </div>
  )
}
