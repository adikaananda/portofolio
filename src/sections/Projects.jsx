import { useState } from 'react'
import { ExternalLink, Github, Languages, MonitorSmartphone, Palette, Puzzle, ShoppingBag, Trophy } from 'lucide-react'
import Filter from '../components/Filter'
import Head from '../components/Head'
import Showcase from '../components/Showcase'
import { projects } from '../data/site'
import { findImage } from '../lib/media'
import { tilt, useSeen } from '../lib/ui'
import GithubRepos from './GithubRepos'

// Shown on a card until its picture is in /public/images.
const ICON = { 'Taksu Usada': MonitorSmartphone, 'Toxic Filter': Puzzle, 'Balinese Grammar Parser': Languages, 'Wirata Jewelry': ShoppingBag }

const all = projects.map((p) => ({ ...p, src: findImage(...p.image) }))
const others = all.slice(1) // the first project only appears in the showcase
const featured = all.filter((p) => p.featured && p.src)
const options = ['All', ...new Set(others.map((p) => p.category))]

const Links = ({ p }) => (p.link || p.repo) && (
  <p className="card__links">
    {p.link && <a className="card__main" href={p.link} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden="true" />{p.linkLabel ?? 'Live demo'}<span className="sr">, {p.title}</span></a>}
    {p.repo && <a href={p.repo} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" />View code<span className="sr">, {p.title}</span></a>}
  </p>
)

function Card({ p, i }) {
  const Icon = ICON[p.title] ?? Palette
  return (
    <li className={`card tilt${p.wide ? ' is-wide' : ''}${p.link ? ' is-link' : ''}`} style={{ '--i': i }} {...tilt}>
      <div className="card__image">
        {p.src ? <img src={p.src} alt={`${p.title}, ${p.kind.toLowerCase()}`} loading="lazy" /> : <Icon size={56} strokeWidth={1.25} aria-hidden="true" />}
      </div>
      <div className="card__body">
        <p className="card__kind">{p.kind}</p>
        <h3>{p.title}</h3>
        {p.award && <p className="card__award"><Trophy size={16} aria-hidden="true" />{p.award}</p>}
        <p>{p.text}</p>
        {p.tech.length > 0 && <p className="muted">{p.tech.join(', ')}</p>}
        <Links p={p} />
      </div>
    </li>
  )
}

export default function Projects() {
  const [group, setGroup] = useState('All')
  const [ref, seen] = useSeen()
  const shown = others.filter((p) => group === 'All' || p.category === group)
  return (
    <section className="projects section" id="projects" aria-labelledby="projects-t">
      <div className="wrap">
        <Head id="projects-t" title="Projects" />
        <Showcase projects={featured}>
          {(p) => (
            <>
              <p className="card__kind">{p.kind}</p>
              <h3>{p.title}</h3>
              {p.award && <p className="card__award"><Trophy size={18} aria-hidden="true" />{p.award}</p>}
              <p>{p.text}</p>
              <Links p={p} />
            </>
          )}
        </Showcase>
        <Filter label="Filter projects" options={options} value={group} onChange={setGroup} />
        <ul className={seen ? 'cards is-seen' : 'cards'} ref={ref} key={group}>
          {shown.map((p, i) => <Card key={p.title} p={p} i={i} />)}
        </ul>
        <GithubRepos />
      </div>
    </section>
  )
}
