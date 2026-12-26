import { Link } from 'react-router-dom'
import { CONTACT, SOCIAL, NAV, LOGO } from '../data'

export function Socials() {
  return (
    <ul className="socials">
      {SOCIAL.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}
    </ul>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__big" aria-hidden="true">STEM + <b>YOUTH</b></p>
        <div className="footer__grid">
          <div>
            <Link to="/" className="footer__logo" aria-label="STEMY home"><img src={LOGO} alt="STEMY" width="152" height="34" /></Link>
            <p>An entirely student-run 501(c)(3) nonprofit breaking gender, racial, and socioeconomic barriers in STEM.</p>
          </div>
          <div>
            <h3>Join us!</h3>
            <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br />{CONTACT.city}</p>
            <Socials />
          </div>
          <div>
            <h3>Explore</h3>
            <ul className="footer__links">
              {NAV.filter((n) => n.to !== '/').map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
            </ul>
          </div>
        </div>
        <div className="footer__legal">
          <span>© {new Date().getFullYear()} STEMY. All rights reserved.</span>
          <span>Louisville, Kentucky</span>
        </div>
      </div>
    </footer>
  )
}
