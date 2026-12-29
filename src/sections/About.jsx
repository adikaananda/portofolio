import { about } from '../data/site'
import { findImage } from '../lib/media'
import { background } from '../lib/ui'

export default function About() {
  const photo = findImage('/About Me/A')
  const bg = background('silk-3', '/Background/AboutBG')
  return (
    <section className={`about section ${bg.className}`} style={bg.style} id="about" aria-labelledby="about-t">
      <div className="wrap about__grid">
        <div className="about__panel">
          <h2 id="about-t" data-read>{about.lead.split(' ').map((w, i) => <span key={i}>{w} </span>)}</h2>
          {about.body.map((p) => <p key={p}>{p}</p>)}
          <dl>
            {about.facts.map((f) => <div key={f.term}><dt>{f.term}</dt><dd>{f.text}</dd></div>)}
          </dl>
        </div>
        {photo && (
          <img className="about__photo" src={photo} width="442" height="665" alt="Adika in his Udayana jacket, thinking" loading="lazy" />
        )}
      </div>
    </section>
  )
}
