interface PixelSpriteProps {
  map: readonly string[]
  x: number
  y: number
  size: number
  className: string
}

export default function PixelSprite({ map, x, y, size, className }: PixelSpriteProps) {
  return (
    <g className={`art-pixels ${className}`}>
      {map.flatMap((row, r) =>
        [...row].map((cell, c) =>
          cell === 'X' ? (
            <rect
              key={`${r}-${c}`}
              x={x + c * size}
              y={y + r * size}
              width={size}
              height={size}
            />
          ) : null,
        ),
      )}
    </g>
  )
}
