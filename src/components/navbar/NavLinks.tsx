import type { NavSection, SectionId } from '../../types/sections.ts'

interface NavLinksProps {
  /** Id de la lista: el botón del menú la controla con `aria-controls`. */
  id: string
  /** Desplegada (solo cambia algo en el celular). */
  open: boolean
  sections: readonly NavSection[]
  /** Sección en pantalla: su enlace queda marcado. */
  active: SectionId | null
  /** Al pulsar cualquier enlace. */
  onNavigate: () => void
}

/** Enlaces del menú: uno por sección, con el de la sección en pantalla marcado. */
export default function NavLinks({ id, open, sections, active, onNavigate }: NavLinksProps) {
  return (
    <ul id={id} className={open ? 'nav__links is-open' : 'nav__links'}>
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            aria-current={active === section.id ? 'true' : undefined}
            onClick={onNavigate}
          >
            {section.navLabel}
          </a>
        </li>
      ))}
    </ul>
  )
}
