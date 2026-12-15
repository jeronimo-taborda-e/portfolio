import type { TechName } from '../../../data/techRegistry.ts'
import ArtLogo from '../ArtLogo.tsx'
import WindowBar from '../WindowBar.tsx'

interface InterfaceWindowProps {
  x: number
  y: number
  width: number
  height: number
  /** Una baldosa de componente por herramienta, en fila y en este orden. */
  tools: readonly TechName[]
}

const RADIUS = 18
const BAR_HEIGHT = 30
const PADDING = 18
const TILE_GAP = 10
const TILE_HEIGHT = 62
const TILE_RADIUS = 12
const LOGO_SIZE = 28
/** Hueco del logo a los bordes de su baldosa y a las barras de texto. */
const TILE_INSET = 12

/**
 * Interfaz: una ventana de vidrio hecha de bloques (un título y una fila de componentes). Cada
 * componente lleva el logo de la herramienta con la que se construye.
 */
export default function InterfaceWindow({ x, y, width, height, tools }: InterfaceWindowProps) {
  const contentX = x + PADDING
  const contentWidth = width - 2 * PADDING
  const titleY = y + BAR_HEIGHT + 16
  const tileWidth = (contentWidth - TILE_GAP * (tools.length - 1)) / tools.length
  const tileY = y + height - PADDING - TILE_HEIGHT
  const centerY = tileY + TILE_HEIGHT / 2
  const textX = TILE_INSET * 2 + LOGO_SIZE - 2
  const textWidth = tileWidth - textX - TILE_INSET

  return (
    <g>
      <rect className="art-glass" x={x} y={y} width={width} height={height} rx={RADIUS} />
      <WindowBar
        x={x}
        y={y}
        width={width}
        height={height}
        radius={RADIUS}
        barHeight={BAR_HEIGHT}
        buttonRadius={4.5}
        buttonInset={22}
        paperBody
      >
        <rect className="art-bar" x={contentX} y={titleY} width={contentWidth * 0.46} height="9" rx="4.5" />
        <rect
          className="art-bar art-bar--faint"
          x={contentX}
          y={titleY + 17}
          width={contentWidth * 0.72}
          height="6"
          rx="3"
        />

        {tools.map((name, index) => {
          const tileX = contentX + index * (tileWidth + TILE_GAP)
          return (
            <g key={name}>
              <rect
                className="art-tile"
                x={tileX}
                y={tileY}
                width={tileWidth}
                height={TILE_HEIGHT}
                rx={TILE_RADIUS}
              />
              {/* Destello al llegar la respuesta (solo con movimiento, ver art.css). */}
              <rect
                className="art-flash art-flash--interface"
                x={tileX}
                y={tileY}
                width={tileWidth}
                height={TILE_HEIGHT}
                rx={TILE_RADIUS}
              />
              <ArtLogo
                name={name}
                x={tileX + TILE_INSET}
                y={centerY - LOGO_SIZE / 2}
                size={LOGO_SIZE}
              />
              <rect className="art-bar" x={tileX + textX} y={centerY - 8} width={textWidth} height="6" rx="3" />
              <rect
                className="art-bar art-bar--faint"
                x={tileX + textX}
                y={centerY + 3}
                width={textWidth * 0.66}
                height="5"
                rx="2.5"
              />
            </g>
          )
        })}
      </WindowBar>
    </g>
  )
}
