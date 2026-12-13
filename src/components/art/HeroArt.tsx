import GameWindow from './GameWindow.tsx'
import Sticker from './Sticker.tsx'

const CARDS = [44, 138] as const

/** Ilustración del inicio: navegador con datos de una API, terminal y un juego en Pygame. */
export default function HeroArt() {
  return (
    <svg className="hero__art" viewBox="0 0 540 470" aria-hidden="true" focusable="false">
      {/* Navegador */}
      <rect className="art-shadow" x="32" y="36" width="400" height="296" rx="16" />
      <rect className="art-paper" x="20" y="24" width="400" height="296" rx="16" />
      <path className="art-none art-stroke" d="M20 64 H420" />
      <circle className="art-ink" cx="44" cy="44" r="6" />
      <circle className="art-accent art-stroke-thin" cx="62" cy="44" r="6" />
      <circle className="art-none art-stroke-thin" cx="80" cy="44" r="6" />
      <rect className="art-none art-stroke-thin" x="110" y="32" width="200" height="24" rx="12" />
      <text className="art-small art-center" x="210" y="48">
        localhost:5173
      </text>

      <rect className="art-ink" x="44" y="86" width="130" height="14" rx="7" />
      <rect className="art-soft" x="44" y="108" width="170" height="8" rx="4" />
      {CARDS.map((x) => (
        <g key={x}>
          <rect className="art-paper art-stroke-thin" x={x} y="132" width="84" height="100" rx="10" />
          <rect className="art-accent" x={x + 8} y="140" width="68" height="44" rx="6" />
          <rect className="art-ink" x={x + 8} y="194" width="56" height="7" rx="3.5" />
          <rect className="art-soft" x={x + 8} y="208" width="40" height="7" rx="3.5" />
        </g>
      ))}
      <rect className="art-ink" x="44" y="248" width="100" height="32" rx="16" />
      <text className="art-button art-center" x="94" y="269">
        Cargar
      </text>

      {/* Respuesta de la API */}
      <rect className="art-screen" x="240" y="84" width="158" height="136" rx="10" />
      <text className="art-code art-code--accent" x="254" y="108">
        GET /api/proyectos
      </text>
      <text className="art-code art-code--muted" x="254" y="128">
        200 OK
      </text>
      <text className="art-code" x="254" y="152">
        {'{'}
      </text>
      <text className="art-code" x="268" y="170">
        "id": 1,
      </text>
      <text className="art-code" x="268" y="188">
        "stack": "react"
      </text>
      <text className="art-code" x="254" y="206">
        {'}'}
      </text>
      <rect className="art-none art-stroke" x="20" y="24" width="400" height="296" rx="16" />

      <path
        className="art-cursor"
        d="M128 262 v30 l7.5 -7 l6.5 13.5 l6 -2.8 l-6.3 -13.2 h10.3 Z"
      />

      {/* Terminal */}
      <rect className="art-shadow" x="34" y="366" width="200" height="84" rx="12" />
      <rect className="art-screen" x="24" y="356" width="200" height="84" rx="12" />
      <path className="art-paper" d="M36 356 H212 A12 12 0 0 1 224 368 V378 H24 V368 A12 12 0 0 1 36 356 Z" />
      <path className="art-none art-stroke" d="M24 378 H224" />
      <circle className="art-ink" cx="40" cy="367" r="4" />
      <circle className="art-none art-stroke-thin" cx="54" cy="367" r="4" />
      <text className="art-small art-center" x="124" y="371">
        terminal
      </text>
      <text className="art-code" x="40" y="404">
        <tspan className="art-code--muted">$</tspan>{' '}
        <tspan className="art-code--accent">npm run dev</tspan>
      </text>
      <text className="art-code art-code--muted" x="40" y="426">
        Local: localhost:5173
      </text>
      <rect className="art-none art-stroke" x="24" y="356" width="200" height="84" rx="12" />

      {/* Juego */}
      <g transform="translate(250 236)">
        <GameWindow />
      </g>

      <Sticker x={388} y={30} angle={7} width={140} label="React · Angular" variant="accent" />
      <Sticker x={458} y={236} angle={-6} width={140} label="Python · Pygame" variant="paper" />
    </svg>
  )
}
