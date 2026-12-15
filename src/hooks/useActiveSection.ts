import { useEffect, useState } from 'react'
import type { SectionId } from '../types/sections.ts'

/**
 * Devuelve el id de la sección que cruza el centro de la pantalla.
 * `ids` debe ser estable (una constante fuera del componente).
 */
export function useActiveSection(ids: readonly SectionId[]): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const id = ids.find((candidate) => candidate === entry.target.id)
          if (id !== undefined) setActive(id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    for (const section of sections) observer.observe(section)
    return () => observer.disconnect()
  }, [ids])

  return active
}
