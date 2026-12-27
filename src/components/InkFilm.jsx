import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP, REDUCED } from '../lib/gsap'
import { seeded } from '../lib/ink'
import { STATS } from '../data'

/*
  The homepage opening: a pinned, scroll-scrubbed "film" in five hand-inked panels.
  1 a finger presses START  ->  2 eyes behind a slit, camera dives into a pupil
  3 three tubes fill (Explore / Educate / Empower)  ->  4 a pour; stats count up
  5 the flask overflows, pull back to reveal the school + call to action
*/

const CAPTIONS = [
  [0, 1, '<strong>One push</strong> is all it takes.'],
  [1.8, 2, '<strong>Curiosity</strong> starts young. Every kid deserves to see what STEM can do.'],
  [3.95, 3, 'Three ingredients. One mission: <strong>break the barriers</strong> to STEM.'],
  [4.6, 3, '<strong>Explore.</strong> Hands-on workshops in Louisville classrooms.'],
  [5.1, 3, '<strong>Educate.</strong> High schoolers teaching the next generation.'],
  [5.6, 3, '<strong>Empower.</strong> Kits, a research journal, and a voice for young scientists.'],
  [6.1, 4, 'Students fuel it. <strong>Kids feel it.</strong>'],
  [8.7, 5, 'Built <strong>by students</strong>, for students.'],
]
const TUBES = [
  { x: 560, color: '#3ba9f1', label: 'EXPLORE' },
  { x: 800, color: '#64b743', label: 'EDUCATE' },
  { x: 1040, color: '#f5c518', label: 'EMPOWER' },
]

// Tall screens zoom each drawing in on its subject instead of shrinking the whole wide panel.
const PHONE_VIEWS = {
  1: '400 -80 800 900', 2: '340 0 920 900', 3: '350 0 900 900', 4: '580 -60 800 900', 5: '340 -88 920 900',
}

function Eye({ x, flip }) {
  return (
    <g transform={`translate(${x} 450)${flip ? ' scale(-1 1)' : ''}`}>
      <path d="M-150 -128 Q0 -186 150 -128" fill="none" stroke="#111" strokeWidth="18" strokeLinecap="round" />
      <path d="M-150 -120 Q0 -170 150 -120 L150 -90 Q0 -130 -150 -96 Z" fill="url(#hatch)" opacity=".6" />
      <use href="#eyeShape" fill="#fff" />
      <g clipPath="url(#eyeClip)">
        <g className="look">
          <circle r="74" fill="#fff" stroke="#111" strokeWidth="6" />
          <circle r="74" fill="url(#hatchX)" />
          <circle r="56" fill="none" stroke="#111" strokeWidth="4" />
          <circle r="36" fill="#111" />
          <circle cx="-26" cy="-28" r="17" fill="#fff" />
          <circle cx="22" cy="20" r="7" fill="#fff" />
        </g>
        <rect x="-160" y="-110" width="320" height="70" fill="url(#hatch)" opacity=".7" />
        <rect className="lid" x="-170" y="-310" width="340" height="200" fill="#f3efe4" />
      </g>
      <path d="M-162 14 C -92 -84, 82 -102, 162 -18" fill="none" stroke="#111" strokeWidth="15" strokeLinecap="round" />
      <path d="M-154 8 l-32 -12 M-146 -8 l-28 -24 M-130 -24 l-16 -32" stroke="#111" strokeWidth="7" strokeLinecap="round" />
      <path d="M-130 30 C -70 62, 70 56, 140 -6" fill="none" stroke="#111" strokeWidth="4" />
    </g>
  )
}

