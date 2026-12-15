import type { FocusIconName } from '../../types/portfolio.ts'
import { FOCUS_GLYPHS } from './focusGlyphs.tsx'

/** Loseta de un área de «Lo que hago» con su glifo (registrado en focusGlyphs.tsx). */
export default function FocusIcon({ name }: { name: FocusIconName }) {
  return (
    <svg className="focus__icon" viewBox="0 0 56 56" aria-hidden="true" focusable="false">
      <rect className="icon-tile" width="56" height="56" rx="14" />
      {FOCUS_GLYPHS[name]}
    </svg>
  )
}
