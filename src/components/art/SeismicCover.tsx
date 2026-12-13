import Sticker from './Sticker.tsx'

const WAVE_X = 44
const WAVE_STEP = 4
const BASELINE = 126

/** Amplitud de cada muestra del sismograma: ruido de fondo, onda P y onda S que se amortigua. */
const AMPLITUDES = [
  2, 3, 1.5, 2.5, 2, 3, 1.5, 2, 3, 2, 1.5, 2.5, 2, 3,
  6, 9, 7, 11, 8, 10, 7, 9, 6, 8,
  22, 38, 46, 41, 44, 34, 37, 28, 30, 22, 24, 17, 18, 13, 14, 10, 11, 8, 8, 6, 6, 5, 5, 4, 4, 3, 3, 2,
] as const
const P_INDEX = 14
const S_INDEX = 24

const WAVE = AMPLITUDES.map((amplitude, i) => {
  const x = WAVE_X + i * WAVE_STEP
  const y = BASELINE + (i % 2 === 0 ? -amplitude : amplitude)
  return `${i === 0 ? 'M' : 'L'}${x} ${y}`
}).join(' ')

const ARRIVALS = [
  { label: 'P', x: WAVE_X + P_INDEX * WAVE_STEP },
  { label: 'S', x: WAVE_X + S_INDEX * WAVE_STEP },
] as const

const GRID_ROWS = [86, 166] as const
const GRID_COLUMNS = [76, 126, 176, 226, 276] as const

/** Árbol AVL de tres niveles; el color de cada nodo sugiere la prioridad del evento. */
const TREE_EDGES = 'M316 148 L286 178 M316 148 L346 178 M286 178 L271 206 M286 178 L301 206 M346 178 L331 206 M346 178 L361 206'
const TREE_NODES = [
  { x: 316, y: 148, className: 'art-highlight' },
  { x: 286, y: 178, className: 'art-accent-strong' },
  { x: 346, y: 178, className: 'art-accent-strong' },
  { x: 271, y: 206, className: 'art-ink' },
  { x: 301, y: 206, className: 'art-ink' },
  { x: 331, y: 206, className: 'art-ink' },
  { x: 361, y: 206, className: 'art-ink' },
] as const

/** Sismógrafo de sismo-lab con las llegadas P y S y el árbol AVL donde se ordenan los eventos. */
export default function SeismicCover() {
  return (
    <svg className="project__art" viewBox="0 0 400 250" aria-hidden="true" focusable="false">
      {/* Sismógrafo */}
      <rect className="art-shadow" x="38" y="28" width="300" height="190" rx="14" />
      <rect className="art-screen" x="26" y="16" width="300" height="190" rx="14" />

      {GRID_ROWS.map((y) => (
        <path key={y} className="art-line art-line--thin" d={`M26 ${y} H326`} />
      ))}
      {GRID_COLUMNS.map((x) => (
        <path key={x} className="art-line art-line--thin" d={`M${x} 48 V206`} />
      ))}
      <path className="art-line" d={`M26 ${BASELINE} H326`} />

      {ARRIVALS.map(({ label, x }) => (
        <g key={label}>
          <path className="art-trace art-trace--violet art-dashed" d={`M${x} 76 V190`} />
          <text className="art-code" x={x + 5} y="68">
            {label}
          </text>
        </g>
      ))}

      <path className="art-trace" d={WAVE} />

      <circle className="art-highlight" cx="240" cy="64" r="3.5" />
      <text className="art-code" x="250" y="68">
        en vivo
      </text>

      <path className="art-paper" d="M40 16 H312 A14 14 0 0 1 326 30 V48 H26 V30 A14 14 0 0 1 40 16 Z" />
      <path className="art-none art-stroke" d="M26 48 H326" />
      <circle className="art-ink" cx="44" cy="32" r="5" />
      <circle className="art-accent art-stroke-thin" cx="60" cy="32" r="5" />
      <circle className="art-none art-stroke-thin" cx="76" cy="32" r="5" />
      <text className="art-small" x="92" y="36">
        observatorio
      </text>
      <rect className="art-none art-stroke" x="26" y="16" width="300" height="190" rx="14" />

      {/* Árbol AVL */}
      <rect className="art-shadow" x="260" y="134" width="132" height="104" rx="12" />
      <rect className="art-paper" x="250" y="124" width="132" height="104" rx="12" />
      <text className="art-small" x="262" y="146">
        AVL
      </text>
      <path className="art-none art-stroke" d={TREE_EDGES} />
      {TREE_NODES.map(({ x, y, className }) => (
        <circle key={`${x}-${y}`} className={className} cx={x} cy={y} r="7" />
      ))}
      <rect className="art-none art-stroke" x="250" y="124" width="132" height="104" rx="12" />

      <Sticker x={104} y={214} angle={-5} width={128} label="Flask · React" variant="accent" />
    </svg>
  )
}
