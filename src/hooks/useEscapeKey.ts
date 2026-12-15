import { useEffect, useEffectEvent } from 'react'

/**
 * Mientras `active` sea `true`, llama a `onEscape` cada vez que se pulsa Escape en cualquier parte
 * de la página. `onEscape` puede cambiar en cada render: siempre se llama la última versión, sin
 * volver a suscribirse.
 */
export function useEscapeKey(active: boolean, onEscape: () => void): void {
  const handleEscape = useEffectEvent(onEscape)

  useEffect(() => {
    if (!active) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleEscape()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active])
}
