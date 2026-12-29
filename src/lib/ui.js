import { useEffect, useRef, useState } from 'react'
import { findImage } from './media'

// Section background. silk: a picture pair in /public/backgrounds. own: a file from the previous website,
// which replaces the light picture when it exists. Text then sits on silver sheets, so it stays readable on any image.
export function background(silk, own) {
  const mine = findImage(own)
  const light = mine ?? findImage(`/backgrounds/${silk}-light`), dark = findImage(`/backgrounds/${silk}-dark`)
  return { className: mine ? 'has-bg has-own' : 'has-bg', style: { '--bg-light': `url("${light}")`, '--bg-dark': `url("${dark}")` } }
}

// True once the element has been on screen.
export function useSeen() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: '0px 0px -12% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return [ref, seen]
}

// Cards lean toward the pointer. CSS reads --rx, --ry (tilt) and --mx, --my (light).
export const tilt = {
  onPointerMove: (e) => {
    if (e.pointerType !== 'mouse') return
    const el = e.currentTarget
    const b = el.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height
    el.style.setProperty('--rx', `${(0.5 - y) * 9}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 9}deg`)
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  },
  onPointerLeave: (e) => ['--rx', '--ry'].forEach((v) => e.currentTarget.style.removeProperty(v)),
}
