import type { FocusArea } from '../../types/portfolio.ts'
import FocusIcon from '../art/FocusIcon.tsx'
import Reveal from '../motion/Reveal.tsx'
import TechText from '../tech/TechText.tsx'

type FocusCardProps = FocusArea & {
  /** Número de orden de la tarjeta, ya formateado («01»). */
  order: string
}

/**
 * Tarjeta de un área de «Lo que hago»: loseta del icono, número, título y descripción. Se revela
 * sola. Su color de acento lo decide focus.css por su posición en la lista.
 */
export default function FocusCard({ icon, title, description, order }: FocusCardProps) {
  return (
    <Reveal as="li" className="focus-card">
      <FocusIcon name={icon} />
      <span className="focus-card__index" aria-hidden="true">
        {order}
      </span>
      <h3 className="focus-card__title">{title}</h3>
      <p className="focus-card__text">
        <TechText text={description} />
      </p>
    </Reveal>
  )
}
