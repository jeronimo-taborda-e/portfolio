/**
 * Muestra una URL como se lee: sin protocolo, sin «www.» y sin barra final
 * («https://www.github.com/usuario/» → «github.com/usuario»).
 */
export function toDisplayUrl(url: string): string {
  return url
    .trim()
    .replace(/^[a-z][a-z\d+.-]*:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/+$/, '')
}
