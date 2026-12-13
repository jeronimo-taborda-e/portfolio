import { profile } from '../data/portfolio.ts'
import EmailCard from './contact/EmailCard.tsx'
import SocialCard from './contact/SocialCard.tsx'

export default function Contact() {
  return (
    <section id="contacto" className="contact band edge field">
      <div className="contact__intro">
        <h2>¿Hablamos?</h2>
        <p>
          Si tienes un proyecto, una práctica o una idea en mente, escríbeme al correo o
          encuéntrame en mis redes.
        </p>
      </div>

      <ul className="contact__list">
        <li>
          <EmailCard email={profile.email} />
        </li>
        {profile.socials.map((social) => (
          <li key={social.label}>
            <SocialCard {...social} />
          </li>
        ))}
      </ul>
    </section>
  )
}
