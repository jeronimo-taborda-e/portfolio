import type { TechName } from '../data/techRegistry.ts'

export interface SocialLink {
  /** Sitio de la red: debe estar en el registro de herramientas para mostrar su logo. */
  label: TechName
  url: string
}

export interface Profile {
  name: string
  shortName: string
  initials: string
  role: string
  summary: string
  about: string[]
  email: string
  socials: SocialLink[]
  /** Frase del pie de página sobre cómo está hecha la página. Las herramientas que nombra llevan su logo. */
  builtWith: string
}

export type FocusIconName = 'web' | 'api' | 'game' | 'database'

export interface FocusArea {
  icon: FocusIconName
  title: string
  description: string
}

export interface SkillGroup {
  category: string
  items: TechName[]
  /** Frase corta bajo el nombre de la categoría. Las herramientas que nombra llevan su logo. */
  description?: string
}

export type ProjectCover = 'seismic' | 'graph' | 'rag' | 'map'

export interface Project {
  title: string
  description: string
  tags: TechName[]
  /** Ilustración SVG de respaldo: se muestra si no hay `image`. */
  cover: ProjectCover
  /** Nombre del archivo de la captura dentro de src/assets/, con extensión (p. ej. «mi-app.png»). */
  image?: string
  /** Texto alternativo de la captura. Por defecto, «Captura de {title}». */
  imageAlt?: string
  /** Enlace al código. Si se omite, no se muestra. */
  repo?: string
  /** Enlace a la versión publicada. Si se omite, no se muestra. */
  demo?: string
}
