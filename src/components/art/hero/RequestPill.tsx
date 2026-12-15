interface RequestPillProps {
  x: number
  y: number
  width: number
  height: number
  /** Verbo HTTP, en la pastilla de color de la izquierda. */
  method: string
  path: string
  /** Código de la respuesta, en la pastilla de la derecha. */
  status: string
}

/** Hueco entre el borde de la cápsula y sus dos pastillas. */
const INSET = 7
const BADGE_WIDTH = 50
const PATH_GAP = 11
/** Baja la línea base del texto (13px) para centrarlo en la cápsula. */
const BASELINE = 4.5

/** API REST: una cápsula de vidrio con una petición (verbo y ruta) y el código de su respuesta. */
export default function RequestPill({ x, y, width, height, method, path, status }: RequestPillProps) {
  const radius = height / 2
  const centerY = y + radius
  const badgeHeight = height - 2 * INSET
  const statusX = x + width - INSET - BADGE_WIDTH

  return (
    <g>
      <rect className="art-glass" x={x} y={y} width={width} height={height} rx={radius} />
      <rect className="art-none art-stroke" x={x} y={y} width={width} height={height} rx={radius} />

      <rect
        className="art-method"
        x={x + INSET}
        y={y + INSET}
        width={BADGE_WIDTH}
        height={badgeHeight}
        rx={badgeHeight / 2}
      />
      <text className="art-method__label art-center" x={x + INSET + BADGE_WIDTH / 2} y={centerY + BASELINE}>
        {method}
      </text>

      <text className="art-path" x={x + INSET + BADGE_WIDTH + PATH_GAP} y={centerY + BASELINE}>
        {path}
      </text>

      <rect
        className="art-status"
        x={statusX}
        y={y + INSET}
        width={BADGE_WIDTH}
        height={badgeHeight}
        rx={badgeHeight / 2}
      />
      <text className="art-status__label art-center" x={statusX + BADGE_WIDTH / 2} y={centerY + BASELINE}>
        {status}
      </text>
    </g>
  )
}
