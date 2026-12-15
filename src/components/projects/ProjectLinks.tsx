import type { ProjectLink } from '../../types/portfolio.ts'

interface ProjectLinksProps {
  links: readonly ProjectLink[]
  /** Lo que oyen los lectores de pantalla tras el texto de cada enlace. */
  hint: string
}

/** Enlaces externos de un proyecto; se abren en otra pestaña. Sin enlaces, no pinta nada. */
export default function ProjectLinks({ links, hint }: ProjectLinksProps) {
  if (links.length === 0) return null

  return (
    <div className="project__links">
      {links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
          {link.label}
          <span className="sr-only"> {hint}</span>
          <span aria-hidden="true"> ↗</span>
        </a>
      ))}
    </div>
  )
}
