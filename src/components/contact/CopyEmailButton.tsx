import { useCopyToClipboard } from '../../hooks/useCopyToClipboard.ts'
import { CheckIcon, CopyIcon } from './ContactIcons.tsx'

/**
 * Copia el correo y lo anuncia a los lectores de pantalla. Las dos etiquetas
 * («Copiar» y «Copiado ✓») ocupan la misma celda para que el botón no cambie de ancho.
 */
export default function CopyEmailButton({ email }: { email: string }) {
  const { copied, copy } = useCopyToClipboard()
  const className = copied ? 'contact-action contact-copy contact-copy--done' : 'contact-action contact-copy'

  return (
    <>
      <button type="button" className={className} onClick={() => void copy(email)}>
        <span className="contact-copy__icon">{copied ? <CheckIcon /> : <CopyIcon />}</span>
        <span className="contact-copy__labels">
          <span className="contact-copy__label contact-copy__label--idle">
            Copiar<span className="sr-only"> correo</span>
          </span>
          <span className="contact-copy__label contact-copy__label--done">Copiado ✓</span>
        </span>
      </button>
      <p className="sr-only" aria-live="polite">
        {copied ? 'Correo copiado al portapapeles' : ''}
      </p>
    </>
  )
}
