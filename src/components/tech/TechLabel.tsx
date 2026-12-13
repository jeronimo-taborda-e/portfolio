import type { TechName } from '../../data/techRegistry.ts'
import TechLogo from './TechLogo.tsx'

/** Logo + nombre de una herramienta. Nunca se separan en un salto de línea. */
export default function TechLabel({ name }: { name: TechName }) {
  return (
    <span className="tech-label">
      <TechLogo name={name} />
      {name}
    </span>
  )
}
