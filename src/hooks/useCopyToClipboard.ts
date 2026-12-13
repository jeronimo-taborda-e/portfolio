import { useCallback, useEffect, useState } from 'react'

export interface CopyToClipboard {
  /** `true` durante `resetMs` milisegundos después de cada copia correcta. */
  copied: boolean
  copy: (text: string) => Promise<void>
}

/** Copia texto al portapapeles e indica durante un momento que se ha copiado. */
export function useCopyToClipboard(resetMs = 2000): CopyToClipboard {
  // Momento de la última copia: cada copia nueva reinicia la cuenta atrás.
  const [copiedAt, setCopiedAt] = useState<number | null>(null)

  useEffect(() => {
    if (copiedAt === null) return
    const timer = window.setTimeout(() => setCopiedAt(null), resetMs)
    return () => window.clearTimeout(timer)
  }, [copiedAt, resetMs])

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedAt(Date.now())
    } catch {
      // Sin permiso o sin portapapeles (p. ej. fuera de https): no se marca como copiado.
    }
  }, [])

  return { copied: copiedAt !== null, copy }
}
