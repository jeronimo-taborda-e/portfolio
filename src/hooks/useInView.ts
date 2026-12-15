import { useEffect, useState } from 'react'
import type { ViewportEdge, ViewportPresence } from '../types/motion.ts'
import { usePrefersReducedMotion } from './usePrefersReducedMotion.ts'

/*
 * Histéresis con dos zonas. El elemento entra cuando asoma en la pantalla recortada un 10 % por
 * arriba y por abajo, y sale solo cuando ha dejado la pantalla entera. Entre las dos zonas no
 * cambia: nunca desaparece algo que aún se ve, ni parpadea al quedarse en el borde.
 */
const ENTER_MARGIN = '-10% 0px -10% 0px'
const LEAVE_MARGIN = '0px'

const OUT_OF_VIEW: ViewportPresence = { inView: false }
/** Sin observar: visible desde el principio, como lo que ya está en pantalla al cargar. */
const ALWAYS_IN_VIEW: ViewportPresence = { inView: true, edge: 'bottom' }

/** Sin IntersectionObserver no hay cómo saber cuándo entra: todo se ve desde el principio. */
const OBSERVER_SUPPORTED = typeof IntersectionObserver !== 'undefined'

/** Lo que las funciones de borde necesitan de una entrada del observador. */
type EntryGeometry = Pick<IntersectionObserverEntry, 'boundingClientRect' | 'rootBounds'>

/**
 * Lado de la zona (`rootBounds`) en que queda un elemento que está fuera de ella: por encima
 * (`'top'`) si termina antes de que empiece la zona y, si no, por debajo (`'bottom'`). Sin
 * `rootBounds` (dentro de un iframe de otro origen), se compara con el borde de arriba de la
 * pantalla.
 */
export function outsideEdge({ boundingClientRect: box, rootBounds: zone }: EntryGeometry): ViewportEdge {
  return box.bottom <= (zone?.top ?? 0) ? 'top' : 'bottom'
}

/**
 * Borde de la zona que cruza un elemento al asomar en ella: el único por el que sobresale.
 * `null` si sobresale por los dos (más alto que la zona) o por ninguno (cabe dentro), o si no
 * hay `rootBounds`: la geometría no basta.
 */
function crossedEdge({ boundingClientRect: box, rootBounds: zone }: EntryGeometry): ViewportEdge | null {
  if (zone === null) return null
  const above = box.top < zone.top
  const below = box.bottom > zone.bottom
  if (above === below) return null
  return above ? 'top' : 'bottom'
}

/**
 * Borde por el que entra un elemento cuando asoma en la zona de entrada.
 *
 * - `lastOutside` es el lado de la zona en que se le vio fuera por última vez (`outsideEdge`), o
 *   `null` si ya estaba dentro cuando empezó a observarse: estaba en pantalla al cargar, así que
 *   entra por abajo y sube, como siempre, aunque asome por encima de la zona.
 * - Si no, el borde que cruza al asomar (`crossedEdge`). Al hacer scroll siempre cruza uno: el de
 *   abajo al bajar y el de arriba al subir, mida lo que mida el elemento. Manda sobre
 *   `lastOutside` porque es la posición de ahora: tras un salto que lo lleva de un lado al otro
 *   sin pasar por la zona, `lastOutside` se queda viejo.
 * - Si no cruza ninguno, es que un salto lo dejó dentro de la zona o cubriéndola entera: el lado
 *   del que venía, `lastOutside`.
 */
export function entryEdge(geometry: EntryGeometry, lastOutside: ViewportEdge | null): ViewportEdge {
  if (lastOutside === null) return 'bottom'
  return crossedEdge(geometry) ?? lastOutside
}

/**
 * Sigue la presencia de `element` en la pantalla: si está y, mientras está, por qué borde entró
 * (`entryEdge`). Cambia cada vez que entra o sale, al bajar y al subir. Mientras el elemento no
 * exista (`null`), espera. Con «reducir movimiento» o sin IntersectionObserver no observa nada y
 * el elemento se ve desde el principio; la preferencia se sigue en vivo, así que si cambia con la
 * página abierta empieza o deja de observar sin recargar. Al desmontar, cambiar de elemento o
 * dejar de observar, desconecta sus observadores.
 */
export function useInView(element: Element | null): ViewportPresence {
  const reducedMotion = usePrefersReducedMotion()
  const observable = OBSERVER_SUPPORTED && !reducedMotion
  const [presence, setPresence] = useState<ViewportPresence>(OUT_OF_VIEW)

  useEffect(() => {
    if (!observable || element === null) return

    // Lado de la zona de entrada en que se vio fuera al elemento por última vez. Sigue en `null`
    // mientras esté dentro desde que empezó a observarse (en pantalla al cargar).
    let lastOutside: ViewportEdge | null = null

    // Las entradas de una misma llamada llegan en orden: cada una fuera de la zona apunta su lado,
    // y cada una dentro es una entrada.
    const enter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            lastOutside = outsideEdge(entry)
            continue
          }
          const edge = entryEdge(entry, lastOutside)
          // Si ya estaba visible, conserva su borde: la animación en curso no cambia de dirección.
          setPresence((current) => (current.inView ? current : { inView: true, edge }))
        }
      },
      { rootMargin: ENTER_MARGIN },
    )

    // Con varias entradas en una misma llamada, la última es la posición actual.
    const leave = new IntersectionObserver(
      (entries) => {
        if (entries.at(-1)?.isIntersecting === false) setPresence(OUT_OF_VIEW)
      },
      { rootMargin: LEAVE_MARGIN },
    )

    enter.observe(element)
    leave.observe(element)
    return () => {
      enter.disconnect()
      leave.disconnect()
      // Lo observado deja de valer: si vuelve a observarse, empieza de cero, como al cargar.
      setPresence(OUT_OF_VIEW)
    }
  }, [element, observable])

  return observable ? presence : ALWAYS_IN_VIEW
}
