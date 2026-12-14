/** Número de orden de una tarjeta a partir de su índice: 0 → «01». */
export function formatOrder(index: number): string {
  return String(index + 1).padStart(2, '0')
}

/** Cuántas herramientas tiene un grupo, en singular si es una. */
export function formatCount(count: number): string {
  return `${count} ${count === 1 ? 'herramienta' : 'herramientas'}`
}