export default function InkFilm() {
  const root = useRef(null)
  const [portrait, setPortrait] = useState(() => window.innerWidth < window.innerHeight * 0.9)
  useEffect(() => {
    const f = () => setPortrait(window.innerWidth < window.innerHeight * 0.9)
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  // Wide screens crop to fill; tall phones frame the subject.
  const par = portrait ? 'xMidYMid meet' : 'xMidYMid slice'
  const view = (n) => (portrait ? PHONE_VIEWS[n] : '0 0 1600 900')
  const floodX = portrait ? '50%' : '61%'

  const art = useMemo(() => {
    const r = seeded(11)
    const speed = Array.from({ length: 56 }, (_, i) => {
      const a = (i / 56) * Math.PI * 2 + (r() - 0.5) * 0.08
      const r0 = 300 + r() * 80, r1 = r0 + 220 + r() * 480, w = 0.01 + r() * 0.018
      const p = (rad, d) => `${(800 + Math.cos(a + d) * rad).toFixed(1)} ${(560 + Math.sin(a + d) * rad * 0.62).toFixed(1)}`
      return `M${p(r0, 0)} L${p(r1, w)} L${p(r1, -w)} Z`
    })
    const streaks = Array.from({ length: 200 }, () => {
      const x = r() * 1600, y = -100 + r() * 600
      return { x, y, x2: x + (r() - 0.5) * 12, y2: y + 120 + r() * 520, w: 0.6 + r() * 2.6, o: 0.08 + r() * 0.42 }
    })
    const cols = Array.from({ length: 6 }, (_, i) => 452 + i * 132)
    return { speed, streaks, cols }
  }, [])

  useGSAP(() => {
    const q = (s) => root.current.querySelector(s)
    const qa = (s) => [...root.current.querySelectorAll(s)]
    const cap = q('.film__cap'), count = q('.film__count b'), bar = q('.film__bar i'), cue = q('.film__cue')

    // Idle life: fizzing bubbles and blinking eyes.
    const r = seeded(5)
    qa('.fizz').forEach((c) => {
      const top = +c.dataset.top, bot = +c.dataset.bot
      gsap.fromTo(c, { attr: { cy: bot }, opacity: 1 }, { attr: { cy: top }, opacity: 0, duration: 1.6 + r() * 1.6, repeat: -1, delay: r() * 3, ease: 'none' })
    })
    gsap.timeline({ repeat: -1, repeatDelay: 2.6 })
      .to(qa('.lid'), { attr: { y: -110 }, duration: 0.09, ease: 'power2.in' })
      .to(qa('.lid'), { attr: { y: -310 }, duration: 0.14, ease: 'power2.out' })

    // Eyes follow the pointer until the camera dives in.
    const looks = qa('.look')
    const lx = looks.map((n) => gsap.quickTo(n, 'x', { duration: 0.5, ease: 'power3' }))
    const ly = looks.map((n) => gsap.quickTo(n, 'y', { duration: 0.5, ease: 'power3' }))
    let lock = false, last = [0, 0]
    const look = (nx, ny) => { last = [nx, ny]; if (lock) nx = ny = 0; lx[0](nx * 40); lx[1](-nx * 40); ly.forEach((f) => f(ny * 18)) }
    const onMove = (e) => look((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
    window.addEventListener('pointermove', onMove)

    let lastCap = -1
    const hud = (t, progress) => {
      let idx = 0
      CAPTIONS.forEach((c, i) => { if (t >= c[0]) idx = i })
      if (idx !== lastCap) {
        lastCap = idx
        cap.innerHTML = CAPTIONS[idx][2]
        cap.classList.remove('swap'); void cap.offsetWidth; cap.classList.add('swap')
      }
      count.textContent = '0' + CAPTIONS[idx][1]
      bar.style.transform = `scaleX(${progress})`
      cue.style.opacity = t < 0.3 ? 1 : 0
      cap.style.opacity = t > 9.6 ? 0 : 1
      const was = lock; lock = t > 3
      if (lock !== was) look(...last)
    }

    const reduce = REDUCED()
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      paused: reduce,
      scrollTrigger: reduce ? undefined : {
        trigger: root.current, start: 'top top+=76', end: portrait ? '+=650%' : '+=1000%', pin: true, scrub: 1,
        onUpdate: (self) => hud(self.progress * self.animation.duration(), self.progress),
      },
    })

    // 1. A finger presses START; speed lines; green floods the panel.
    tl.from('.f-finger', { x: 520, y: -560, duration: 1, ease: 'power2.out' }, 0)
      .to('.f-finger', { y: '+=26', duration: 0.15, ease: 'power3.in' }, 1)
      .to('.f-btntop', { y: 26, duration: 0.15, ease: 'power3.in' }, 1)
      .fromTo('.f-speed', { opacity: 0, scale: 0.85, svgOrigin: '800 560' }, { opacity: 1, scale: 1, svgOrigin: '800 560', duration: 0.2, ease: 'power4.out' }, 1.12)
      .to('.film__flood', { clipPath: 'circle(150% at 50% 62%)', duration: 0.6, ease: 'power3.in' }, 1.2)
      .set('.film__s1', { autoAlpha: 0 }, 1.8)
      .set('.film__s2', { autoAlpha: 1 }, 1.8)
      .to('.film__flood', { autoAlpha: 0, duration: 0.3 }, 1.8)
      // 2. A slit opens on a pair of eyes; the camera dives into a pupil.
      .to(['.f-slit', '.f-slitframe'], { attr: { y: 260, height: 380 }, duration: 0.6, ease: 'power3.out' }, 2.0)
      .to('.f-eyezoom', { scale: 42, svgOrigin: '620 450', duration: 0.75, ease: 'power3.in' }, 3.2)
      .set('.film__s2', { autoAlpha: 0 }, 3.95)
      .set('.film__s3', { autoAlpha: 1 }, 3.95)
      // 3. Three tubes rise from the dark and fill.
      .from('.f-tubes', { y: 520, duration: 0.5, ease: 'power3.out' }, 3.95)
      .from('.f-streaks', { y: -400, duration: 2.2, ease: 'none' }, 3.95)
    qa('.f-liquid').forEach((liq, i) => {
      tl.to(liq, { attr: { transform: 'translate(0 90)' }, duration: 0.5, ease: 'power1.inOut' }, 4.5 + i * 0.5)
        .to(qa('.f-tlabel')[i], { opacity: 1, duration: 0.2 }, 4.7 + i * 0.5)
    })
    tl.to('.film__s3', { autoAlpha: 0, duration: 0.3 }, 6.1)
      .set('.film__s4', { autoAlpha: 1 }, 6.1)
      .from('.film__s4 svg', { opacity: 0, duration: 0.3 }, 6.1)
      // 4. The green tube pours into a flask; the numbers rise with it.
      .from('.f-pour', { x: -700, y: -260, rotation: 50, svgOrigin: '0 0', duration: 0.5, ease: 'power3.out' }, 6.2)
      .to('.f-stream', { attr: { height: 520 }, duration: 0.25, ease: 'power1.in' }, 6.7)
      .to('.f-flaskliquid', { attr: { transform: 'translate(0 160)' }, duration: 1.2, ease: 'none' }, 6.9)
    qa('.film__stat strong').forEach((c, i) => {
      const o = { v: 0 }, s = STATS[i]
      tl.fromTo(c.parentElement, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.15, ease: 'back.out(3)' }, 6.95 + i * 0.38)
        .to(o, { v: s.value, duration: 0.35, ease: 'power1.out', onUpdate: () => { c.textContent = (s.prefix || '') + Math.round(o.v).toLocaleString() + (s.suffix || '') } }, 6.95 + i * 0.38)
    })
    // 5. The flask overflows; pull back out of the green to reveal the school.
    tl.to('.f-flaskliquid', { attr: { transform: 'translate(0 -40)' }, duration: 0.3, ease: 'power2.in' }, 8.15)
      .set('.film__flood', { autoAlpha: 1, clipPath: `circle(0% at ${floodX} 62%)` }, 8.2)
      .to('.film__flood', { clipPath: `circle(150% at ${floodX} 62%)`, duration: 0.5, ease: 'power3.in' }, 8.2)
      .set('.film__s4', { autoAlpha: 0 }, 8.7)
      .set('.film__s5', { autoAlpha: 1 }, 8.7)
      .to('.film__flood', { autoAlpha: 0, duration: 0.2 }, 8.75)
      .fromTo('.f-school', { scale: 7, svgOrigin: '800 600' }, { scale: 1, svgOrigin: '800 600', duration: 1, ease: 'power2.out' }, 8.7)
      .fromTo('.film__cta', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, 9.6)
      .to({}, { duration: 0.5 }, 10)

    if (reduce) { tl.progress(1); hud(tl.duration(), 1) }
    return () => window.removeEventListener('pointermove', onMove)
  }, { scope: root })

  const jumpAhead = () => {
    const st = ScrollTrigger.getAll().find((s) => s.trigger === root.current)
    if (st) window.scrollTo({ top: st.start + (st.end - st.start) * 0.23, behavior: 'smooth' })
  }
  // svgOrigin is in the parent's coordinates: the base of the clicked tube.
  const shake = (e, t) => {
    gsap.to(e.currentTarget, { keyframes: { rotation: [-7, 6, -4, 2, 0] }, duration: 0.6, svgOrigin: `${t.x} 600` })
  }

  return (
    <section className={portrait ? 'film film--tall' : 'film'} ref={root} aria-label="STEMY, told in five panels">
      {/* 1. press start */}
      <div className="film__scene film__s1">
        <svg viewBox={view(1)} preserveAspectRatio={par} aria-hidden="true">
          <rect x="-400" y="-1400" width="2400" height="3600" fill="url(#dotsS)" opacity=".16" />
          <g className="f-speed" opacity="0">{art.speed.map((d, i) => <path key={i} d={d} fill="#111" />)}</g>
          <g className="clickable" onClick={jumpAhead}>
            <ellipse cx="800" cy="700" rx="320" ry="70" fill="url(#dots)" opacity=".55" />
            <path d="M540 600 L540 650 A260 80 0 0 0 1060 650 L1060 600 Z" fill="#1c1c1c" stroke="#111" strokeWidth="6" />
            <ellipse cx="800" cy="600" rx="260" ry="80" fill="#2b2b2b" stroke="#111" strokeWidth="6" />
            <ellipse cx="800" cy="600" rx="260" ry="80" fill="url(#hatchW)" opacity=".25" />
            <g className="f-btntop">
              <path d="M600 556 L600 592 A200 60 0 0 0 1000 592 L1000 556 Z" fill="#3f8a26" stroke="#111" strokeWidth="6" />
              <path d="M880 600 A200 60 0 0 0 1000 592 L1000 556 L880 570Z" fill="url(#hatch)" opacity=".5" />
              <ellipse cx="800" cy="556" rx="200" ry="60" fill="#64b743" stroke="#111" strokeWidth="6" />
              <path d="M650 540 A170 45 0 0 1 760 508" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".8" />
              <text transform="translate(800 576) scale(1 .42)" textAnchor="middle" fontFamily="Lato" fontWeight="900" fontSize="96" letterSpacing="6" fill="#111">START</text>
            </g>
          </g>
          <g transform="translate(800 548)">
            <g className="f-finger">
              <g transform="rotate(28)" filter="url(#ink)">
                <use href="#fingerShape" fill="#fff" stroke="#111" strokeWidth="7" />
                <g clipPath="url(#fingerClip)"><rect x="16" y="-1300" width="44" height="1320" fill="url(#hatch)" /></g>
                <path d="M-34 -34 Q-36 -104 0 -110 Q36 -104 34 -34 Q0 -16 -34 -34Z" fill="#fff" stroke="#111" strokeWidth="4" />
                <path d="M-20 -88 Q0 -96 20 -88" fill="none" stroke="#111" strokeWidth="2.5" />
                <path d="M-34 -270 Q0 -256 34 -270 M-26 -286 Q0 -276 26 -286" fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" />
                <path d="M-34 -520 Q0 -506 34 -520 M-24 -536 Q0 -528 24 -536" fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" />
                <rect x="-90" y="-1300" width="180" height="520" fill="#111" />
                <rect x="-90" y="-800" width="180" height="26" fill="#64b743" stroke="#111" strokeWidth="5" />
              </g>
            </g>
          </g>
        </svg>
      </div>

      {/* 2. the eyes */}
      <div className="film__scene film__s2">
        <svg viewBox={view(2)} preserveAspectRatio={par} aria-hidden="true">
          <g className="f-eyezoom">
            <rect x="-400" y="-1200" width="2400" height="3300" fill="#64b743" />
            <rect x="-400" y="-1200" width="2400" height="3300" fill="url(#hatch)" opacity=".16" />
            <clipPath id="filmSlit"><rect className="f-slit" x="230" y="450" width="1140" height="0" /></clipPath>
            <g clipPath="url(#filmSlit)">
              <rect x="230" y="200" width="1140" height="500" fill="#f3efe4" />
              <rect x="230" y="200" width="1140" height="500" fill="url(#dotsS)" opacity=".25" />
              <Eye x={620} />
              <Eye x={980} flip />
            </g>
            <rect className="f-slitframe" x="230" y="450" width="1140" height="0" fill="none" stroke="#111" strokeWidth="18" />
          </g>
        </svg>
      </div>

      {/* 3. three tubes */}
      <div className="film__scene film__s3">
        <svg viewBox={view(3)} preserveAspectRatio={par} aria-hidden="true">
          <g transform={portrait ? 'translate(0 -500) scale(1 1.7)' : undefined}>
            <g className="f-streaks" filter="url(#rough)">
              {art.streaks.map((s, i) => <line key={i} x1={s.x} y1={s.y} x2={s.x2} y2={s.y2} stroke="#fff" strokeWidth={s.w} opacity={s.o} strokeLinecap="round" />)}
            </g>
          </g>
          <g className="f-tubes">
            {TUBES.map((t) => (
              <g key={t.x} transform={`translate(${t.x} 220)`} className="clickable" onClick={(e) => shake(e, t)}>
                <g clipPath="url(#tubeClip)">
                  <rect className="f-liquid" x="-42" y="0" width="84" height="390" fill={t.color} transform="translate(0 390)" />
                  <rect x="10" y="0" width="34" height="390" fill="url(#hatch)" opacity=".45" />
                  {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} className="fizz" data-top="60" data-bot="370" cx={-26 + k * 10} cy="370" r={3 + (k % 3) * 2} fill="none" stroke="#111" strokeWidth="2.5" />)}
                </g>
                <use href="#tubeShape" fill="none" stroke="#fff" strokeWidth="6" />
                <path d="M-26 20 L-26 300" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".55" />
                <ellipse cy="0" rx="52" ry="11" fill="#0f0f0f" stroke="#fff" strokeWidth="6" />
              </g>
            ))}
            <rect x="440" y="470" width="720" height="44" fill="#f3efe4" stroke="#111" strokeWidth="5" />
            <rect x="440" y="470" width="720" height="44" fill="url(#hatch)" opacity=".35" />
            <rect x="380" y="612" width="840" height="26" fill="#f3efe4" stroke="#111" strokeWidth="5" />
            <rect x="380" y="638" width="840" height="76" fill="#1d1d1d" stroke="#f3efe4" strokeWidth="4" />
            <rect x="380" y="638" width="840" height="76" fill="url(#hatchW)" opacity=".35" />
            <rect x="462" y="514" width="22" height="98" fill="#f3efe4" stroke="#111" strokeWidth="4" />
            <rect x="1116" y="514" width="22" height="98" fill="#f3efe4" stroke="#111" strokeWidth="4" />
            <g fontFamily="Lato" fontWeight="900" fontSize="30" letterSpacing="4" fill="#fff" textAnchor="middle">
              {TUBES.map((t) => <text key={t.x} className="f-tlabel" x={t.x} y="688" opacity="0">{t.label}</text>)}
            </g>
          </g>
        </svg>
      </div>

      {/* 4. the pour */}
      <div className="film__scene film__s4">
        <svg viewBox={view(4)} preserveAspectRatio={par} aria-hidden="true">
          <circle cx="980" cy="540" r="520" fill="url(#dots)" opacity=".18" />
          <ellipse cx="980" cy="785" rx="300" ry="34" fill="url(#hatch)" opacity=".6" />
          <g clipPath="url(#flaskClip)">
            <rect width="1600" height="900" fill="#fff" />
            <rect className="f-stream" x="972" y="250" width="18" height="0" fill="#64b743" stroke="#111" strokeWidth="3" />
            <g className="f-flaskliquid" transform="translate(0 480)">
              <path d="M700 300 Q780 284 860 300 T1020 300 T1180 300 T1340 300 V900 H700 Z" fill="#64b743" />
              <rect x="1060" y="300" width="180" height="600" fill="url(#hatch)" opacity=".35" />
            </g>
            {Array.from({ length: 12 }, (_, k) => <circle key={k} className="fizz" data-top="440" data-bot="760" cx={810 + k * 30} cy="760" r={4 + (k % 4) * 2.5} fill="none" stroke="#111" strokeWidth="2.5" />)}
          </g>
          <use href="#flaskShape" fill="none" stroke="#111" strokeWidth="8" strokeLinejoin="round" />
          <path d="M800 728 L930 470" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity=".8" />
          <rect x="926" y="286" width="108" height="22" rx="6" fill="#f3efe4" stroke="#111" strokeWidth="6" />
          <g transform="translate(982 246)">
            <g className="f-pour" transform="rotate(115)">
              <g clipPath="url(#tubeClip)">
                <rect x="-42" y="0" width="84" height="150" fill="#64b743" />
                <rect x="10" y="0" width="34" height="390" fill="url(#hatch)" opacity=".4" />
              </g>
              <use href="#tubeShape" fill="#ffffff22" stroke="#111" strokeWidth="6" />
              <ellipse cy="0" rx="52" ry="11" fill="#f3efe4" stroke="#111" strokeWidth="6" />
            </g>
          </g>
        </svg>
        <div className="film__stats">
          {STATS.map((s) => <div className="film__stat" key={s.label}><strong>0</strong><span>{s.label}</span></div>)}
        </div>
      </div>

      {/* 5. the school */}
      <div className="film__scene film__s5">
        <svg viewBox={view(5)} preserveAspectRatio={par} aria-hidden="true">
          <rect x="-1600" y="-1400" width="4800" height="3600" fill="url(#dotsS)" opacity=".2" />
          <g transform="translate(120 172) scale(.85)">
            <g className="f-school" filter="url(#ink)">
              <rect x="420" y="430" width="760" height="330" fill="#64b743" />
              <rect x="420" y="430" width="760" height="330" fill="url(#hatch)" opacity=".15" />
              <path d="M380 380 L800 230 L1220 380 Z" fill="#fff" stroke="#111" strokeWidth="7" strokeLinejoin="round" />
              <path d="M440 372 L800 250 L1160 372 Z" fill="url(#hatchX)" opacity=".35" />
              <text x="800" y="356" textAnchor="middle" fontFamily="Lato" fontWeight="900" fontSize="74" letterSpacing="6" fill="#64b743" stroke="#111" strokeWidth="3">STEMY</text>
              <rect x="370" y="380" width="860" height="50" fill="#fff" stroke="#111" strokeWidth="7" />
              <rect x="370" y="410" width="860" height="20" fill="url(#hatch)" />
              {art.cols.map((x) => (
                <g key={x}>
                  <rect x={x - 6} y="430" width="82" height="22" fill="#fff" stroke="#111" strokeWidth="5" />
                  <rect x={x} y="452" width="70" height="290" fill="#fff" stroke="#111" strokeWidth="5" />
                  <rect x={x + 40} y="452" width="30" height="290" fill="url(#hatchV)" />
                  <rect x={x - 6} y="740" width="82" height="20" fill="#fff" stroke="#111" strokeWidth="5" />
                </g>
              ))}
              <rect x="360" y="760" width="880" height="30" fill="#fff" stroke="#111" strokeWidth="6" />
              <rect x="320" y="790" width="960" height="30" fill="#fff" stroke="#111" strokeWidth="6" />
              <rect x="280" y="820" width="1040" height="40" fill="#fff" stroke="#111" strokeWidth="6" />
              <rect x="280" y="840" width="1040" height="20" fill="url(#hatch)" />
            </g>
          </g>
        </svg>
        <div className="film__cta">
          <h1 className="shout">exploring, educating, empowering.</h1>
          <div className="btns">
            <Link className="btn" to="/members#join">Become a member</Link>
            <Link className="btn btn--paper" to="/programs">See our programs</Link>
          </div>
        </div>
      </div>

      <div className="film__flood" />
      <div className="film__hud">
        <span className="film__title">Student-driven STEM · Louisville</span>
        <span className="film__count"><b>01</b> / 05</span>
        <span className="film__cue">Scroll</span>
        <p className="film__cap" aria-live="polite"><strong>One push</strong> is all it takes.</p>
        <div className="film__bar"><i /></div>
      </div>
    </section>
  )
}
