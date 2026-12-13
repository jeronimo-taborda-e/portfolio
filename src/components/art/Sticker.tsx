interface StickerProps {
  x: number
  y: number
  angle: number
  width: number
  label: string
  /** `accent` usa el color fuerte del tema; `paper`, el color del papel. */
  variant: 'accent' | 'paper'
}

/** Etiqueta redondeada e inclinada, centrada en (x, y). */
export default function Sticker({ x, y, angle, width, label, variant }: StickerProps) {
  return (
    <g className={`art-sticker art-sticker--${variant}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect
        className="art-sticker__shape art-stroke"
        x={-width / 2}
        y="-18"
        width={width}
        height="36"
        rx="18"
      />
      <text className="art-sticker__label art-center" y="5">
        {label}
      </text>
    </g>
  )
}
