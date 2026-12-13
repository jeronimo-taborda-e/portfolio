interface StickerProps {
  x: number
  y: number
  angle: number
  width: number
  label: string
  /** Clase de relleno, por ejemplo `art-mint-strong` o `art-paper`. */
  tone: string
}

/** Etiqueta redondeada e inclinada, centrada en (x, y). */
export default function Sticker({ x, y, angle, width, label, tone }: StickerProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect
        className={`${tone} art-stroke`}
        x={-width / 2}
        y="-18"
        width={width}
        height="36"
        rx="18"
      />
      <text className="art-label art-center" y="5">
        {label}
      </text>
    </g>
  )
}
