import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// The large project on top. It moves to the next project by itself, waits while someone
// points at it or uses it with the keyboard, and rests when it is off screen.
// The timer is the bar under each name: when the bar is full, the next project opens.
export default function Showcase({ projects, children }) {
  const root = useRef(null)
  const touch = useRef(null)
  const [now, setNow] = useState({ at: 0, from: -1 })
  const [paused, setPaused] = useState(still)
  const [busy, setBusy] = useState(false)
  const [visible, setVisible] = useState(false)
  const count = projects.length
  const go = (at) => setNow((n) => (at === n.at ? n : { at: (at + count) % count, from: n.at }))

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  const running = visible && !busy && !paused
  const state = (i) => (i === now.at ? 'is-on' : i === now.from ? 'is-from' : '')

  return (
    <div
      className={running ? 'showcase is-running' : 'showcase'}
      ref={root}
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setBusy(true)}
      onPointerLeave={() => setBusy(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setBusy(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setBusy(false)}
      onTouchStart={(e) => { touch.current = [e.touches[0].clientX, e.touches[0].clientY] }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current[0], dy = e.changedTouches[0].clientY - touch.current[1]
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(now.at + (dx < 0 ? 1 : -1))
      }}
    >
      <div className="showcase__stage">
        {projects.map((p, i) => (
          <img className={state(i)} key={p.title} src={p.src} alt={`${p.title}, ${p.kind.toLowerCase()}`} loading="lazy" />
        ))}
      </div>
      <div className="showcase__texts">
        {projects.map((p, i) => <article className={state(i)} key={p.title}>{children(p)}</article>)}
      </div>
      <div className="showcase__nav">
        {projects.map((p, i) => (
          <button key={p.title} aria-current={i === now.at ? 'true' : undefined} onClick={() => go(i)}>
            <span>{p.title}</span>
            <i>{i === now.at && <b onAnimationEnd={() => go(now.at + 1)} />}</i>
          </button>
        ))}
        <button className="showcase__pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play the showcase' : 'Pause the showcase'}>
          {paused ? <Play size={18} /> : <Pause size={18} />}
        </button>
      </div>
    </div>
  )
}
