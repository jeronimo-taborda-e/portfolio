import type { ReactNode } from 'react'

/** Clases de los tres botones de la barra, de izquierda a derecha: tinta, acento y vacío. */
const BUTTONS = ['art-ink', 'art-accent art-stroke-thin', 'art-none art-stroke-thin'] as const
/** Hueco entre dos botones. */
const BUTTON_GAP = 6
/** Baja la línea base del texto de 11px (.art-small) para centrarlo en la barra. */
const LABEL_BASELINE = 4

/** Barra de direcciones: una cápsula con el texto centrado. */
interface WindowAddress {
  text: string
  /** Borde izquierdo de la cápsula. */
  x: number
  width: number
  height: number
}

interface WindowBarProps {
  /** Esquina superior izquierda de la ventana. Si se omite vale 0 y el contorno no lleva el atributo. */
  x?: number
  y?: number
  width: number
  /** Alto de la ventana entera: lo usa el contorno. */
  height: number
  radius: number
  /** Alto de la barra de título. */
  barHeight?: number
  buttonRadius?: number
  /** Distancia del borde izquierdo de la ventana al centro del primer botón. */
  buttonInset?: number
  /** El cuerpo de la ventana ya es de papel: la barra no lleva relleno propio. */
  paperBody?: boolean
  /** Nombre de archivo, a la izquierda, donde iría un cuarto botón. */
  title?: string
  address?: WindowAddress
  /** Se pinta entre la barra y el contorno, que queda encima. */
  children?: ReactNode
}

/**
 * Barra de título de una ventana de las ilustraciones (relleno de papel, línea separadora, tres
 * botones y título o barra de direcciones) y su contorno, que se pinta el último.
 */
export default function WindowBar({
  x,
  y,
  width,
  height,
  radius,
  barHeight = 32,
  buttonRadius = 5,
  buttonInset = 20,
  paperBody = false,
  title,
  address,
  children,
}: WindowBarProps) {
  const left = x ?? 0
  const top = y ?? 0
  const right = left + width
  const bottom = top + barHeight
  const centerY = top + barHeight / 2
  const buttonX = (index: number) => left + buttonInset + index * (2 * buttonRadius + BUTTON_GAP)

  return (
    <>
      {!paperBody && (
        <path
          className="art-paper"
          d={`M${left + radius} ${top} H${right - radius} A${radius} ${radius} 0 0 1 ${right} ${top + radius} V${bottom} H${left} V${top + radius} A${radius} ${radius} 0 0 1 ${left + radius} ${top} Z`}
        />
      )}
      <path className="art-none art-stroke" d={`M${left} ${bottom} H${right}`} />
      {BUTTONS.map((className, index) => (
        <circle key={className} className={className} cx={buttonX(index)} cy={centerY} r={buttonRadius} />
      ))}
      {title !== undefined && (
        <text className="art-small" x={buttonX(BUTTONS.length)} y={centerY + LABEL_BASELINE}>
          {title}
        </text>
      )}
      {address && (
        <>
          <rect
            className="art-none art-stroke-thin"
            x={address.x}
            y={centerY - address.height / 2}
            width={address.width}
            height={address.height}
            rx={address.height / 2}
          />
          <text className="art-small art-center" x={address.x + address.width / 2} y={centerY + LABEL_BASELINE}>
            {address.text}
          </text>
        </>
      )}
      {children}
      <rect className="art-none art-stroke" x={x} y={y} width={width} height={height} rx={radius} />
    </>
  )
}
