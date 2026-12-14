import { profile } from '../data/portfolio.ts'
import Reveal from './motion/Reveal.tsx'
import TechText from './tech/TechText.tsx'

export default function About() {
  return (
    <section id="sobre-mi" className="about band edge">
      <Reveal as="header">
        <h2>De la interfaz a los datos</h2>
      </Reveal>
      <Reveal className="about__body" stagger>
        {profile.about.map((paragraph) => (
          <p key={paragraph}>
            <TechText text={paragraph} />
          </p>
        ))}
      </Reveal>
    </section>
  )
}
