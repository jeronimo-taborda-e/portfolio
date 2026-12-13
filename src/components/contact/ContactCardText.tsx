import { Fragment } from 'react'
import { splitAtWrapPoints } from './wrapPoints.ts'

interface ContactCardTextProps {
  /** Nombre del canal («Correo», «GitHub»…). */
  label: string
  /** Dato del canal: la dirección o la URL legible. */
  value: string
}

/**
 * Etiqueta pequeña y, debajo, el dato del canal. Si el dato no cabe en una línea,
 * se parte por una «/» o antes de la «@» (`<wbr>`), no por la mitad de una palabra.
 * Los `<wbr>` solo van en la copia visible: algunos navegadores los leen como espacios,
 * así que los lectores de pantalla reciben el dato entero.
 */
export default function ContactCardText({ label, value }: ContactCardTextProps) {
  return (
    <span className="contact-card__text">
      <span className="contact-card__label">{label}</span>{' '}
      <span className="contact-card__value">
        <span aria-hidden="true">
          {splitAtWrapPoints(value).map((part, index) => (
            <Fragment key={index}>
              {index > 0 && <wbr />}
              {part}
            </Fragment>
          ))}
        </span>
        <span className="sr-only">{value}</span>
      </span>
    </span>
  )
}
