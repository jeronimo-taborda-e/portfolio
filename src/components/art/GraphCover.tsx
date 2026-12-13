import PixelSprite from './PixelSprite.tsx'
import Sticker from './Sticker.tsx'
import { TANK, TOWER } from './sprites.ts'

/** Vértices del laberinto por donde avanza el convoy. */
const NODES = {
  in: [66, 190],
  a: [112, 146],
  b: [90, 100],
  c: [172, 118],
  d: [150, 198],
  e: [222, 84],
  f: [230, 160],
  g: [292, 108],
  out: [314, 190],
} as const

type NodeName = keyof typeof NODES

const EDGES: readonly (readonly [NodeName, NodeName])[] = [
  ['in', 'a'],
  ['a', 'b'],
  ['a', 'c'],
  ['a', 'd'],
  ['b', 'c'],
  ['b', 'e'],
  ['c', 'e'],
  ['c', 'f'],
  ['d', 'f'],
  ['e', 'g'],
  ['f', 'g'],
  ['f', 'out'],
  ['g', 'out'],
]

/**
 * Ruta más corta de IN a OUT que encuentra Dijkstra (≈291 de longitud euclídea; la siguiente,
 * in→a→d→f→out, mide ≈306). Si se mueven nodos o aristas, hay que volver a comprobarlo.
 */
const ROUTE: readonly NodeName[] = ['in', 'a', 'c', 'f', 'out']

const INNER_NODES: readonly NodeName[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g']
const ENDPOINTS = [
  { name: 'in', label: 'IN' },
  { name: 'out', label: 'OUT' },
] as const

const point = (name: NodeName) => NODES[name].join(' ')
const EDGES_PATH = EDGES.map(([from, to]) => `M${point(from)} L${point(to)}`).join(' ')
const ROUTE_PATH = ROUTE.map((name, i) => `${i === 0 ? 'M' : 'L'}${point(name)}`).join(' ')

/** Partida de war-graph: el convoy sigue la ruta de Dijkstra y una torre vigila el corredor. */
export default function GraphCover() {
  return (
    <svg className="project__art" viewBox="0 0 400 250" aria-hidden="true" focusable="false">
      <rect className="art-shadow" x="52" y="28" width="300" height="204" rx="16" />
      <rect className="art-screen" x="40" y="16" width="300" height="204" rx="16" />

      <text className="art-code art-code--accent" x="56" y="72">
        dijkstra(IN, OUT)
      </text>

      {/* Alcance de la torre */}
      <circle className="art-zone art-zone--violet" cx="258" cy="150" r="46" />
      <circle className="art-trace art-trace--violet art-dashed" cx="258" cy="150" r="46" />

      <path className="art-line" d={EDGES_PATH} />
      <path className="art-trace" d={ROUTE_PATH} />

      {INNER_NODES.map((name) => (
        <circle key={name} className="art-ink" cx={NODES[name][0]} cy={NODES[name][1]} r="4.5" />
      ))}
      {ENDPOINTS.map(({ name, label }) => (
        <g key={name}>
          <circle className="art-highlight" cx={NODES[name][0]} cy={NODES[name][1]} r="7" />
          <text className="art-code art-center" x={NODES[name][0]} y="211">
            {label}
          </text>
        </g>
      ))}

      <PixelSprite map={TOWER} x={251} y={143} size={3} className="art-accent-strong" />
      <PixelSprite map={TANK} x={192} y={136} size={3} className="art-sprite" />

      <path className="art-paper" d="M56 16 H324 A16 16 0 0 1 340 32 V48 H40 V32 A16 16 0 0 1 56 16 Z" />
      <path className="art-none art-stroke" d="M40 48 H340" />
      <circle className="art-ink" cx="60" cy="32" r="5" />
      <circle className="art-accent art-stroke-thin" cx="76" cy="32" r="5" />
      <circle className="art-none art-stroke-thin" cx="92" cy="32" r="5" />
      <text className="art-small" x="108" y="36">
        main.py
      </text>
      <rect className="art-none art-stroke" x="40" y="16" width="300" height="204" rx="16" />

      <Sticker x={322} y={32} angle={6} width={140} label="Python · Pygame" variant="paper" />
    </svg>
  )
}
