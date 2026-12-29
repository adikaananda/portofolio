import { useState } from 'react'
import Filter from '../components/Filter'
import Head from '../components/Head'
import { projects, skillCards, skills } from '../data/site'
import { background, tilt, useSeen } from '../lib/ui'

// Proof instead of a score: where the skill was used.
const usedIn = ({ name, category, note }) =>
  note ?? (projects.filter((p) => p.tech.includes(name)).slice(0, 2).map((p) => p.title).join(', ') || category)

const options = ['All', ...skills.map((s) => s.group)]

export default function Skills() {
  const [group, setGroup] = useState('All')
  const [ref, seen] = useSeen()
  const bg = background('silk-2', '/Background/SkillBG')
  const shown = skillCards.filter((s) => group === 'All' || s.category === group)
  return (
    <section className={`skills section ${bg.className}`} style={bg.style} id="skills" aria-labelledby="skills-t">
      <div className="wrap">
        <Head id="skills-t" title="Skills" />
        <Filter label="Filter skills" options={options} value={group} onChange={setGroup} />
        <ul className={seen ? 'skills__grid is-seen' : 'skills__grid'} ref={ref} key={group}>
          {shown.map((s, i) => (
            <li className="skill tilt" key={s.name} style={{ '--i': i }} {...tilt}>
              <span className="skill__icon"><img src={`/skills/${s.icon}.svg`} alt="" width="40" height="40" loading="lazy" /></span>
              <h3>{s.name}</h3>
              <p>{usedIn(s)}</p>
              <div className="skill__bar" aria-hidden="true"><i /></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
