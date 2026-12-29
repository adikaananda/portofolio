import { useState } from 'react'
import { Trophy } from 'lucide-react'
import Head from '../components/Head'
import Viewer from '../components/Viewer'
import { awards, awardsTitle, highlights } from '../data/site'
import { findImage } from '../lib/media'
import { background } from '../lib/ui'

const picture = (path, alt) => { const src = findImage(path); return src && { src, alt } }

export default function Achievements() {
  const [view, setView] = useState(null)
  const [all, setAll] = useState(false)
  const bg = background('silk-3', '/Background/BG 4')
  const listed = all ? awards : awards.filter((a) => /1st|gold/i.test(a.place))
  const years = [...new Set(listed.map((a) => a.year))]
  const open = (items) => setView({ items, at: 0 })
  const shown = highlights.map((h) => ({
    ...h,
    src: findImage(...h.image),
    cert: picture(`/certificates/${h.certificate}`, `Certificate, ${h.award}, ${h.event}`),
    docs: h.photos.map((p) => picture(`/documentation/${p}`, `${h.title}, ${h.event}`)).filter(Boolean),
  })).filter((h) => h.src)

  return (
    <section id="achievements" aria-labelledby="awards-t">
      <div className={`section ${bg.className}`} style={bg.style}>
        <div className="wrap">
          <Head id="awards-t" title="Achievements" text={awardsTitle} />
          <div className="wins">
            {shown.map((h) => (
              <article className="win" key={h.title}>
                <button className="win__image" data-flip onClick={() => open([h.cert ?? { src: h.src, alt: h.title }])} aria-label={`Open the ${h.title} certificate`} disabled={!h.cert}>
                  {/* reserve the right height before the picture loads: phone mockup or certificate */}
                  <img src={h.src} alt={`${h.title}, ${h.kind.toLowerCase()}`} style={{ aspectRatio: `auto ${h.src === findImage(h.image[0]) ? 0.935 : 1.41}` }} loading="lazy" />
                </button>
                <div className="win__text" data-slide>
                  <p className="card__kind">{h.kind}</p>
                  <h3>{h.title}</h3>
                  <p className="win__award"><Trophy size={26} aria-hidden="true" /><span><strong>{h.award}</strong>{h.event}</span></p>
                  <div className="win__actions">
                    {h.cert && <button className="btn" onClick={() => open([h.cert])}>Certificate</button>}
                    {h.docs.length > 0 && <button className="btn" onClick={() => open(h.docs)}>{h.docs.length > 1 ? `${h.docs.length} photos` : 'Photo'}</button>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="awards section">
        <div className="wrap">
          <div className="awards__head">
            <h3 className="awards__title">{all ? 'All results' : 'Top results'}</h3>
            <button className="btn" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show top results' : `Show all ${awards.length}`}</button>
          </div>
          {years.map((y) => (
            <div className="awards__year" key={y}>
              <h4>{y}</h4>
              <ul>
                {listed.filter((a) => a.year === y).map((a) => {
                  const cert = picture(`/certificates/${a.certificate}`, `Certificate, ${a.place}, ${a.event}`)
                  const photo = picture(`/documentation/${a.photo}`, `Photo from ${a.event}`)
                  return (
                    <li key={a.event} className={/1st|gold/i.test(a.place) ? 'is-first' : undefined}>
                      <strong>{a.place}</strong>
                      <span>{a.event}{a.note && <em>{a.note}</em>}</span>
                      <span className="awards__view">
                        {cert && <button onClick={() => open([cert])}>Certificate<span className="sr">, {a.event}</span></button>}
                        {photo && <button onClick={() => open([photo])}>Photo<span className="sr">, {a.event}</span></button>}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <Viewer view={view} onChange={setView} />
    </section>
  )
}
