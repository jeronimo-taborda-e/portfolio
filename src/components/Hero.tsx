import { heroSection, profile } from '../data/portfolio.ts'
import HeroArt from './art/HeroArt.tsx'
import Reveal from './motion/Reveal.tsx'
import TechText from './tech/TechText.tsx'

export default function Hero() {
  return (
    <section id={heroSection.id} className="hero">
      <Reveal className="hero__text" stagger from="left">
        <p className="hero__badge">
          <span className="hero__badge-dot" aria-hidden="true" />
          {profile.role}
        </p>
        <h1>{profile.name}</h1>
        <p className="hero__lead">
          <TechText text={profile.summary} />
        </p>
        {/* Relevo: aparecen los botones (vidrio), no su contenedor. */}
        <div className="hero__actions reveal-relay">
          {heroSection.actions.map((action) => (
            <a
              key={action.label}
              className={action.primary ? 'btn btn--primary' : 'btn'}
              href={`#${action.target}`}
            >
              {action.label}
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal className="hero__field field" from="right">
        <HeroArt />
      </Reveal>
    </section>
  )
}
