import { aboutSection, profile } from '../data/portfolio.ts'
import ProfilePhoto from './about/ProfilePhoto.tsx'
import Reveal from './motion/Reveal.tsx'
import TechText from './tech/TechText.tsx'

export default function About() {
  return (
    <section id={aboutSection.id} className="about band edge">
      {/* Escalonado: aparecen el título y luego la foto (vidrio), nunca su contenedor. */}
      <Reveal as="header" className="about__intro" stagger from="left">
        <h2>{aboutSection.title}</h2>
        <ProfilePhoto
          initials={profile.initials}
          photo={profile.photo}
          alt={profile.photoAlt ?? aboutSection.defaultPhotoAlt(profile.name)}
        />
      </Reveal>
      <Reveal className="about__body" stagger from="right">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>
            <TechText text={paragraph} />
          </p>
        ))}
      </Reveal>
    </section>
  )
}
