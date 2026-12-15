/**
 * Número de orden de una tarjeta a partir de su índice: 0 → «01». Lo comparten las rejillas
 * numeradas (habilidades, «Lo que hago»), para que todas cuenten igual.
 */
export function formatOrder(index: number): string {
  return String(index + 1).padStart(2, '0')
}
