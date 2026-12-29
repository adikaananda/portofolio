import { useState } from 'react'
import { flushSync } from 'react-dom'
import { Moon, Sun } from 'lucide-react'

const root = document.documentElement

export default function ThemeToggle() {
  // index.html sets data-theme before the page paints, so there is no flash.
  const [theme, setTheme] = useState(root.dataset.theme || 'dark')
  const next = theme === 'dark' ? 'light' : 'dark'

  const apply = () => {
    root.dataset.theme = next
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', next === 'dark' ? '#0f1115' : '#f4f5f6')
    try { localStorage.setItem('theme', next) } catch { /* storage off */ }
    flushSync(() => setTheme(next))
  }

  const toggle = (e) => {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
    const b = e.currentTarget.getBoundingClientRect()
    const x = b.left + b.width / 2, y = b.top + b.height / 2
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(apply).ready.then(() =>
      root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {})
  }

  return (
    <button className="theme" onClick={toggle} aria-label={`Switch to ${next} mode`}>
      {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  )
}
