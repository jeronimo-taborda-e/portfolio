import { useSyncExternalStore } from 'react'

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCED_MOTION)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function getSnapshot(): boolean {
  return window.matchMedia(REDUCED_MOTION).matches
}

/**
 * Si el usuario pide reducir el movimiento («prefers-reduced-motion: reduce»). Sigue la
 * preferencia en vivo: si cambia con la página abierta, el componente vuelve a pintarse con el
 * valor nuevo, sin recargar.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot)
}
