import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio.ts'
import { useActiveSection } from '../hooks/useActiveSection.ts'

const LINKS = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
] as const

// 'inicio' se observa para que ningún enlace quede marcado al volver arriba.
const SECTION_IDS = ['inicio', ...LINKS.map((link) => link.id)]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="nav">
      <nav className="nav__inner edge" aria-label="Principal">
        <a className="nav__brand" href="#inicio" onClick={close}>
          <span className="nav__mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span>{profile.shortName}</span>
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul id="nav-links" className={open ? 'nav__links is-open' : 'nav__links'}>
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                onClick={close}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
