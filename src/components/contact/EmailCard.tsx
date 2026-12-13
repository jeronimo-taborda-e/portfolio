import ContactCardText from './ContactCardText.tsx'
import { MailIcon } from './ContactIcons.tsx'
import CopyEmailButton from './CopyEmailButton.tsx'

/**
 * Tarjeta del correo. El enlace mailto se estira sobre toda la tarjeta (con un
 * pseudoelemento) y el botón de copiar, hermano del enlace, queda por encima.
 */
export default function EmailCard({ email }: { email: string }) {
  return (
    <div className="contact-card">
      <span className="contact-card__tile">
        <MailIcon />
      </span>
      <a className="contact-card__link" href={`mailto:${email}`}>
        <ContactCardText label="Correo" value={email} />
      </a>
      <CopyEmailButton email={email} />
    </div>
  )
}
