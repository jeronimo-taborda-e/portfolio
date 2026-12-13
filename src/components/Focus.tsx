import { focusAreas } from '../data/portfolio.ts'
import FocusIcon from './art/FocusIcon.tsx'
import TechText from './tech/TechText.tsx'

export default function Focus() {
  return (
    <section className="focus band edge" aria-labelledby="focus-title">
      <h2 id="focus-title" className="section-title">
        Lo que hago
      </h2>
      <ul className="focus__list">
        {focusAreas.map((area) => (
          <li key={area.title} className="focus__item">
            <FocusIcon name={area.icon} />
            <h3>{area.title}</h3>
            <p>
              <TechText text={area.description} />
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
