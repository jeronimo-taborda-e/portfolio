import { useState, type ReactNode } from 'react'
import { useInView } from '../../hooks/useInView.ts'

/** Etiquetas que puede pintar `Reveal`: así envuelve bloques y listas sin romper su semántica. */
export type RevealTag = 'div' | 'header' | 'ul' | 'li'

interface RevealProps {
  /** Etiqueta del bloque. Por defecto, `div`. */
  as?: RevealTag
  className?: string
  /** En vez de aparecer el bloque entero, aparecen sus hijos directos uno tras otro. */
  stagger?: boolean
  children: ReactNode
}

/**
 * Revela su contenido cuando entra en pantalla. Solo pone las clases: la animación vive en
 * src/styles/motion.css.
 */
export default function Reveal({ as: Tag = 'div', className, stagger = false, children }: RevealProps) {
  // El setter de estado sirve de ref: vale para cualquier etiqueta de `RevealTag` y vuelve a
  // pintar cuando el elemento ya existe, para que el hook lo observe.
  const [element, setElement] = useState<HTMLElement | null>(null)
  const inView = useInView(element)

  const classes = ['reveal', stagger && 'reveal--stagger', inView && 'reveal--visible', className]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag ref={setElement} className={classes}>
      {children}
    </Tag>
  )
}
