// Registro de portadas SVG de los proyectos: el valor de `cover` en src/data/portfolio.ts → su
// ilustración. Para añadir una portada nueva se crea su componente, se añade su nombre a
// `ProjectCover` (src/types/portfolio.ts) y se registra aquí; ProjectMedia no se toca.
// Todas las portadas son intercambiables: no reciben props y dibujan un `svg.project__art`
// con viewBox 0 0 400 250.

import type { ComponentType } from 'react'
import type { ProjectCover } from '../../types/portfolio.ts'
import GraphCover from './GraphCover.tsx'
import MapCover from './MapCover.tsx'
import RagCover from './RagCover.tsx'
import SeismicCover from './SeismicCover.tsx'

export const PROJECT_COVERS: Readonly<Record<ProjectCover, ComponentType>> = {
  seismic: SeismicCover,
  graph: GraphCover,
  rag: RagCover,
  map: MapCover,
}
