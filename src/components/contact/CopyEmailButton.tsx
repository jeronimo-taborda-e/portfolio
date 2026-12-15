import { useCopyToClipboard } from '../../hooks/useCopyToClipboard.ts'
import type { CopyEmailTexts } from '../../types/sections.ts'
import { CheckIcon, CopyIcon } from './ContactIcons.tsx'

interface CopyEmailButtonProps {
  email: string
  texts: CopyEmailTexts
}

/**
 * Copia el correo y lo anuncia a los lectores de pantalla. Las dos etiquetas (antes y después
 * de copiar) ocupan la misma celda para que el botón no cambie de ancho.
 */
export default function CopyEmailButton({ email, texts }: CopyEmailButtonProps) {
  const { copied, copy } = useCopyToClipboard()
  const className = copied ? 'contact-action contact-copy contact-copy--done' : 'contact-action contact-copy'

  return (
    <>
      <button type="button" className={className} onClick={() => void copy(email)}>
        <span className="contact-copy__icon">{copied ? <CheckIcon /> : <CopyIcon />}</span>
        <span className="contact-copy__labels">
          <span className="contact-copy__label contact-copy__label--idle">
            {texts.idle}
            <span className="sr-only"> {texts.idleHint}</span>
          </span>
          <span className="contact-copy__label contact-copy__label--done">{texts.done}</span>
        </span>
      </button>
      <p className="sr-only" aria-live="polite">
        {copied ? texts.announcement : ''}
      </p>
    </>
  )
}
