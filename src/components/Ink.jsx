import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { fill } from '../data'
import { seeded, accentVars, issueNo } from '../lib/ink'

/** Shared SVG textures, clip shapes and filters. Rendered once in App. */
export function InkDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="#111" strokeWidth="2" /></pattern>
        <pattern id="hatchX" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9M0 0H9" stroke="#111" strokeWidth="1.6" /></pattern>
        <pattern id="hatchV" width="7" height="7" patternUnits="userSpaceOnUse"><line x1="1" y1="0" x2="1" y2="7" stroke="#111" strokeWidth="1.6" /></pattern>
        <pattern id="hatchW" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#fff" strokeWidth="1.6" /></pattern>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="6" cy="6" r="2.1" fill="#111" /></pattern>
        <pattern id="dotsS" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="4" cy="4" r="1.2" fill="#111" /></pattern>
        <filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="4" /></filter>
        <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".02 .5" numOctaves="2" seed="9" /><feDisplacementMap in="SourceGraphic" scale="9" /></filter>
        <path id="tubeShape" d="M-42 0 L-42 338 A42 42 0 0 0 42 338 L42 0 Z" />
        <clipPath id="tubeClip"><use href="#tubeShape" /></clipPath>
        <path id="eyeShape" d="M-150 10 C -90 -80, 80 -95, 150 -15 C 90 60, -80 70, -150 10 Z" />
        <clipPath id="eyeClip"><use href="#eyeShape" /></clipPath>
        <path id="flaskShape" d="M940 300 L940 440 L770 740 Q756 768 792 768 L1168 768 Q1204 768 1190 740 L1020 440 L1020 300 Z" />
        <clipPath id="flaskClip"><use href="#flaskShape" /></clipPath>
        <path id="fingerShape" d="M-56 -1300 L-56 -60 Q-56 10 0 10 Q56 10 56 -60 L56 -1300 Z" />
        <clipPath id="fingerClip"><use href="#fingerShape" /></clipPath>
      </defs>
    </svg>
  )
}

/** Manga speed lines radiating from the centre of the SVG. */
export function SpeedLines({ seed = 3, count = 64, color = '#111', className = '', spin }) {
  const paths = useMemo(() => {
    const r = seeded(seed)
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2 + (r() - 0.5) * 0.08
      const r0 = 170 + r() * 140, r1 = 800, w = 0.006 + r() * 0.02
      const p = (rad, d) => `${(Math.cos(a + d) * rad).toFixed(1)} ${(Math.sin(a + d) * rad).toFixed(1)}`
      return `M${p(r0, 0)} L${p(r1, w)} L${p(r1, -w)} Z`
    })
  }, [seed, count])
  return (
    <svg className={className} viewBox="-800 -800 1600 1600" aria-hidden="true" data-spin={spin ? '' : undefined}>
      <circle r="330" fill="url(#dots)" opacity=".18" />
      {paths.map((d, i) => <path key={i} d={d} fill={color} opacity={i % 3 ? 0.13 : 0.22} />)}
    </svg>
  )
}

/** A real photo drawn into the ink world: grayscale + halftone, colour returns on hover. */
export function InkPhoto({ src, alt = '', duo, className = '', parallax, ...rest }) {
  return (
    <div className={`ink-photo ${duo ? 'ink-photo--duo' : ''} ${className}`} {...rest}>
      <img src={src} alt={alt} loading="lazy" data-parallax={parallax} />
    </div>
  )
}

/** A program shown as a comic-book cover. */
export function ProgramCover({ p, i }) {
  return (
    <Link to={`/programs/${p.slug}`} className="issue" style={accentVars(p.color)}>
      <div className="issue__top"><span>Issue {issueNo(i)}</span><span>{p.kind}</span></div>
      <InkPhoto src={fill(p.images[0], 640, 480)} />
      <div className="issue__body">
        <h3>{p.name}</h3>
        <p>{p.tagline}</p>
        <span className="issue__more">Read the issue →</span>
      </div>
    </Link>
  )
}
