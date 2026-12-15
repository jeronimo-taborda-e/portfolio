import type { TechName } from '../../data/techRegistry.ts'
import TechLogo from '../tech/TechLogo.tsx'

interface ArtLogoProps {
  name: TechName
  /** Esquina superior izquierda del logo, en unidades del viewBox de la ilustración. */
  x: number
  y: number
  /** Lado del cuadrado que ocupa el logo. */
  size: number
}

/**
 * Coloca el logo de una herramienta del registro dentro de una ilustración SVG.
 *
 * Un `<svg>` anidado con x, y, width y height crea un viewport en esa posición: el `TechLogo` de
 * dentro, sin atributos de tamaño, lo llena entero (100 % por defecto). Así el logo se pinta con el
 * mismo componente y el mismo color de marca que en el resto de la página, sin copiar trazados.
 */
export default function ArtLogo({ name, x, y, size }: ArtLogoProps) {
  return (
    <svg className="art-logo" x={x} y={y} width={size} height={size}>
      <TechLogo name={name} />
    </svg>
  )
}
