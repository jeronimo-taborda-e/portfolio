import { useId } from 'react'
import PixelSprite from './PixelSprite.tsx'
import { ENEMY, PLAYER } from './sprites.ts'

const STARS = [
  [130, 50],
  [190, 64],
  [236, 46],
  [160, 84],
  [50, 82],
] as const
const COINS = [170, 188, 206] as const
const TILES = [12, 38, 64, 90, 116, 142, 168, 194, 220, 246] as const

/** Ventana de un juego en Pygame. Mide 260 × 208 y se dibuja desde (0, 0). */
export default function GameWindow() {
  const clipId = `game-clip-${useId().replace(/[^\w-]/g, '')}`

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect width="260" height="208" rx="16" />
        </clipPath>
      </defs>

      <rect className="art-shadow" x="12" y="12" width="260" height="208" rx="16" />
      <rect className="art-screen" width="260" height="208" rx="16" />

      <g clipPath={`url(#${clipId})`}>
        <text className="art-code" x="16" y="56">
          PUNTOS 0120
        </text>
        {STARS.map(([x, y]) => (
          <rect key={`${x}-${y}`} className="art-sprite" x={x} y={y} width="3" height="3" />
        ))}
        <rect className="art-accent" x="80" y="146" width="64" height="10" />
        <rect className="art-accent" x="160" y="114" width="78" height="10" />
        {COINS.map((x) => (
          <rect key={x} className="art-accent-strong" x={x} y="94" width="8" height="8" />
        ))}
        <rect className="art-accent" y="180" width="260" height="28" />
        {TILES.map((x) => (
          <rect key={x} className="art-ink" x={x} y="185" width="12" height="4" />
        ))}
        <PixelSprite map={PLAYER} x={24} y={135} size={5} className="art-sprite" />
        <PixelSprite map={ENEMY} x={100} y={164} size={4} className="art-accent-strong" />
      </g>

      <path className="art-paper" d="M16 0 H244 A16 16 0 0 1 260 16 V32 H0 V16 A16 16 0 0 1 16 0 Z" />
      <path className="art-none art-stroke" d="M0 32 H260" />
      <circle className="art-ink" cx="20" cy="16" r="5" />
      <circle className="art-accent art-stroke-thin" cx="36" cy="16" r="5" />
      <circle className="art-none art-stroke-thin" cx="52" cy="16" r="5" />
      <text className="art-small" x="68" y="20">
        juego.py
      </text>
      <rect className="art-none art-stroke" width="260" height="208" rx="16" />
    </g>
  )
}
