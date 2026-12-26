import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { gsap, useGSAP, useScrollFx, MOTION_OK } from '../lib/gsap'
import { PROGRAMS, fill } from '../data'
import { accentVars, issueNo } from '../lib/ink'
import PageHero from '../components/PageHero'
import { InkPhoto } from '../components/Ink'
import NotFound from './NotFound'

export default function ProgramDetail() {
  const { slug } = useParams()
  return <Program key={slug} slug={slug} />
}

function Program({ slug }) {
  const root = useRef(null)
  const idx = PROGRAMS.findIndex((p) => p.slug === slug)
  const p = PROGRAMS[idx]
  const next = PROGRAMS[(idx + 1) % PROGRAMS.length]

  useGSAP(() => {
    if (!p?.timeline) return
    gsap.matchMedia().add(MOTION_OK, () => {
      const st = { trigger: '.wt', start: 'top 75%', end: 'bottom 55%', scrub: true }
      gsap.fromTo('.wt__bar i', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: st })
      gsap.from('.wt__stop', { autoAlpha: 0, y: 40, rotation: -4, stagger: 0.15, ease: 'back.out(1.6)', scrollTrigger: { ...st } })
    })
  }, { scope: root })
  useScrollFx(root)

  if (!p) return <NotFound />

  return (
    <div ref={root} style={accentVars(p.color)}>
      <PageHero kicker={`Issue ${issueNo(idx)} · ${p.kind}`} title={p.name} intro={p.tagline} image={fill(p.images[0], 900, 990)} accent={p.color} />

      <section className="section"><div className="wrap narrow prose">
        {p.body.map((para, i) => <p key={i} className={i === 0 ? 'lead' : ''} data-reveal>{para}</p>)}
        {p.note && <p className="narr" data-reveal>{p.note}</p>}
      </div></section>

      {p.timeline && (
        <section className="section section--paper2"><div className="wrap">
          <h2 className="h2" data-reveal>Workshops and <em>themes</em></h2>
          <div className="wt">
            <div className="wt__bar" aria-hidden="true"><i /></div>
            <ol className="wt__stops">
              {p.timeline.map((t) => (
                <li className="wt__stop" key={t.date}>
                  <div className="panel"><span className="wt__date">{t.date}</span><strong>{t.theme}</strong><span>{t.place}</span></div>
                </li>
              ))}
            </ol>
          </div>
        </div></section>
      )}

      {p.links && (
        <section className="section section--paper2"><div className="wrap">
          <h2 className="h2" data-reveal>Past <em>editions</em></h2>
          <ul className="editions" data-stagger>
            {p.links.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer">{l.label}<span>Read PDF</span></a></li>)}
          </ul>
        </div></section>
      )}

      {p.images.length > 1 && (
        <section className="section"><div className="wrap">
          <div className="gallery" data-stagger>
            {p.images.slice(1).map((im) => <figure key={im}><InkPhoto src={fill(im, 900, 640)} alt={`${p.name} workshop`} /></figure>)}
          </div>
        </div></section>
      )}

      <section className="next">
        <Link to={`/programs/${next.slug}`} className="wrap next__link" style={accentVars(next.color)}>
          <span>Next issue</span><strong>{next.name} →</strong>
        </Link>
      </section>
    </div>
  )
}
