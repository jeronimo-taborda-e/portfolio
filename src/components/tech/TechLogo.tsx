import { getTechLogo, type TechName } from '../../data/techRegistry.ts'

/** Glifo neutro para las herramientas sin logo oficial: un hexágono con un punto. */
function GenericGlyph() {
  return (
    <>
      <path className="tech-logo__outline" d="M12 2.5l8.23 4.75v9.5L12 21.5l-8.23-4.75v-9.5Z" />
      <circle className="tech-logo__dot" cx="12" cy="12" r="2.75" />
    </>
  )
}

/** Logo de una herramienta (decorativo: su nombre siempre aparece al lado). */
export default function TechLogo({ name }: { name: TechName }) {
  const logo = getTechLogo(name)
  const colorClass = logo ? logo.colorClass : 'tech-logo--generic'

  return (
    <svg className={`tech-logo ${colorClass}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {logo ? <path d={logo.path} /> : <GenericGlyph />}
    </svg>
  )
}
