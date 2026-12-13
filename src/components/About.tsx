import { profile } from '../data/portfolio.ts'
import TechText from './tech/TechText.tsx'

export default function About() {
  return (
    <section id="sobre-mi" className="about band edge">
      <h2>De la interfaz a los datos</h2>
      <div className="about__body">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>
            <TechText text={paragraph} />
          </p>
        ))}
      </div>
    </section>
  )
}
