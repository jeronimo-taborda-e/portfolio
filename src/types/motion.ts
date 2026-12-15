/** Etiquetas que puede pintar `Reveal`: así envuelve bloques y listas sin romper su semántica. */
export type RevealTag = 'div' | 'header' | 'ul' | 'li'

/** Lado desde el que un bloque entra deslizándose antes de acomodarse en su sitio. */
export type RevealOrigin = 'left' | 'right'

/**
 * Borde de la pantalla: por el que entra un elemento (por abajo al bajar, por arriba al subir) o
 * del lado del que queda cuando está fuera.
 */
export type ViewportEdge = 'top' | 'bottom'

/** Si un elemento está en pantalla y, mientras lo está, por qué borde entró. */
export type ViewportPresence = { inView: false } | { inView: true; edge: ViewportEdge }
