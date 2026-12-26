import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useScrollFx } from '../lib/gsap'
import { IMAGES, fill } from '../data'
import PageHero from '../components/PageHero'
import { InkPhoto } from '../components/Ink'

export default function Events() {
  const root = useRef(null)
  useScrollFx(root)
  return (
    <div ref={root}>
      <PageHero kicker="Events" title="STEMY’s events" intro="Take a look at the events we host every year." />
      <section className="section"><div className="wrap">
        <div className="sec-head"><h2 className="h2" data-reveal><em>Fundraisers</em></h2></div>
        <Link to="/events/sepstember" className="feature" data-reveal>
          <InkPhoto src={fill(IMAGES.sepstember, 1200, 700)} />
          <div className="feature__body">
            <p className="tag">Every September</p>
            <h3>sepSTEMber</h3>
            <p>Our annual fundraiser for the new school year’s workshops. Member teams compete to raise awareness and funds.</p>
            <span className="issue__more">See the fundraiser →</span>
          </div>
        </Link>
      </div></section>
    </div>
  )
}
