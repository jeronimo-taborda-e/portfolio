import { skills } from '../data/portfolio.ts'
import Reveal from './motion/Reveal.tsx'
import SkillCard from './skills/SkillCard.tsx'
import { formatOrder } from './skills/formatSkill.ts'

export default function Skills() {
  return (
    <section id="habilidades" className="band edge" aria-labelledby="skills-title">
      <Reveal as="header">
        <h2 id="skills-title" className="section-title">
          Herramientas con las que trabajo
        </h2>
      </Reveal>
      <div className="skills">
        {skills.map((group, index) => (
          <SkillCard key={group.category} {...group} order={formatOrder(index)} />
        ))}
      </div>
    </section>
  )
}
