import type { TechName } from '../../data/techRegistry.ts'

/** Trozo de un texto: texto normal o el nombre de una herramienta. */
export type TextSegment =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'tech'; readonly name: TechName }

export type TechSplitter = (text: string) => TextSegment[]

// Letras (con tildes), números y guion bajo: lo que no puede pegarse a un nombre.
const WORD_CHAR = String.raw`[\p{L}\p{N}_]`

// Último carácter de un texto, si es de palabra. Trabaja por puntos de código (flag «u»), así
// que también reconoce las letras que ocupan dos unidades UTF-16.
const ENDS_WITH_WORD_CHAR = new RegExp(`${WORD_CHAR}$`, 'u')

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)
}

/** ¿Hay un carácter de palabra justo antes de `index`? Sustituye a un lookbehind `(?<!…)`. */
function isPrecededByWordChar(text: string, index: number): boolean {
  // Dos unidades UTF-16 bastan para contener el carácter anterior completo.
  return index > 0 && ENDS_WITH_WORD_CHAR.test(text.slice(Math.max(0, index - 2), index))
}

/**
 * Crea una función que parte un texto en trozos y marca los nombres de herramientas.
 * Solo reconoce palabras completas («Git» no coincide dentro de «GitHub») y, si dos
 * nombres empiezan en el mismo sitio, gana el más largo.
 *
 * No usa lookbehind (`(?<!…)`): Safari anterior a la 16.4 no lo entiende y lanza un
 * SyntaxError al cargar el módulo. El borde izquierdo se comprueba a mano.
 */
export function createTechSplitter(names: readonly TechName[]): TechSplitter {
  // Un nombre vacío coincidiría en todas partes sin avanzar.
  const searchable = names.filter((name) => name.length > 0)
  if (searchable.length === 0) return (text) => [{ kind: 'text', text }]

  const byText = new Map<string, TechName>(searchable.map((name) => [name, name]))
  const alternatives = [...searchable]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join('|')
  const pattern = new RegExp(`(?:${alternatives})(?!${WORD_CHAR})`, 'gu')

  return (text) => {
    const segments: TextSegment[] = []
    let cursor = 0
    let match: RegExpExecArray | null

    // La búsqueda es síncrona: basta con reiniciar el estado de la expresión en cada llamada.
    pattern.lastIndex = 0

    while ((match = pattern.exec(text)) !== null) {
      const { index } = match

      // Pegado por la izquierda a otra palabra («xGit»): se descarta y se vuelve a buscar desde
      // el carácter siguiente, no desde el final del descarte, para no saltarse ningún nombre.
      if (isPrecededByWordChar(text, index)) {
        pattern.lastIndex = index + 1
        continue
      }

      const name = byText.get(match[0])
      if (name === undefined) continue
      if (index > cursor) segments.push({ kind: 'text', text: text.slice(cursor, index) })
      segments.push({ kind: 'tech', name })
      cursor = index + match[0].length
    }

    if (cursor < text.length) segments.push({ kind: 'text', text: text.slice(cursor) })
    return segments
  }
}
