import type { TechName } from '../data/techRegistry.ts'

export interface SocialLink {
  /** Sitio de la red: debe estar en el registro de herramientas para mostrar su logo. */
  label: TechName
  url: string
}

export interface Profile {
  name: string
  shortName: string
  /** Iniciales del nombre: se muestran en el menú y como monograma si no hay `photo`. */
  initials: string
  /** Nombre del archivo de la foto dentro de src/assets/, con extensión (p. ej. «photo.png»). */
  photo?: string
  /** Texto alternativo de la foto. Por defecto, el de `AboutSection.defaultPhotoAlt` con `name`. */
  photoAlt?: string
  role?: string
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

/**
 * Tipos de enlace externo de un proyecto. Cada uno es un campo opcional de `Project` y tiene su
 * texto en `ProjectLinkLabels`: un tipo nuevo se añade aquí, en `Project` y en los textos.
 */
export type ProjectLinkKind = 'repo' | 'demo'

/** Texto visible del enlace de cada tipo. */
export type ProjectLinkLabels = Record<ProjectLinkKind, string>

/** Enlace de un proyecto, listo para pintar. */
export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  title: string
  description: string
  tags: TechName[]
  /** Ilustración SVG de respaldo: se muestra si no hay `image`. */
  cover: ProjectCover
  /** Nombre del archivo de la captura dentro de src/assets/, con extensión (p. ej. «mi-app.png»). */
  image?: string
  /** Texto alternativo de la captura. Por defecto, el de `ProjectsSection.defaultImageAlt` con `title`. */
  imageAlt?: string
  /** Enlace al código. Si se omite, no se muestra. */
  repo?: string
  /** Enlace a la versión publicada. Si se omite, no se muestra. */
  demo?: string
}
