// Estructura de la página: el id de cada sección, el menú y los textos de interfaz de cada sección
// (títulos, botones, avisos para lectores de pantalla). Los datos viven en src/data/portfolio.ts.
// El contenido (perfil, habilidades, proyectos) tiene sus tipos en src/types/portfolio.ts.

import type { ProjectLinkLabels } from './portfolio.ts'

/**
 * Id de cada sección con ancla. Los enlaces internos (`#id`) y el menú solo aceptan estos ids, así
 * que uno mal escrito da error de tipos. Una sección nueva con ancla empieza por añadir aquí el suyo.
 */
export type SectionId = 'inicio' | 'sobre-mi' | 'habilidades' | 'proyectos' | 'contacto'

/** Enlace interno: su texto y la sección a la que lleva. */
export interface SectionLink {
  label: string
  target: SectionId
}

/** Sección con ancla que tiene enlace en el menú. */
export interface NavSection {
  id: SectionId
  /** Texto de su enlace en el menú. */
  navLabel: string
}

/** Botón de la portada que lleva a otra sección. */
export interface HeroAction extends SectionLink {
  /** Botón destacado, con el degradado. Por defecto, no. */
  primary?: boolean
}

/** Portada. El nombre, el rol y la presentación salen del perfil. */
export interface HeroSection {
  id: SectionId
  /** Botones bajo la presentación, en orden. */
  actions: HeroAction[]
}

/** «Sobre mí». Los párrafos y la foto salen del perfil. */
export interface AboutSection extends NavSection {
  title: string
  /** Texto alternativo de la foto si el perfil no trae `photoAlt`, a partir del nombre. */
  defaultPhotoAlt: (name: string) => string
}

/** «Lo que hago». No tiene ancla: se nombra por su título. Las tarjetas son `focusAreas`. */
export interface FocusSection {
  title: string
  /** Id del título, que da nombre a la sección (`aria-labelledby`). */
  titleId: string
}

/** Habilidades. Las tarjetas son `skills`. */
export interface SkillsSection extends NavSection {
  title: string
  /** Id del título, que da nombre a la sección (`aria-labelledby`). */
  titleId: string
  /** Recuento de la cabecera de cada tarjeta, a partir de cuántas herramientas tiene. */
  countLabel: (count: number) => string
}

/** Textos de los enlaces de cada proyecto. */
export interface ProjectLinkTexts {
  /** Texto visible de cada tipo de enlace. Los enlaces se muestran en el orden en que se escriben aquí. */
  labels: ProjectLinkLabels
  /**
   * Lo que oyen los lectores de pantalla tras el texto de cada enlace: de qué proyecto es y que se
   * abre en otra pestaña.
   */
  hint: (projectTitle: string) => string
}

/** Proyectos. Las tarjetas son `projects`. */
export interface ProjectsSection extends NavSection {
  title: string
  /** Texto alternativo de la captura si el proyecto no trae `imageAlt`, a partir de su título. */
  defaultImageAlt: (projectTitle: string) => string
  links: ProjectLinkTexts
}

/** Botón de copiar el correo. */
export interface CopyEmailTexts {
  /** Etiqueta visible antes de copiar. */
  idle: string
  /** Lo que completa `idle` para los lectores de pantalla: se lee «{idle} {idleHint}». */
  idleHint: string
  /** Etiqueta visible tras copiar. */
  done: string
  /** Aviso para los lectores de pantalla tras copiar. */
  announcement: string
}

/** Tarjeta del correo. */
export interface EmailCardTexts {
  /** Nombre del canal, sobre la dirección. */
  label: string
  copyButton: CopyEmailTexts
}

/** Contacto. El correo y las redes salen del perfil. */
export interface ContactSection extends NavSection {
  title: string
  /** Párrafo bajo el título. Las herramientas que nombra llevan su logo. */
  intro: string
  emailCard: EmailCardTexts
}

/** Menú principal. */
export interface Navigation {
  /** Nombre accesible del menú. */
  label: string
  /** Sección a la que lleva la marca (iniciales y nombre). */
  home: SectionId
  /** Secciones con enlace en el menú, en orden. */
  sections: NavSection[]
  /** Id de la lista de enlaces: el botón del celular la controla con `aria-controls`. */
  menuId: string
  /** Nombre accesible del botón del celular con el menú cerrado. */
  openLabel: string
  /** Nombre accesible del botón del celular con el menú abierto. */
  closeLabel: string
}

/**
 * Pie de página. El nombre (para el aviso de derechos) y la frase de cómo está hecha la página
 * salen del perfil.
 */
export interface FooterTexts {
  /** Aviso de derechos, a partir del año en curso y del nombre del perfil. */
  copyright: (year: number, name: string) => string
  backToTop: SectionLink
}

/** Textos de interfaz que comparten varias secciones. */
export interface SharedTexts {
  /** Aviso para los lectores de pantalla en los enlaces que se abren en otra pestaña. */
  newTab: string
}
