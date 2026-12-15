import type { EmailCardTexts } from '../../types/sections.ts'
import ContactCardText from './ContactCardText.tsx'
import { MailIcon } from './ContactIcons.tsx'
import CopyEmailButton from './CopyEmailButton.tsx'

type EmailCardProps = EmailCardTexts & { email: string }

/**
 * Tarjeta del correo. El enlace mailto se estira sobre toda la tarjeta (con un
 * pseudoelemento) y el botón de copiar, hermano del enlace, queda por encima.
 */
export default function EmailCard({ email, label, copyButton }: EmailCardProps) {
  return (
    <div className="contact-card">
      <span className="contact-card__tile">
        <MailIcon />
      </span>
      <a className="contact-card__link" href={`mailto:${email}`}>
        <ContactCardText label={label} value={email} />
      </a>
      <CopyEmailButton email={email} texts={copyButton} />
    </div>
  )
}
