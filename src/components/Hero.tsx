import { profile } from '../data/portfolio.ts'
import HeroArt from './art/HeroArt.tsx'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__text">
        <p className="hero__badge">
          <span className="hero__badge-dot" aria-hidden="true" />
          {profile.role}
        </p>
        <h1>{profile.name}</h1>
        <p className="hero__lead">{profile.summary}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#proyectos">
            Ver proyectos
          </a>
          <a className="btn" href="#contacto">
            Contacto
          </a>
        </div>
      </div>

      <div className="hero__field field dots">
        <HeroArt />
      </div>
    </section>
  )
}
