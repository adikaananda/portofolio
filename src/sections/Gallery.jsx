import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Viewer from '../components/Viewer'
import { gallery } from '../data/site'
import { findImage } from '../lib/media'

const vars = (p) => {
  const [x, y, w, t] = p.at
  const [px, py, pw, pt] = p.phone ?? [0, 0, 0, 0]
  return { '--r': p.r, '--dx': x, '--dy': y, '--dw': w, '--dt': `${t}deg`, '--px': px, '--py': py, '--pw': pw, '--pt': `${pt}deg` }
}

// The photos arrive as a pile and spread into a collage while you scroll.
// CSS holds the finished collage, so it is complete without any motion.
export default function Gallery() {
  const root = useRef(null)
  const [view, setView] = useState(null)
  const shots = gallery.photos.map((p) => ({ src: findImage(`/documentation/${p.photo}`), alt: p.alt, caption: p.caption })).filter((s) => s.src)

  useEffect(() => {
    const el = root.current
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      el.classList.add('is-moving')
      const stage = el.querySelector('.gallery__stage')
      const shots = gsap.utils.toArray('.shot', el).filter((s) => s.offsetWidth)
      const toCentre = (axis) => (i, s) => axis === 'x'
        ? stage.clientWidth / 2 - (s.offsetLeft + s.offsetWidth / 2)
        : stage.clientHeight / 2 - (s.offsetTop + s.offsetHeight / 2)

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger: { trigger: el, start: 'top 35%', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
      })
      tl.from(shots, { x: toCentre('x'), y: toCentre('y'), rotation: (i) => (i % 2 ? 1 : -1) * (5 + i * 2), scale: (i) => 1.25 - i * 0.02, stagger: { each: 0.05, from: 'end' } }, 0)
        .from('.gallery__text > *', { opacity: 0, y: 30, stagger: 0.08, duration: 0.45, ease: 'power2.out' }, 0.75)
        .to({}, { duration: 0.25 })

      // Depth: each photo drifts slowly and leans away from the pointer.
      const cards = shots.map((s) => s.firstElementChild)
      const aim = { x: 0, y: 0 }, now = { x: 0, y: 0 }
      let visible = false
      const watch = ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => { visible = s.isActive } })
      visible = watch.isActive
      const move = (e) => { if (e.pointerType === 'mouse') { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5 } }
      const tick = (t) => {
        if (!visible) return
        now.x += (aim.x - now.x) * 0.06
        now.y += (aim.y - now.y) * 0.06
        cards.forEach((c, i) => {
          const d = 10 + (i % 4) * 9
          c.style.transform = `translate(${-now.x * d + Math.sin(t * 0.5 + i) * 3}px,${-now.y * d + Math.cos(t * 0.4 + i * 1.7) * 4}px)`
        })
      }
      el.addEventListener('pointermove', move)
      gsap.ticker.add(tick)
      return () => { el.classList.remove('is-moving'); el.removeEventListener('pointermove', move); gsap.ticker.remove(tick); cards.forEach((c) => { c.style.transform = '' }) }
    }, root)
    return () => mm.revert()
  }, [])

  return (
    <section className="gallery" id="gallery" aria-labelledby="gallery-t" ref={root}>
      <div className="gallery__stage">
        <div className="gallery__text">
          <h2 id="gallery-t">{gallery.title}</h2>
          <p>{gallery.text}</p>
        </div>
        {gallery.photos.map((p) => {
          const src = findImage(`/documentation/${p.photo}`)
          return src && (
            <div className={p.phone ? 'shot' : 'shot shot--wide'} key={p.photo} style={vars(p)}>
              <button onClick={() => setView({ items: shots, at: shots.findIndex((s) => s.src === src) })} aria-label={`Enlarge photo: ${p.caption}`}>
                <img src={src} alt={p.alt} />
              </button>
            </div>
          )
        })}
      </div>
      <Viewer view={view} onChange={setView} />
    </section>
  )
}
