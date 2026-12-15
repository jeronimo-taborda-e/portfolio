import type { FocusIconName } from '../../types/portfolio.ts'
import { FOCUS_GLYPHS } from './focusGlyphs.tsx'

/**
 * Loseta de un área de «Lo que hago» con su glifo (registrado en focusGlyphs.tsx). La loseta es
 * HTML para que focus.css le dé el degradado y el brillo del acento de su tarjeta; el glifo toma
 * su color (currentColor).
 */
export default function FocusIcon({ name }: { name: FocusIconName }) {
  return (
    <span className="focus-icon" aria-hidden="true">
      <svg className="focus-icon__glyph" viewBox="0 0 56 56" focusable="false">
        {FOCUS_GLYPHS[name]}
      </svg>
    </span>
  )
}
