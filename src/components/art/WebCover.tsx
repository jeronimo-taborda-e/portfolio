import { useId } from 'react'
import PixelSprite from './PixelSprite.tsx'
import Sticker from './Sticker.tsx'
import { PLAYER } from './sprites.ts'

const NAV_LINKS = [250, 278, 306] as const

/** Este mismo portafolio, dibujado dentro de un navegador. */
export default function WebCover() {
  const clipId = `web-clip-${useId().replace(/[^\w-]/g, '')}`

  return (
    <svg className="project__art" viewBox="0 0 400 250" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clipId}>
          <rect x="34" y="14" width="320" height="206" rx="14" />
        </clipPath>
      </defs>

      <rect className="art-shadow" x="46" y="26" width="320" height="206" rx="14" />
      <rect className="art-paper" x="34" y="14" width="320" height="206" rx="14" />

      <g clipPath={`url(#${clipId})`}>
        {/* Barra de navegación */}
        <rect className="art-mint art-stroke-thin" x="50" y="58" width="14" height="14" rx="3" />
        <rect className="art-ink" x="70" y="62" width="54" height="7" rx="3.5" />
        {NAV_LINKS.map((x) => (
          <rect key={x} className="art-soft" x={x} y="62" width="22" height="6" rx="3" />
        ))}
        <path className="art-none art-stroke-thin" d="M34 80 H354" />

        {/* Texto del inicio */}
        <rect className="art-ink" x="50" y="96" width="110" height="12" rx="3" />
        <rect className="art-ink" x="50" y="114" width="92" height="12" rx="3" />
        <rect className="art-ink" x="50" y="132" width="118" height="12" rx="3" />
        <rect className="art-soft" x="50" y="154" width="120" height="6" rx="3" />
        <rect className="art-soft" x="50" y="165" width="100" height="6" rx="3" />
        <rect className="art-ink" x="50" y="182" width="52" height="16" rx="8" />
        <rect className="art-paper art-stroke-thin" x="108" y="182" width="52" height="16" rx="8" />

        {/* Panel de color con su ilustración */}
        <rect className="art-mint" x="194" y="80" width="160" height="140" />
        <path className="art-none art-stroke-thin" d="M194 80 V220" />
        <rect className="art-paper art-stroke-thin" x="212" y="96" width="96" height="62" rx="6" />
        <rect className="art-ink" x="222" y="108" width="44" height="6" rx="3" />
        <rect className="art-soft" x="222" y="120" width="70" height="5" rx="2.5" />
        <rect className="art-soft" x="222" y="130" width="56" height="5" rx="2.5" />
        <rect className="art-ink" x="250" y="138" width="84" height="58" rx="6" />
        <rect className="art-mint-strong" x="254" y="182" width="76" height="8" rx="2" />
        <PixelSprite map={PLAYER} x={262} y={164} size={2} className="art-white" />
      </g>

      <path className="art-none art-stroke" d="M34 46 H354" />
      <circle className="art-ink" cx="54" cy="30" r="5" />
      <circle className="art-mint art-stroke-thin" cx="70" cy="30" r="5" />
      <circle className="art-none art-stroke-thin" cx="86" cy="30" r="5" />
      <rect className="art-none art-stroke-thin" x="112" y="21" width="170" height="18" rx="9" />
      <text className="art-small art-center" x="197" y="34">
        localhost:5173
      </text>
      <rect className="art-none art-stroke" x="34" y="14" width="320" height="206" rx="14" />

      <Sticker x={98} y={222} angle={-5} width={160} label="React · TypeScript" tone="art-mint-strong" />
    </svg>
  )
}
