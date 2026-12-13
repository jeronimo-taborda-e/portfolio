import { skills } from '../data/portfolio.ts'

export default function Skills() {
  return (
    <section id="habilidades" className="band edge">
      <h2 className="section-title">Herramientas con las que trabajo</h2>
      <div className="skills">
        {skills.map((group) => (
          <div key={group.category} className="skills__row">
            <h3>{group.category}</h3>
            <ul className="skills__list">
              {group.items.map((item) => (
                <li key={item} className="skills__item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
