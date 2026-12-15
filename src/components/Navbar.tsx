import { useRef, useState } from 'react'
import { navigation, profile } from '../data/portfolio.ts'
import { useActiveSection } from '../hooks/useActiveSection.ts'
import { useEscapeKey } from '../hooks/useEscapeKey.ts'
import type { SectionId } from '../types/sections.ts'
import NavLinks from './navbar/NavLinks.tsx'

// La portada también se observa: así ningún enlace queda marcado al volver arriba.
const WATCHED_SECTIONS: readonly SectionId[] = [
  navigation.home,
  ...navigation.sections.map((section) => section.id),
]

/** Menú fijo: la marca, el botón del celular y los enlaces. Guarda si el menú está desplegado. */
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(WATCHED_SECTIONS)
  const toggle = useRef<HTMLButtonElement>(null)

  // Al pulsar un enlace solo se cierra: el navegador va al ancla y el siguiente Tab sigue desde ella.
  const close = () => setOpen(false)
  // Escape oculta la lista: si el foco estaba en un enlace se perdería, así que vuelve al botón.
  useEscapeKey(open, () => {
    close()
    toggle.current?.focus()
  })

  return (
    <header className="nav">
      <nav className="nav__inner edge" aria-label={navigation.label}>
        <a className="nav__brand" href={`#${navigation.home}`} onClick={close}>
          <span className="nav__mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span>{profile.shortName}</span>
        </a>

        <button
          ref={toggle}
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls={navigation.menuId}
          aria-label={open ? navigation.closeLabel : navigation.openLabel}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <NavLinks
          id={navigation.menuId}
          open={open}
          sections={navigation.sections}
          active={active}
          onNavigate={close}
        />
      </nav>
    </header>
  )
}
