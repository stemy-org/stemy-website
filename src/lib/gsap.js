import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const REDUCED = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Shared scroll effects for any page, driven by data attributes:
 *   data-split             heading words pop in like comic lettering
 *   data-reveal            fade + rise into view
 *   data-stagger           child panels slap down one after another
 *   data-parallax="0.15"   drift at a different rate while scrolling
 *   data-spin              slowly rotate (speed lines) while the section scrolls
 *   data-count="2500"      count up when visible (data-prefix / data-suffix)
 */
export function useScrollFx(scope, deps = []) {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray('[data-split]').forEach((el) => {
        gsap.from(el.querySelectorAll('.w > span'), {
          autoAlpha: 0, scale: 0.3, rotation: () => gsap.utils.random(-14, 14),
          duration: 0.6, ease: 'back.out(2.2)', stagger: 0.07, delay: 0.15,
        })
      })

      gsap.set('[data-reveal]', { autoAlpha: 0, y: 40 })
      ScrollTrigger.batch(scope.current.querySelectorAll('[data-reveal]'), {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }),
      })

      gsap.utils.toArray('[data-stagger]').forEach((group) => {
        gsap.from(group.children, {
          autoAlpha: 0, y: 60, scale: 0.85, rotation: () => gsap.utils.random(-6, 6),
          duration: 0.7, ease: 'back.out(1.6)', stagger: 0.07,
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
        })
      })

      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const amt = parseFloat(el.dataset.parallax || '0.15') * 100
        gsap.fromTo(el, { yPercent: -amt / 2 }, {
          yPercent: amt / 2, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      gsap.utils.toArray('[data-spin]').forEach((el) => {
        gsap.to(el, {
          rotation: 28, transformOrigin: '50% 50%', ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top top+=76', end: 'bottom top', scrub: true },
        })
      })
    })

    // Counters run regardless of motion preference (reduced motion jumps straight to the value).
    gsap.utils.toArray('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count)
      const fmt = (n) => `${el.dataset.prefix || ''}${Math.round(n).toLocaleString()}${el.dataset.suffix || ''}`
      if (REDUCED()) { el.textContent = fmt(end); return }
      const obj = { n: 0 }
      el.textContent = fmt(0)
      gsap.to(obj, {
        n: end, duration: 2, ease: 'power2.out',
        onUpdate: () => { el.textContent = fmt(obj.n) },
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })
  }, { scope, dependencies: deps, revertOnUpdate: true })
}
