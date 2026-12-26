import { useEffect, useRef } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger, REDUCED } from './lib/gsap'
import { InkDefs } from './components/Ink'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Sponsors from './pages/Sponsors'
import Programs from './pages/Programs'
import ProgramDetail from './pages/ProgramDetail'
import Members from './pages/Members'
import Events from './pages/Events'
import SepSTEMber from './pages/SepSTEMber'
import Donate from './pages/Donate'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// Scroll handling, plus a green ink flood that drains away on every page change.
function RouteEffects() {
  const { pathname, hash } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) { setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 120); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  useEffect(() => {
    if (first.current) first.current = false
    else if (!REDUCED()) {
      gsap.fromTo('.wipe', { clipPath: 'circle(150% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)', duration: 0.7, ease: 'power3.inOut' })
    }
    // Images load after layout; recalc trigger positions once they have.
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
    return () => clearTimeout(t)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <InkDefs />
      <RouteEffects />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/:slug" element={<ProgramDetail />} />
          <Route path="/members" element={<Members />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/sepstember" element={<SepSTEMber />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/contact" element={<Contact />} />
          {/* Old addresses keep working */}
          <Route path="/fellows" element={<Navigate to="/members#join" replace />} />
          <Route path="/fellows-team" element={<Navigate to="/members" replace />} />
          <Route path="/about-us" element={<Navigate to="/about" replace />} />
          <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
          <Route path="/sepstember" element={<Navigate to="/events/sepstember" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <div className="wipe" aria-hidden="true" />
    </>
  )
}
