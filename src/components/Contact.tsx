import { profile } from '../data/portfolio.ts'
import EmailCard from './contact/EmailCard.tsx'
import SocialCard from './contact/SocialCard.tsx'
import Reveal from './motion/Reveal.tsx'

export default function Contact() {
  return (
    <section id="contacto" className="contact band edge field">
      <Reveal className="contact__intro" stagger>
        <h2>¿Hablamos?</h2>
        <p>
          Si tienes un proyecto, una práctica o una idea en mente, escríbeme al correo o
          encuéntrame en mis redes.
        </p>
      </Reveal>

      {/* Cada li es un relevo: aparecen las tarjetas (vidrio), no los li que las envuelven. */}
      <Reveal as="ul" className="contact__list" stagger>
        <li className="reveal-relay">
          <EmailCard email={profile.email} />
        </li>
        {profile.socials.map((social) => (
          <li key={social.label} className="reveal-relay">
            <SocialCard {...social} />
          </li>
        ))}
      </Reveal>
    </section>
  )
}
