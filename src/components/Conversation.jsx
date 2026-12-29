import { useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { profile } from '../data/site'
import { ask } from '../lib/assistant'

const START = ['What has he built?', 'Prestasi apa saja?', 'Does he know Laravel?', 'How do I contact him?']
const LABEL = {
  projects: ['See projects', 'Lihat project'], achievements: ['See awards', 'Lihat prestasi'], journey: ['See experience', 'Lihat pengalaman'], skills: ['See skills', 'Lihat keahlian'],
  contact: ['Go to contact', 'Buka kontak'], about: ['Read more', 'Baca lagi'], cv: ['Download CV', 'Unduh CV'],
}

export default function Conversation({ focus = false, onLeave }) {
  const [log, setLog] = useState([])
  const [value, setValue] = useState('')
  const [typing, setTyping] = useState(false)
  const input = useRef(null)
  const box = useRef(null)
  const timer = useRef(0)

  const send = (text) => {
    const q = text.trim()
    if (!q || typing) return
    setLog((l) => [...l, { q }])
    setValue('')
    setTyping(true)
    timer.current = setTimeout(() => {
      setLog((l) => l.map((t, i) => (i === l.length - 1 ? { ...t, a: ask(q) } : t)))
      setTyping(false)
    }, 450)
  }

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => { if (focus) input.current.focus({ preventScroll: true }) }, [focus])
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight }, [log])

  return (
    <>
      <div className="talk__log" ref={box} role="log" aria-live="polite" aria-label="Conversation" tabIndex={0}>
        <p className="talk__a">Hi, I am Adika's portfolio assistant. Ask me in English or Indonesian.</p>
        {log.map(({ q, a }, i) => (
          <div className="talk__turn" key={i}>
            <p className="talk__q">{q}</p>
            {a ? (
              <div className="talk__a" lang={a.lang}>
                <p>{a.text}</p>
                {(a.go || a.href) && (
                  <p className="talk__go">
                    {a.href && <a className="link" href={a.href} target="_blank" rel="noreferrer">{a.lang === 'id' ? 'Buka project' : 'Open project'}</a>}
                    {a.go === 'cv'
                      ? <a className="link" href={profile.cv} download>{LABEL.cv[a.lang === 'id' ? 1 : 0]}</a>
                      : a.go && <a className="link" href={`#${a.go}`} onClick={onLeave}>{LABEL[a.go][a.lang === 'id' ? 1 : 0]}</a>}
                  </p>
                )}
              </div>
            ) : <p className="talk__a talk__dots" aria-label="Typing"><i /><i /><i /></p>}
          </div>
        ))}
      </div>
      <div className="talk__start">
        {START.map((q) => <button className="pill" key={q} onClick={() => send(q)}>{q}</button>)}
      </div>
      <form className="talk__form" onSubmit={(e) => { e.preventDefault(); send(value) }}>
        <input ref={input} value={value} onChange={(e) => setValue(e.target.value)} aria-label="Your question" placeholder="Type a question" maxLength={200} autoComplete="off" enterKeyHint="send" />
        <button aria-label="Send question" disabled={!value.trim() || typing}><Send size={18} /></button>
      </form>
    </>
  )
}
