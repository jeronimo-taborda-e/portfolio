import { focusAreas, focusSection } from '../data/portfolio.ts'
import FocusCard from './focus/FocusCard.tsx'
import Reveal from './motion/Reveal.tsx'
import { formatOrder } from './shared/formatOrder.ts'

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
        {focusAreas.map((area, index) => (
          <FocusCard key={area.title} {...area} order={formatOrder(index)} />
        ))}
      </ul>
    </section>
  )
}
