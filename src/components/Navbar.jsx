import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import { nav } from '../data/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['home', ...nav.map((n) => n.id), 'contact'].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  // Phone menu: close on Escape, on a tap outside, and when the screen grows. Keep focus inside.
  useEffect(() => {
    if (!open) return
    const wide = matchMedia('(min-width: 1101px)')
    const shut = () => setOpen(false)
    const outside = (e) => !header.current.contains(e.target) && shut()
    const key = (e) => {
      if (e.key === 'Escape') { shut(); header.current.querySelector('.nav__menu').focus() }
      if (e.key !== 'Tab') return
      const f = [...header.current.querySelectorAll('a, button')].filter((x) => x.offsetWidth)
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus() }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus() }
    }
    addEventListener('keydown', key)
    addEventListener('pointerdown', outside)
    wide.addEventListener('change', shut)
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', outside); wide.removeEventListener('change', shut) }
  }, [open])

  return (
    <header className="nav" ref={header}>
      <a className="nav__logo" href="#home"><Logo /></a>
      <nav id="menu" className={open ? 'nav__links is-open' : 'nav__links'} aria-label="Main">
        {[{ id: 'home', label: 'Home' }, ...nav].map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined} onClick={() => setOpen(false)}>
            <span className="roll" data-text={n.label}><span>{n.label}</span></span>
          </a>
        ))}
      </nav>
      <div className="nav__end">
        <ThemeToggle />
      <a className="btn btn--light nav__cta" href="#contact"><span className="roll" data-text="Contact me"><span>Contact me</span></span></a>
      <button className="nav__menu" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      </div>
    </header>
  )
}
