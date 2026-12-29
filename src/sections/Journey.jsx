import { journey } from '../data/site'
import { findImage } from '../lib/media'

export default function Journey() {
  const photo = findImage('/Gallery/1', '/documentation/forbiscab-2')
  return (
    <section className="journey section" id="journey" aria-labelledby="journey-t">
      <div className="wrap journey__grid">
        {photo && (
          <figure className="polaroid" data-polaroid>
            <img src={photo} alt="Adika and his teammate receiving the Badung Innovation Festival trophy" loading="lazy" />
          </figure>
        )}
        <div>
          <h2 className="title" id="journey-t" data-rise><span>Journey</span></h2>
          <ol className="journey__list">
            {journey.map((j) => (
              <li data-row key={j.title}>
                <p className="muted">{j.when}</p>
                <h3>{j.title}</h3>
                <p>{j.place}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
