import { useState, type ReactNode } from 'react'
import { useInView } from '../../hooks/useInView.ts'
import type { RevealOrigin, RevealTag } from '../../types/motion.ts'

interface RevealProps {
  /** Etiqueta del bloque. Por defecto, `div`. */
  as?: RevealTag
  className?: string
  /** En vez de aparecer el bloque entero, aparecen sus hijos directos uno tras otro. */
  stagger?: boolean
  /**
   * Lado desde el que entra deslizándose (el bloque o, con `stagger`, cada hijo). Sin él, entra
   * en vertical siguiendo el scroll: sube si llega por abajo y baja si llega por arriba.
   */
  from?: RevealOrigin
  children: ReactNode
}

/**
 * Revela su contenido cada vez que entra en pantalla. Solo pone las clases: la animación vive en
 * src/styles/motion.css.
 */
export default function Reveal({
  as: Tag = 'div',
  className,
  stagger = false,
  from,
  children,
}: RevealProps) {
  // El setter de estado sirve de ref: vale para cualquier etiqueta de `RevealTag` y vuelve a
  // pintar cuando el elemento ya existe, para que el hook lo observe.
  const [element, setElement] = useState<HTMLElement | null>(null)
  const presence = useInView(element)

  const classes = [
    'reveal',
    stagger && 'reveal--stagger',
    from && `reveal--from-${from}`,
    presence.inView && 'reveal--visible',
    presence.inView && `reveal--enter-${presence.edge}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag ref={setElement} className={classes}>
      {children}
    </Tag>
  )
}
