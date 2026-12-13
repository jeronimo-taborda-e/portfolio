import Sticker from './Sticker.tsx'

const CARD_X = 252
const CARD_WIDTH = 118
const BAR_WIDTH = 74

/** Fragmentos recuperados por similitud, del más parecido al menos parecido. */
const RESULTS = [
  { y: 66, score: 0.91 },
  { y: 118, score: 0.86 },
  { y: 170, score: 0.78 },
] as const

/** Chat de merca-rag: la respuesta del LLM se apoya en las fichas que recupera pgvector. */
export default function RagCover() {
  return (
    <svg className="project__art" viewBox="0 0 400 250" aria-hidden="true" focusable="false">
      {/* Chat */}
      <rect className="art-shadow" x="34" y="28" width="246" height="204" rx="14" />
      <rect className="art-paper" x="22" y="16" width="246" height="204" rx="14" />

      <rect className="art-accent-strong" x="102" y="62" width="142" height="28" rx="14" />
      <text className="art-button art-center" x="173" y="81">
        ¿Qué café hay?
      </text>

      <circle className="art-highlight" cx="40" cy="116" r="9" />
      <rect className="art-screen" x="56" y="102" width="182" height="58" rx="12" />
      <rect className="art-ink" x="68" y="114" width="118" height="7" rx="3.5" />
      <text className="art-code art-code--accent" x="192" y="121">
        [1]
      </text>
      <rect className="art-soft" x="68" y="128" width="150" height="6" rx="3" />
      <rect className="art-soft" x="68" y="141" width="96" height="6" rx="3" />
      <text className="art-code art-code--accent" x="170" y="148">
        [2]
      </text>

      <rect className="art-none art-stroke-thin" x="56" y="168" width="104" height="18" rx="9" />
      <text className="art-small art-center" x="108" y="181">
        3 fragmentos
      </text>

      <rect className="art-none art-stroke-thin" x="34" y="194" width="202" height="18" rx="9" />
      <rect className="art-soft" x="46" y="200.5" width="96" height="5" rx="2.5" />
      <circle className="art-accent-strong" cx="226" cy="203" r="6" />

      <path className="art-none art-stroke" d="M22 48 H268" />
      <circle className="art-ink" cx="42" cy="32" r="5" />
      <circle className="art-accent art-stroke-thin" cx="58" cy="32" r="5" />
      <circle className="art-none art-stroke-thin" cx="74" cy="32" r="5" />
      <rect className="art-none art-stroke-thin" x="92" y="23" width="120" height="18" rx="9" />
      <text className="art-small art-center" x="152" y="36">
        localhost:8501
      </text>
      <rect className="art-none art-stroke" x="22" y="16" width="246" height="204" rx="14" />

      {/* Fichas recuperadas */}
      {RESULTS.map(({ y, score }) => (
        <g key={y}>
          <rect className="art-shadow" x={CARD_X + 8} y={y + 8} width={CARD_WIDTH} height="44" rx="10" />
          <rect className="art-paper art-stroke-thin" x={CARD_X} y={y} width={CARD_WIDTH} height="44" rx="10" />
          <path className="art-ink" d={`M${CARD_X + 12} ${y + 10} h9 l5 5 v15 h-14 Z`} />
          <rect className="art-ink" x={CARD_X + 34} y={y + 12} width="40" height="6" rx="3" />
          <text className="art-code art-code--accent art-center" x={CARD_X + 95} y={y + 19}>
            {score.toFixed(2)}
          </text>
          <rect className="art-soft" x={CARD_X + 34} y={y + 26} width={BAR_WIDTH} height="6" rx="3" />
          <rect className="art-highlight" x={CARD_X + 34} y={y + 26} width={BAR_WIDTH * score} height="6" rx="3" />
        </g>
      ))}

      <Sticker x={318} y={30} angle={6} width={156} label="Python · pgvector" variant="accent" />
    </svg>
  )
}
