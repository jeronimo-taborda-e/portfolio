import { useEffect, useState } from 'react'

/** Margen inferior negativo: el elemento cuenta como visible cuando ya asoma algo dentro de la pantalla. */
const ROOT_MARGIN = '0px 0px -10% 0px'

/**
 * Sin IntersectionObserver o con «reducir movimiento» no hay animación que esperar: el
 * elemento se considera visible desde el principio.
 */
function startsInView(): boolean {
  return (
    typeof IntersectionObserver === 'undefined' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Indica si `element` ya ha entrado en pantalla. Se dispara una sola vez: en cuanto entra (o si
 * ya quedó por encima, al cargar la página a mitad de recorrido), devuelve `true` para siempre y
 * deja de observar. Mientras el elemento no exista (`null`), espera.
 */
export function useInView(element: Element | null): boolean {
  const [inView, setInView] = useState(startsInView)

  useEffect(() => {
    if (inView || element === null) return

    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries.some(
          // Un elemento que no cruza la pantalla y empieza por encima de ella ya se ha dejado atrás.
          (entry) => entry.isIntersecting || entry.boundingClientRect.top < 0,
        )
        if (!seen) return
        setInView(true)
        observer.disconnect()
      },
      { rootMargin: ROOT_MARGIN },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [element, inView])

  return inView
}
