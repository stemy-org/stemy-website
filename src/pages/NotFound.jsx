import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useScrollFx } from '../lib/gsap'
import Split from '../components/Split'
import { SpeedLines } from '../components/Ink'

export default function NotFound() {
  const root = useRef(null)
  useScrollFx(root)
  return (
    <div ref={root}>
      <section className="cover cover--plain notfound" style={{ '--cx': '50%' }}>
        <SpeedLines className="cover__lines" seed={404} spin />
        <div className="wrap narrow center" style={{ position: 'relative' }}>
          <Split text="Whoops!?" className="shout" />
          <p className="narr" style={{ display: 'inline-block', margin: '10px 0 0' }}>That page may have moved. Fellows are now on our Members page.</p>
          <div className="btns btns--center">
            <Link className="btn" to="/">Back home</Link>
            <Link className="btn btn--paper" to="/members">Members</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
