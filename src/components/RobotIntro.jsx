import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Bot, UserRound } from 'lucide-react'
import { loadSpline } from 'virtual:robot'

const SCENE = '/scene-robot.splinecode' // Adika's own Spline scene, in /public
// /public/spline holds a helper file of the player, so nothing is fetched from another server.
const HOLD = 3200 // how long the robot stays before Adika appears, in ms
const PATIENCE = 6000 // on a slow connection the portrait shows after this, and the robot stays one tap away

// The page opens on the Spline robot. A circle then grows from its face and Adika appears.
// The button switches between them. Without the scene file, or with reduced motion, the portrait shows at once.
export default function RobotIntro({ figure, children }) {
  const canvas = useRef(null)
  const api = useRef(null)
  const [face, setFace] = useState(() => (!loadSpline || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'adika' : 'robot'))
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = figure.current
    const reveal = (v) => el.style.setProperty('--reveal', v)
    if (!loadSpline || matchMedia('(prefers-reduced-motion: reduce)').matches) { reveal(1); return }

    gsap.ticker.lagSmoothing(0) // on a slow phone the change drops frames, but still ends on time
    const state = { v: 0 }
    let app, gone = false, visible = true, auto
    const run = () => { if (app) { if (visible && state.v < 1) app.play?.(); else app.stop?.() } }
    const swap = (to, duration = 1.5) => {
      gsap.killTweensOf(state)
      if (to === 0) state.v = Math.min(state.v, 0.999)
      run()
      gsap.to(state, { v: to, duration, ease: 'power3.inOut', onUpdate: () => reveal(state.v), onComplete: run })
      setFace(to ? 'adika' : 'robot')
    }
    api.current = (to) => { clearTimeout(auto); swap(to) }
    reveal(0)

    let late = false
    const patience = setTimeout(() => { late = true; swap(1, 0.8) }, PATIENCE)
    const fit = () => { const b = canvas.current?.parentElement; if (app && b) app.setSize?.(b.clientWidth, b.clientHeight) }
    const ro = new ResizeObserver(fit)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run() })

    loadSpline()
      .then(async ({ Application }) => {
        if (gone) return
        const player = new Application(canvas.current, { wasmPath: '/spline' })
        await player.load(SCENE)
        if (gone) return player.dispose?.()
        app = player
        app.setGlobalEvents?.(true) // the robot follows the pointer anywhere on the page
        clearTimeout(patience)
        setReady(true)
        io.observe(el)
        ro.observe(canvas.current.parentElement)
        if (late) run()
        else auto = setTimeout(() => swap(1), HOLD)
      })
      .catch(() => { clearTimeout(patience); if (!gone && !late) swap(1, 0.6) })

    return () => {
      gone = true
      clearTimeout(patience)
      clearTimeout(auto)
      gsap.killTweensOf(state)
      io.disconnect()
      ro.disconnect()
      app?.dispose?.()
    }
  }, [figure])

  return (
    <>
      <div className="hero__cast">
        {loadSpline && <div className="hero__robot" aria-hidden="true" data-ready={ready}><canvas ref={canvas} /></div>}
        {children}
      </div>
      {ready && (
        <button className="hero__switch" onClick={() => api.current(face === 'robot' ? 1 : 0)} aria-label={face === 'robot' ? 'Show Adika' : 'Show the robot'}>
          {face === 'robot' ? <UserRound size={20} /> : <Bot size={20} />}
        </button>
      )}
    </>
  )
}
