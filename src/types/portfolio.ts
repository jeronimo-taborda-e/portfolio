export interface SocialLink {
  label: string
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
}

export type FocusIconName = 'web' | 'api' | 'game'

export interface FocusArea {
  icon: FocusIconName
  title: string
  description: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export type ProjectCover = 'game' | 'web'

export interface Project {
  title: string
  description: string
  tags: string[]
  cover: ProjectCover
  /** Enlace al código. Si se omite, no se muestra. */
  repo?: string
  /** Enlace a la versión publicada. Si se omite, no se muestra. */
  demo?: string
}
