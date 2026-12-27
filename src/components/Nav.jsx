import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV, LOGO } from '../data'
import { REDUCED } from '../lib/gsap'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const isActive = (item) =>
    item.to === '/' ? pathname === '/' :
    pathname.startsWith(item.to) || item.children?.some((c) => pathname.startsWith(c.to))

  // Logo always takes you home; if you're already home, it glides back to the top.
  const goHome = (e) => {
    setOpen(false)
    if (pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: REDUCED() ? 'auto' : 'smooth' })
    }
  }

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__inner">
        <Link to="/" className="nav__logo" aria-label="STEMY home" onClick={goHome}>
          <img src={LOGO} alt="STEMY" width="232" height="52" />
        </Link>
        <button className="nav__toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          <span /><span /><span />
          <span className="sr">Menu</span>
        </button>
        <nav id="site-nav" aria-label="Site">
          <ul className="nav__list" onClick={(e) => { if (e.target.closest('a')) setOpen(false) }}>
            {NAV.map((item) => (
              <li key={item.to} className={`nav__item ${isActive(item) ? 'is-active' : ''}`}>
                <NavLink to={item.to} end={item.to === '/'}>{item.label}</NavLink>
                {item.children && (
                  <ul className="nav__sub">
                    {item.children.map((c) => (
                      <li key={c.to}><NavLink to={c.to} end>{c.label}</NavLink></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
