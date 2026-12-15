import type { TechName } from '../../data/techRegistry.ts'
import DatabaseCylinder from './hero/DatabaseCylinder.tsx'
import DataLink from './hero/DataLink.tsx'
import HeroArtDefs from './hero/HeroArtDefs.tsx'
import InterfaceWindow from './hero/InterfaceWindow.tsx'
import RequestPill from './hero/RequestPill.tsx'
import PixelSprite from './PixelSprite.tsx'
import { PLAYER } from './sprites.ts'

/*
 * Composición, en unidades del viewBox (360 × 400). En el celular el SVG mide unos 310px de ancho
 * (escala ≈ 0,86): los textos de 13 unidades quedan por encima de 11px reales.
 */
const INTERFACE = { x: 12, y: 26, width: 228, height: 166 } as const
const API = { x: 94, y: 222, width: 256, height: 44 } as const
const DATABASE = { x: 36, y: 292, width: 150, height: 104 } as const

/** Los conectores entran y salen de la cápsula por la misma vertical: el dato la atraviesa. */
const SPINE_X = 300

const INTERFACE_TOOLS: readonly TechName[] = ['React', 'Angular']
const DATABASE_TOOL: TechName = 'PostgreSQL'

/**
 * Ilustración del inicio: una interfaz hecha con React y Angular pide datos a una API REST, que
 * los lee de PostgreSQL. Por los conectores viajan los pulsos de la petición y de la respuesta.
 */
export default function HeroArt() {
  return (
    <svg className="hero__art" viewBox="0 0 360 400" aria-hidden="true" focusable="false">
      <HeroArtDefs flowTop={INTERFACE.y + 40} flowBottom={DATABASE.y + 60} />

      <DataLink
        from={[INTERFACE.x + INTERFACE.width, INTERFACE.y + 52]}
        to={[SPINE_X, API.y]}
        bend="horizontal"
        leg={1}
      />
      <DataLink
        from={[SPINE_X, API.y + API.height]}
        to={[DATABASE.x + DATABASE.width, DATABASE.y + 52]}
        bend="vertical"
        leg={2}
      />

      <InterfaceWindow {...INTERFACE} tools={INTERFACE_TOOLS} />
      <RequestPill {...API} method="GET" path="/api/proyectos" status="200" />
      <DatabaseCylinder {...DATABASE} tool={DATABASE_TOOL} />

      {/*
        Guiño al videojuego: el personaje de Pygame, de pie sobre la ventana. Quieto a propósito: sus
        píxeles van con crispEdges y, al moverse por fracciones de píxel, se deformarían.
      */}
      <PixelSprite map={PLAYER} x={190} y={INTERFACE.y - 22.5} size={2.5} className="art-sprite" />
    </svg>
  )
}
