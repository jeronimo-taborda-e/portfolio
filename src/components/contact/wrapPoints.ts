/**
 * Parte un dato largo (un correo o una URL) por donde se puede saltar de línea con
 * naturalidad: después de cada «/» y antes de cada «@».
 * «github.com/usuario» → ['github.com/', 'usuario']; «yo@correo.com» → ['yo', '@correo.com'].
 */
export function splitAtWrapPoints(text: string): string[] {
  const parts: string[] = []
  let current = ''

  for (const char of text) {
    if (char === '@' && current !== '') {
      parts.push(current)
      current = ''
    }
    current += char
    if (char === '/') {
      parts.push(current)
      current = ''
    }
  }

  if (current !== '') parts.push(current)
  return parts
}
