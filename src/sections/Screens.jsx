import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { findImage } from '../lib/media'

gsap.registerPlugin(ScrollTrigger)

// A wall of app screens that slides along its own diagonal while you scroll.
export default function Screens() {
  const root = useRef(null)
  const src = findImage('/Phone Gallery/wall')
  useEffect(() => {
    if (!root.current) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.screens__wall', { xPercent: -7, yPercent: -13 }, { xPercent: 7, yPercent: 13, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.5 } })
    }, root)
    return () => mm.revert()
  }, [])
  if (!src) return null
  return (
    <section className="screens" aria-labelledby="screens-t" ref={root}>
      <div className="wrap">
        <h2 id="screens-t">App design</h2>
        <p>Health, culture and energy, drawn screen by screen.</p>
      </div>
      <img className="screens__wall" src={src} width="1735" height="2000" alt="A diagonal wall of mobile app screens, including Taksu Usada, EduVerse and Nuva" loading="lazy" />
    </section>
  )
}
