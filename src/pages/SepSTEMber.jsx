import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useScrollFx } from '../lib/gsap'
import { IMAGES, CONTACT, fill } from '../data'
import PageHero from '../components/PageHero'
import Split from '../components/Split'

const STEPS = [
  { n: '01', title: 'Teams form', text: 'STEMY members split into several teams at the start of September.' },
  { n: '02', title: 'Spread the word', text: 'Each team reaches out to family, friends, and the community to raise awareness and donations.' },
  { n: '03', title: 'Fund the year', text: 'Every dollar goes to materials for the new school year’s workshops.' },
]

export default function SepSTEMber() {
  const root = useRef(null)
  useScrollFx(root)
  return (
    <div ref={root}>
      <PageHero kicker="Events · Annual fundraiser" title="sepSTEMber" image={fill(IMAGES.sepstember2, 900, 990)}
        intro="STEMY’s September fundraiser to fund our workshops for the new school year." />

      <section className="section"><div className="wrap">
        <div className="sec-head"><h2 className="h2" data-reveal>How it <em>works</em></h2></div>
        <div className="steps" data-stagger>
          {STEPS.map((s) => <article key={s.n} className="panel step"><span>{s.n}</span><h3>{s.title}</h3><p>{s.text}</p></article>)}
        </div>
      </div></section>

      <section className="section section--green"><div className="wrap narrow center">
        <Split as="h2" text="Goals beaten, two years running" className="shout" />
        <p className="bubble" data-reveal style={{ display: 'inline-block', marginTop: 20 }}>In 2024 and 2025, sepSTEMber had its most successful years yet, beating our goals of $2,024 and $2,025 by hundreds of dollars.</p>
        <div className="btns btns--center" data-reveal>
          <a className="btn btn--paper" href={CONTACT.donateUrl} target="_blank" rel="noreferrer">Donate</a>
          <Link className="btn btn--ink" to="/programs/funding">Meet the Funding team</Link>
        </div>
      </div></section>
    </div>
  )
}
