import { focusAreas } from '../data/portfolio.ts'
import FocusIcon from './art/FocusIcon.tsx'
import Reveal from './motion/Reveal.tsx'
import TechText from './tech/TechText.tsx'

export default function Focus() {
  return (
    <section className="focus band edge" aria-labelledby="focus-title">
      <Reveal as="header">
        <h2 id="focus-title" className="section-title">
          Lo que hago
        </h2>
      </Reveal>
      <Reveal as="ul" className="focus__list" stagger>
        {focusAreas.map((area) => (
          <li key={area.title} className="focus__item">
            <FocusIcon name={area.icon} />
            <h3>{area.title}</h3>
            <p>
              <TechText text={area.description} />
            </p>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
