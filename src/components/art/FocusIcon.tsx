import type { ComponentType } from 'react'
import type { FocusIconName } from '../../types/portfolio.ts'

// Glifos de las áreas de «Lo que hago», dibujados sobre la loseta de 56 × 56.

function WebGlyph() {
  return <path className="icon-line" d="M22 20 L14 28 L22 36 M34 20 L42 28 L34 36 M31 17 L25 39" />
}

function ApiGlyph() {
  return <path className="icon-line" d="M14 22 H40 M34 16 L40 22 L34 28 M42 34 H16 M22 28 L16 34 L22 40" />
}

function GameGlyph() {
  return (
    <>
      <path
        className="icon-line"
        d="M20 17 H36 A8 8 0 0 1 44 25 V31 A8 8 0 0 1 36 39 H20 A8 8 0 0 1 12 31 V25 A8 8 0 0 1 20 17 Z M17 28 H25 M21 24 V32"
      />
      <circle className="icon-dot" cx="34" cy="26" r="2.2" />
      <circle className="icon-dot" cx="38" cy="31" r="2.2" />
    </>
  )
}

function DatabaseGlyph() {
  return (
    <>
      <path
        className="icon-line"
        d="M17 19 A11 4 0 0 1 39 19 A11 4 0 0 1 17 19 Z M17 19 V37 A11 4 0 0 0 39 37 V19 M17 28 A11 4 0 0 0 39 28"
      />
      <circle className="icon-dot" cx="33" cy="27" r="1.6" />
      <circle className="icon-dot" cx="33" cy="36" r="1.6" />
    </>
  )
}

/**
 * Registro de glifos: un icono nuevo se añade con su nombre en `FocusIconName`
 * (src/types/portfolio.ts) y su entrada aquí; FocusIcon no se toca.
 */
const FOCUS_GLYPHS: Readonly<Record<FocusIconName, ComponentType>> = {
  web: WebGlyph,
  api: ApiGlyph,
  game: GameGlyph,
  database: DatabaseGlyph,
}

export default function FocusIcon({ name }: { name: FocusIconName }) {
  const Glyph = FOCUS_GLYPHS[name]
  return (
    <svg className="focus__icon" viewBox="0 0 56 56" aria-hidden="true" focusable="false">
      <rect className="icon-tile" width="56" height="56" rx="14" />
      <Glyph />
    </svg>
  )
}
