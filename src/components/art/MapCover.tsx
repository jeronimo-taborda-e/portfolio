import { useId } from 'react'
import Sticker from './Sticker.tsx'

const ROADS = [
  'M74 150 C150 128 250 176 378 132',
  'M168 48 C160 110 176 160 160 216',
  'M306 48 L292 216',
] as const
const STREETS = ['M74 94 L378 76', 'M230 48 L240 216', 'M112 48 L122 216', 'M74 198 L378 190'] as const

/** Barrio que se está demarcando: su polígono y los vértices que se pueden mover. */
const DRAFT_ZONE = [
  [184, 62],
  [252, 56],
  [270, 104],
  [226, 128],
  [180, 112],
] as const
const DONE_ZONE = 'M282 120 L352 110 L366 170 L318 196 L276 176 Z'

const PINS = [
  { x: 222, y: 104, className: 'art-accent-strong' },
  { x: 322, y: 160, className: 'art-highlight' },
  { x: 140, y: 100, className: 'art-ink' },
] as const

/** Barras de la gráfica de reportes: altura y si es la que se resalta. */
const BARS = [
  { height: 30, strong: false },
  { height: 48, strong: false },
  { height: 22, strong: false },
  { height: 56, strong: true },
  { height: 38, strong: false },
] as const
const CHART_BASE = 210

const draftPath = `M${DRAFT_ZONE.map((point) => point.join(' ')).join(' L')} Z`

/** Mapa de territorial system: barrios demarcados, anotaciones ciudadanas y un reporte en gráfica. */
export default function MapCover() {
  const clipId = `map-clip-${useId().replace(/[^\w-]/g, '')}`

  return (
    <svg className="project__art" viewBox="0 0 400 250" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clipId}>
          <rect x="74" y="16" width="304" height="200" rx="14" />
        </clipPath>
      </defs>

      {/* Mapa */}
      <rect className="art-shadow" x="86" y="28" width="304" height="200" rx="14" />
      <rect className="art-screen" x="74" y="16" width="304" height="200" rx="14" />

      <g clipPath={`url(#${clipId})`}>
        {STREETS.map((d) => (
          <path key={d} className="art-line" d={d} />
        ))}
        {ROADS.map((d) => (
          <path key={d} className="art-line art-line--road" d={d} />
        ))}

        <path className="art-zone art-zone--violet" d={DONE_ZONE} />
        <path className="art-trace art-trace--violet" d={DONE_ZONE} />
        <path className="art-zone" d={draftPath} />
        <path className="art-trace" d={draftPath} />
        {DRAFT_ZONE.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle className="art-highlight" cx={x} cy={y} r="4.5" />
            <circle className="art-screen" cx={x} cy={y} r="2" />
          </g>
        ))}

        {PINS.map(({ x, y, className }) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <path className={className} d="M0 0 C-2 -6 -10 -11 -10 -19 A10 10 0 0 1 10 -19 C10 -11 2 -6 0 0 Z" />
            <circle className="art-screen" cy="-19" r="3.5" />
          </g>
        ))}
      </g>

      <path className="art-paper" d="M88 16 H364 A14 14 0 0 1 378 30 V48 H74 V30 A14 14 0 0 1 88 16 Z" />
      <path className="art-none art-stroke" d="M74 48 H378" />
      <circle className="art-ink" cx="92" cy="32" r="5" />
      <circle className="art-accent art-stroke-thin" cx="108" cy="32" r="5" />
      <circle className="art-none art-stroke-thin" cx="124" cy="32" r="5" />
      <rect className="art-none art-stroke-thin" x="146" y="23" width="132" height="18" rx="9" />
      <text className="art-small art-center" x="212" y="36">
        localhost:4200
      </text>
      <rect className="art-none art-stroke" x="74" y="16" width="304" height="200" rx="14" />

      {/* Reporte */}
      <rect className="art-shadow" x="24" y="130" width="124" height="104" rx="12" />
      <rect className="art-paper" x="16" y="122" width="124" height="104" rx="12" />
      <text className="art-small" x="30" y="143">
        Reportes
      </text>
      {BARS.map(({ height, strong }, i) => (
        <rect
          key={i}
          className={strong ? 'art-highlight' : 'art-accent-strong'}
          x={30 + i * 21}
          y={CHART_BASE - height}
          width="12"
          height={height}
          rx="3"
        />
      ))}
      <path className="art-none art-stroke-thin" d={`M26 ${CHART_BASE} H130`} />
      <rect className="art-none art-stroke" x="16" y="122" width="124" height="104" rx="12" />

      <Sticker x={306} y={213} angle={-4} width={172} label="Angular · OpenLayers" variant="paper" />
    </svg>
  )
}
