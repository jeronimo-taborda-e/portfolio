import type { FocusIconName } from '../../types/portfolio.ts'

function Glyph({ name }: { name: FocusIconName }) {
  switch (name) {
    case 'web':
      return <path className="icon-line" d="M22 20 L14 28 L22 36 M34 20 L42 28 L34 36 M31 17 L25 39" />
    case 'api':
      return <path className="icon-line" d="M14 22 H40 M34 16 L40 22 L34 28 M42 34 H16 M22 28 L16 34 L22 40" />
    case 'game':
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
}

export default function FocusIcon({ name }: { name: FocusIconName }) {
  return (
    <svg className="focus__icon" viewBox="0 0 56 56" aria-hidden="true" focusable="false">
      <rect className="icon-tile" width="56" height="56" rx="14" />
      <Glyph name={name} />
    </svg>
  )
}
