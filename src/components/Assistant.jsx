import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import Conversation from './Conversation'

export default function Assistant() {
  const [open, setOpen] = useState(false)
  const [away, setAway] = useState(true)
  const toggle = useRef(null)
  const close = () => { setOpen(false); toggle.current.focus() }

  // On phones the button stays away from the first screen and while you scroll down, and returns when you scroll up.
  useEffect(() => {
    let last = scrollY
    const onScroll = () => {
      if (Math.abs(scrollY - last) < 8) return
      setAway(scrollY > last || scrollY < 160)
      last = scrollY
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={away && !open ? 'chat is-away' : 'chat'}>
      {open && (
        <section className="chat__panel talk" id="chat" aria-label="Portfolio assistant" onKeyDown={(e) => e.key === 'Escape' && close()}>
          <h2 className="chat__title">Ask about Adika</h2>
          <Conversation focus onLeave={() => innerWidth < 901 && setOpen(false)} />
        </section>
      )}
      <button className="chat__toggle" ref={toggle} aria-expanded={open} aria-controls="chat" aria-label={open ? 'Close assistant' : 'Open assistant'} onClick={() => (open ? close() : setOpen(true))}>
        {open ? <X size={22} /> : <MessageCircle size={24} />}
      </button>
    </div>
  )
}
