import Logo from './Logo'
import { nav, profile } from '../data/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <Logo />
          <p className="muted">Available for opportunities</p>
        </div>
        <nav aria-label="Footer">
          <h2>Navigation</h2>
          <ul>{[...nav, { id: 'contact', label: 'Contact' }].map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}</ul>
        </nav>
        <div>
          <h2>Social</h2>
          <ul>{profile.links.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>)}</ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li className="muted">{profile.location}</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer__end">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a className="link" href="#home">Back to top</a>
      </div>
    </footer>
  )
}
