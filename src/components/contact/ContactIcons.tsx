import type { ReactNode } from 'react'

/** Lienzo común de los iconos de contacto: 24 × 24, decorativo, con el trazo por clase. */
function ContactIcon({ children }: { children: ReactNode }) {
  return (
    <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

/** Sobre: canal de correo. */
export function MailIcon() {
  return (
    <ContactIcon>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7.5 8 5.5 8-5.5" />
    </ContactIcon>
  )
}

/** Flecha en diagonal: el enlace se abre fuera de la página. */
export function ArrowIcon() {
  return (
    <ContactIcon>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </ContactIcon>
  )
}

/** Dos hojas superpuestas: copiar. */
export function CopyIcon() {
  return (
    <ContactIcon>
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9" />
    </ContactIcon>
  )
}

/** Marca de verificación: copiado. */
export function CheckIcon() {
  return (
    <ContactIcon>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </ContactIcon>
  )
}
