import { profile } from '../data/portfolio.ts'
import HeroArt from './art/HeroArt.tsx'
import Reveal from './motion/Reveal.tsx'
import TechText from './tech/TechText.tsx'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <Reveal className="hero__text" stagger>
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
          <a className="btn btn--primary" href="#proyectos">
            Ver proyectos
          </a>
          <a className="btn" href="#contacto">
            Contacto
          </a>
        </div>
      </Reveal>

      <Reveal className="hero__field field">
        <HeroArt />
      </Reveal>
    </section>
  )
}
