import { useRef } from 'react'
import { useScrollFx } from '../lib/gsap'
import { PROGRAMS } from '../data'
import PageHero from '../components/PageHero'
import { ProgramCover } from '../components/Ink'

function ProgramGroup({ title, text, kind }) {
  return (
    <section className="section"><div className="wrap">
      <div className="sec-head"><h2 className="h2" data-reveal>{title}</h2><p data-reveal>{text}</p></div>
      <ul className="covers" data-stagger>
        {PROGRAMS.map((p, i) => p.kind === kind && <li key={p.slug}><ProgramCover p={p} i={i} /></li>)}
      </ul>
    </div></section>
  )
}

export default function Programs() {
  const root = useRef(null)
  useScrollFx(root)
  return (
    <div ref={root}>
      <PageHero kicker="Programs" title="Explore. Educate. Empower."
        intro="STEMY’s programs bring STEM education and opportunities to Louisville youth. Workshops teach in the community; departments keep STEMY running." />
      <ProgramGroup kind="Workshop" title="Workshops" text="Our outreach programs teach students fascinating STEM concepts through engaging, hands-on activities with real-world applications." />
      <ProgramGroup kind="Department" title="Departments" text="Departments work within STEMY to coordinate fundraising, design, and marketing so every workshop can happen." />
    </div>
  )
}
