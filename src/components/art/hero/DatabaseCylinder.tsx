import type { TechName } from '../../../data/techRegistry.ts'
import ArtLogo from '../ArtLogo.tsx'

interface DatabaseCylinderProps {
  /** Caja que ocupa el cilindro entero, tapas incluidas. */
  x: number
  y: number
  width: number
  height: number
  /** Motor de la base de datos: su logo va en una baldosa, en el frente. */
  tool: TechName
}

/** Semieje vertical de las tapas: lo que se ve de su perspectiva. */
const CAP_RY = 15
/** Separaciones entre discos, en fracción del alto del cuerpo. */
const BANDS = [1 / 3, 2 / 3] as const
const TILE_SIZE = 48
const TILE_RADIUS = 12
const LOGO_SIZE = 34

/**
 * Base de datos: un cilindro de vidrio partido en discos, con el logo del motor en una baldosa en
 * el frente (como los componentes de la interfaz).
 */
export default function DatabaseCylinder({ x, y, width, height, tool }: DatabaseCylinderProps) {
  const rx = width / 2
  const centerX = x + rx
  const right = x + width
  const top = y + CAP_RY
  const bottom = y + height - CAP_RY
  // Frente visible: del borde inferior de la tapa al borde inferior del cilindro.
  const frontCenterY = (top + CAP_RY + bottom + CAP_RY) / 2
  const arc = `${rx} ${CAP_RY} 0 0 0`
  const sides = `M${x} ${top} V${bottom} A${arc} ${right} ${bottom} V${top}`
  const bands = BANDS.map((fraction) => {
    const bandY = top + (bottom - top) * fraction
    return `M${x} ${bandY} A${arc} ${right} ${bandY}`
  }).join(' ')

  return (
    <g>
      <path className="art-glass" d={`${sides} A${arc} ${x} ${top} Z`} />
      <ellipse className="art-db-cap" cx={centerX} cy={top} rx={rx} ry={CAP_RY} />
      {/* Destello al llegar la petición (solo con movimiento, ver art.css). */}
      <ellipse className="art-flash art-flash--database" cx={centerX} cy={top} rx={rx} ry={CAP_RY} />
      <path className="art-none art-stroke-thin" d={bands} />
      <path className="art-none art-stroke" d={sides} />
      <ellipse className="art-none art-stroke" cx={centerX} cy={top} rx={rx} ry={CAP_RY} />

      <rect
        className="art-label"
        x={centerX - TILE_SIZE / 2}
        y={frontCenterY - TILE_SIZE / 2}
        width={TILE_SIZE}
        height={TILE_SIZE}
        rx={TILE_RADIUS}
      />
      <ArtLogo name={tool} x={centerX - LOGO_SIZE / 2} y={frontCenterY - LOGO_SIZE / 2} size={LOGO_SIZE} />
    </g>
  )
}
