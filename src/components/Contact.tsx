import { contactSection, profile, sharedTexts } from '../data/portfolio.ts'
import EmailCard from './contact/EmailCard.tsx'
import SocialCard from './contact/SocialCard.tsx'
import Reveal from './motion/Reveal.tsx'
import TechText from './tech/TechText.tsx'

export default function Contact() {
  return (
    <section id={contactSection.id} className="contact band edge field">
      <Reveal className="contact__intro" stagger from="left">
        <h2>{contactSection.title}</h2>
        <p>
          <TechText text={contactSection.intro} />
        </p>
      </Reveal>

      {/* Cada li es un relevo: aparecen las tarjetas (vidrio), no los li que las envuelven. */}
      <Reveal as="ul" className="contact__list" stagger from="right">
        <li className="reveal-relay">
          <EmailCard email={profile.email} {...contactSection.emailCard} />
        </li>
        {profile.socials.map((social) => (
          <li key={social.label} className="reveal-relay">
            <SocialCard {...social} newTabNote={sharedTexts.newTab} />
          </li>
        ))}
      </Reveal>
    </section>
  )
}
