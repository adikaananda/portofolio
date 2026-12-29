import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Download } from 'lucide-react'
import RobotIntro from '../components/RobotIntro'
import { focus, profile } from '../data/site'
import { background } from '../lib/ui'

const PHOTO = '/profile/adika.webp'
// The browser picks the sharp version on large and high density screens.
const SHARP = { srcSet: '/profile/adika.webp 927w, /profile/adika-hd.webp 1854w', sizes: '(max-width: 900px) 110vw, 900px' }

// The portrait is monochrome. A round lens, like the glasses, shows the true colours.
// It rests on the face, drifts slowly, and follows the pointer.
export default function Hero() {
  const root = useRef(null)
  const figure = useRef(null)
  const lens = useRef(null)
  const inner = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    const fig = figure.current
    const pos = { x: 0.475, y: 0.262 }
    const aim = { ...pos }
    let held = false
    const place = (t = 0) => {
      const w = fig.clientWidth, h = fig.clientHeight, r = lens.current.offsetWidth / 2
      const dx = held ? 0 : Math.sin(t * 0.6) * 0.022, dy = held ? 0 : Math.cos(t * 0.45) * 0.014
      const x = (pos.x + dx) * w - r, y = (pos.y + dy) * h - r
      lens.current.style.transform = `translate(${x}px,${y}px)`
      inner.current.style.transform = `translate(${-x}px,${-y}px)`
      inner.current.style.width = `${w}px`
    }
    place()
    const ro = new ResizeObserver(() => place())
    ro.observe(fig)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let visible = true
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
      io.observe(root.current)
      // Depth: the name, the portrait and the cards move by different amounts with the pointer.
      const aimAt = { x: 0, y: 0 }, now = { x: 0, y: 0 }
      const layers = [['.hero__name', -16], ['.hero__figure', 9], ['.hero__card--a', 26], ['.hero__card--b', 36], ['.hero__focus', 14]]
        .map(([q, d]) => [root.current.querySelector(q), d])
      const tick = (t) => {
        if (!visible) return
        now.x += (aimAt.x - now.x) * 0.06
        now.y += (aimAt.y - now.y) * 0.06
        layers.forEach(([node, d], i) => {
          node.style.setProperty('--px', `${now.x * d}px`)
          node.style.setProperty('--py', `${now.y * d + (i === 2 || i === 3 ? Math.sin(t * 0.9 + i) * 5 : 0)}px`)
        })
        pos.x += (aim.x - pos.x) * 0.09
        pos.y += (aim.y - pos.y) * 0.09
        place(t)
      }
      gsap.ticker.add(tick)
      const move = (e) => {
        if (e.pointerType !== 'mouse') return
        aimAt.x = e.clientX / innerWidth - 0.5
        aimAt.y = e.clientY / innerHeight - 0.5
        const b = fig.getBoundingClientRect()
        const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height
        held = x > 0 && x < 1 && y > 0 && y < 1
        Object.assign(aim, held ? { x, y } : { x: 0.475, y: 0.262 })
      }
      const el = root.current
      el.addEventListener('pointermove', move)

      const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.3 } })
      tl.from('.hero__name b', { yPercent: 70, opacity: 0, stagger: 0.045 })
        .from('.hero__figure', { y: 70, opacity: 0 }, 0.1)
        .from('.hero__arc', { scale: 0.8, opacity: 0, stagger: 0.1 }, 0.2)
        .from('.hero__copy > *, .hero__focus li', { y: 22, opacity: 0, stagger: 0.05, duration: 0.9 }, 0.35)
        .from('.hero__card', { y: 40, opacity: 0, stagger: 0.12 }, 0.6)
      // Leaving the hero: the two names part, the portrait stays a little longer.
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.4 } })
        .to('.hero__name', { yPercent: 40 }, 0)
        .fromTo('.hero__name span:first-child', { x: 0 }, { x: '-14vw', immediateRender: false }, 0)
        .fromTo('.hero__name span:last-child', { x: 0 }, { x: '14vw', immediateRender: false }, 0)
        .to('.hero__arcs', { y: 90 }, 0)
      return () => { gsap.ticker.remove(tick); io.disconnect(); el.removeEventListener('pointermove', move) }
    }, root)
    return () => { ro.disconnect(); mm.revert() }
  }, [])

  const bg = background('silk-1', '/Background/BG 1')
  return (
    <section className={`hero ${bg.className}`} style={bg.style} id="home" ref={root}>
      <h1 className="hero__name" aria-label={profile.name}>
        {['Adika', 'Ananda'].map((w) => <span aria-hidden="true" key={w}>{[...w].map((c, i) => <b key={i}>{c}</b>)}</span>)}
      </h1>
      <div className="hero__arcs" aria-hidden="true"><i className="hero__arc"><i className="hero__orbit" /></i><i className="hero__arc"><i className="hero__orbit" /></i></div>

      <div className="hero__fade" aria-hidden="true" />
      <div className="hero__figure" ref={figure}>
        <RobotIntro figure={figure}>
        <div className="hero__me">
          <img className="hero__photo" src={PHOTO} {...SHARP} width="927" height="1110" alt="Adika in a navy suit and round glasses, smiling" fetchPriority="high" />
          <div className="hero__lens" ref={lens} aria-hidden="true"><img ref={inner} src={PHOTO} {...SHARP} alt="" /></div>
        </div>
        </RobotIntro>
      </div>
      <div className="hero__copy">
        <p className="hero__status">Available for opportunities</p>
        <p className="hero__line">I build digital solutions for real problems.</p>
        <p className="hero__sub">Informatics undergraduate at Universitas Udayana, Bali.</p>
        <div className="hero__actions">
          <a className="btn btn--light" href="#projects"><span className="roll" data-text="See projects"><span>See projects</span></span></a>
          <a className="btn" href={profile.cv} download><Download size={16} aria-hidden="true" /><span className="roll" data-text="Download CV"><span>Download CV</span></span></a>
        </div>
      </div>

      <ul className="hero__focus" aria-label="Focus areas">{focus.map((f) => <li className="pill" key={f}>{f}</li>)}</ul>

      <a className="hero__card hero__card--a" href="#achievements"><strong>1st place</strong><span>Healthineer Competition, NEST UI 2026</span></a>
      <a className="hero__card hero__card--b" href="#achievements"><strong>1st place</strong><span>Badung Innovation Festival 2025</span></a>
    </section>
  )
}
