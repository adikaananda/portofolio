import { useState } from 'react'
import Filter from '../components/Filter'
import Head from '../components/Head'
import { skillCards, skills } from '../data/site'
import { background, tilt, useSeen } from '../lib/ui'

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
            <li className="skill tilt" key={s.name} style={{ '--i': i, '--level': s.level / 100 }} {...tilt}>
              <span className="skill__icon"><img src={`/skills/${s.icon}.svg`} alt="" width="40" height="40" loading="lazy" /></span>
              <h3>{s.name}</h3>
              <div className="skill__bar" role="img" aria-label={`Proficiency ${s.level}%`}><i /></div>
              <b aria-hidden="true">{s.level}%</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
