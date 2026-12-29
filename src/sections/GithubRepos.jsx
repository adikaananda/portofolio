import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { hiddenRepos, profile } from '../data/site'

const API = `https://api.github.com/users/${profile.github}/repos?per_page=100&sort=pushed`
const KEY = `repos:${profile.github}`

// GitHub allows 60 anonymous requests an hour per visitor, so keep the answer for the session.
async function load(signal) {
  try { const c = sessionStorage.getItem(KEY); if (c) return JSON.parse(c) } catch { /* storage off */ }
  const res = await fetch(API, { signal, headers: { Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(`GitHub ${res.status}`)
  const repos = (await res.json())
    .filter((r) => !r.fork && !r.archived && !hiddenRepos.includes(r.name) && r.name !== profile.github)
    .map(({ name, description, language, html_url, homepage, pushed_at }) => ({ name, description, language, html_url, homepage, pushed_at }))
  try { sessionStorage.setItem(KEY, JSON.stringify(repos)) } catch { /* storage off */ }
  return repos
}

const date = (d) => new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(new Date(d))

export default function GithubRepos() {
  const [repos, setRepos] = useState(null)
  const [all, setAll] = useState(false)

  useEffect(() => {
    const c = new AbortController()
    load(c.signal).then(setRepos).catch(() => {}) // offline or rate limited: the GitHub link still works
    return () => c.abort()
  }, [])

  const shown = all ? repos : repos?.slice(0, 4)
  return (
    <div className="repos sheet">
      <div className="repos__head">
        <h3>{shown?.length ? 'Latest on GitHub' : 'More code on GitHub'}</h3>
        <a className="link" href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer">@{profile.github}</a>
      </div>
      {shown?.length > 0 && (
        <ul>
          {shown.map((r) => (
            <li key={r.name}>
              <a href={r.html_url} target="_blank" rel="noreferrer">
                <strong>{r.name.replace(/[-_]+/g, ' ')}</strong>
                <span>{r.description}</span>
                <span className="muted">{r.language}</span>
                <span className="muted">{date(r.pushed_at)}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
      {repos?.length > 4 && <button className="btn" onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${repos.length}`}</button>}
    </div>
  )
}
