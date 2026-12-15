interface HeroArtDefsProps {
  /** Alturas (en unidades del viewBox) donde el degradado de los conectores empieza y acaba. */
  flowTop: number
  flowBottom: number
}

/**
 * Degradados de la ilustración del inicio. Los colores van por clase (art.css) y art.css los usa
 * por su id (`fill: url(#…)`, `stroke: url(#…)`), así que los ids son fijos: si se cambian aquí,
 * hay que cambiarlos también allí. La ilustración se pinta una sola vez en la página.
 */
export default function HeroArtDefs({ flowTop, flowBottom }: HeroArtDefsProps) {
  return (
    <defs>
      {/* Vidrio: blanco translúcido que se apaga hacia abajo. */}
      <linearGradient id="hero-art-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" className="art-stop art-stop--glass-top" />
        <stop offset="1" className="art-stop art-stop--glass-bottom" />
      </linearGradient>

      {/* Acento: el degradado violeta → cian de la página (botón principal). */}
      <linearGradient id="hero-art-accent" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" className="art-stop art-stop--violet" />
        <stop offset="1" className="art-stop art-stop--cyan" />
      </linearGradient>

      {/*
        Conectores: un solo degradado vertical para todo el recorrido, de la interfaz (violeta) a la
        base de datos (cian), así los tramos empalman sin saltos de color.
      */}
      <linearGradient
        id="hero-art-flow"
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1={flowTop}
        x2="0"
        y2={flowBottom}
      >
        <stop offset="0" className="art-stop art-stop--violet" />
        <stop offset="1" className="art-stop art-stop--cyan" />
      </linearGradient>
    </defs>
  )
}
