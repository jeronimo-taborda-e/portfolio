import { focusAreas, focusSection } from '../data/portfolio.ts'
import FocusIcon from './art/FocusIcon.tsx'
import Reveal from './motion/Reveal.tsx'
import TechText from './tech/TechText.tsx'

export default function Focus() {
  return (
    <section className="focus band edge" aria-labelledby={focusSection.titleId}>
      <Reveal as="header" from="left">
        <h2 id={focusSection.titleId} className="section-title">
          {focusSection.title}
        </h2>
      </Reveal>
      {/* Cada tarjeta se revela por su cuenta: en el celular, la lista es más alta que la pantalla. */}
      <ul className="focus__list">
        {focusAreas.map((area) => (
          <Reveal as="li" key={area.title} className="focus__item">
            <FocusIcon name={area.icon} />
            <h3>{area.title}</h3>
            <p>
              <TechText text={area.description} />
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
