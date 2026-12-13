import type { SocialLink } from '../../types/portfolio.ts'
import TechLogo from '../tech/TechLogo.tsx'
import ContactCardText from './ContactCardText.tsx'
import { ArrowIcon } from './ContactIcons.tsx'
import { toDisplayUrl } from './displayUrl.ts'

/** Tarjeta de una red social: toda la tarjeta es un enlace que se abre en otra pestaña. */
export default function SocialCard({ label, url }: SocialLink) {
  return (
    <a className="contact-card" href={url} target="_blank" rel="noreferrer">
      <span className="contact-card__tile">
        <TechLogo name={label} />
      </span>
      <ContactCardText label={label} value={toDisplayUrl(url)} />
      <span className="sr-only"> (se abre en otra pestaña)</span>
      <span className="contact-action contact-card__go" aria-hidden="true">
        <ArrowIcon />
      </span>
    </a>
  )
}
