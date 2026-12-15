type Point = readonly [x: number, y: number]

interface DataLinkProps {
  from: Point
  to: Point
  /** Primer tramo del codo: en horizontal o en vertical. */
  bend: 'horizontal' | 'vertical'
  /**
   * Tramo del recorrido (1: interfaz ↔ API, 2: API ↔ base de datos). Decide cuándo pasan sus
   * pulsos: la petición baja por el 1 y luego por el 2; la respuesta sube por el 2 y luego por el 1.
   */
  leg: 1 | 2
}

const CORNER_RADIUS = 20
const PORT_RADIUS = 3.5

/** Codo redondeado de `from` a `to`. */
function elbowPath([fromX, fromY]: Point, [toX, toY]: Point, bend: DataLinkProps['bend']): string {
  const dirX = Math.sign(toX - fromX)
  const dirY = Math.sign(toY - fromY)

  return bend === 'horizontal'
    ? `M${fromX} ${fromY} H${toX - CORNER_RADIUS * dirX} Q${toX} ${fromY} ${toX} ${fromY + CORNER_RADIUS * dirY} V${toY}`
    : `M${fromX} ${fromY} V${toY - CORNER_RADIUS * dirY} Q${fromX} ${toY} ${fromX + CORNER_RADIUS * dirX} ${toY} H${toX}`
}

/**
 * Conector con el degradado entre dos piezas, con un puerto en cada extremo. Por él viajan dos
 * pulsos de datos: la petición (de `from` a `to`) y la respuesta (de vuelta). Los pulsos solo se
 * animan, y solo se ven, sin «reducir movimiento» (art.css).
 */
export default function DataLink({ from, to, bend, leg }: DataLinkProps) {
  const d = elbowPath(from, to, bend)

  return (
    <g className={`art-link art-link--leg-${leg}`}>
      <path className="art-link__track" d={d} />
      {/* pathLength normaliza el recorrido a 100: los guiones del pulso no dependen del largo. */}
      <path className="art-link__pulse art-link__pulse--request" d={d} pathLength={100} />
      <path className="art-link__pulse art-link__pulse--response" d={d} pathLength={100} />
      {[from, to].map(([x, y]) => (
        <circle key={`${x}-${y}`} className="art-link__port" cx={x} cy={y} r={PORT_RADIUS} />
      ))}
    </g>
  )
}
