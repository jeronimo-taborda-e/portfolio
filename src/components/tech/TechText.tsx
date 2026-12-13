import { Fragment } from 'react'
import { TECH_NAMES } from '../../data/techRegistry.ts'
import TechLabel from './TechLabel.tsx'
import { createTechSplitter } from './techSplitter.ts'

// En la prosa se decoran todas las herramientas del registro, igual que en las etiquetas:
// las que no tienen logo oficial llevan el glifo genérico.
const splitProse = createTechSplitter(TECH_NAMES)

/** Texto con el logo antepuesto a cada herramienta conocida que aparece en él. */
export default function TechText({ text }: { text: string }) {
  return (
    <>
      {splitProse(text).map((segment, index) =>
        segment.kind === 'tech' ? (
          <TechLabel key={index} name={segment.name} />
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        ),
      )}
    </>
  )
}
