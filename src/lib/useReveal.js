import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// One treatment per role:
// data-rise  titles rise out of a mask        data-open  pictures open like a shutter and drift inside the frame
// data-read  text lights up as you read it    data-row   list rows settle in, one after another
// data-head  section headings open from the middle    data-flip, data-slide  the awards showcase
export function useReveal() {
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const each = (q, fn) => gsap.utils.toArray(q).forEach(fn)
      each('[data-rise] > span', (el) =>
        gsap.from(el, { yPercent: 105, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el.parentElement, start: 'top 88%' } }))
      each('[data-open]', (el) => {
        gsap.from(el, { clipPath: 'inset(16% 12% 16% 12% round 20px)', duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } })
        gsap.fromTo(el.firstElementChild, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      each('[data-read]', (el) =>
        gsap.from(el.children, { opacity: 0.5, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: 0.4 } }))
      each('[data-head]', (el) =>
        gsap.from(el, { clipPath: 'inset(0% 50% 0% 50% round 99px)', duration: 1.1, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 88%' } }))
      // Awards: pictures turn like a page as they come in, text slides from the other side.
      each('.win', (el, i) => {
        const side = i % 2 ? 1 : -1
        const st = { trigger: el, start: 'top 95%', end: 'top 35%', scrub: 0.6 }
        gsap.from(el.querySelector('[data-flip]'), { rotationY: side * -55, x: side * 80, opacity: 0.2, transformPerspective: 1200, ease: 'power2.out', scrollTrigger: st })
        gsap.from(el.querySelector('[data-slide]'), { x: side * -70, opacity: 0, ease: 'power2.out', scrollTrigger: st })
      })
      each('[data-polaroid]', (el) =>
        gsap.fromTo(el, { rotation: -12, y: 70 }, { rotation: 4, y: -30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5 } }))
      each('.journey__list', (el) =>
        gsap.fromTo(el, { '--drawn': 0 }, { '--drawn': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 55%', scrub: 0.4 } }))
      gsap.fromTo('.nav', { '--read': 0 }, { '--read': 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } })
      const rows = gsap.utils.toArray('[data-row]')
      gsap.set(rows, { y: 34, opacity: 0 })
      ScrollTrigger.batch(rows, { start: 'top 92%', once: true, onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.07, overwrite: true }) })
    })
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => mm.revert()
  }, [])
}
