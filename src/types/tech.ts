// Forma de las entradas del registro de herramientas (src/data/techRegistry.ts).
//
// `TechName` no está aquí: se deriva de las claves del registro, en techRegistry.ts.

/** Logo oficial de una herramienta. */
export interface TechLogoDefinition {
  /** Atributo `d` del icono de Simple Icons (viewBox 0 0 24 24). */
  readonly path: string
  /** Clase de src/styles/tech.css con el color de la marca. */
  readonly colorClass: string
}

export interface TechDefinition {
  /** Si se omite, la herramienta se pinta con el glifo genérico (en las etiquetas y en los textos). */
  readonly logo?: TechLogoDefinition
}
