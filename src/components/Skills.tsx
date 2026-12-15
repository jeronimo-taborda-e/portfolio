import { skills, skillsSection } from '../data/portfolio.ts'
import Reveal from './motion/Reveal.tsx'
import SkillCard from './skills/SkillCard.tsx'
import { formatOrder } from './skills/formatSkill.ts'

export default function Skills() {
  return (
    <section id={skillsSection.id} className="band edge" aria-labelledby={skillsSection.titleId}>
      <Reveal as="header" from="left">
        <h2 id={skillsSection.titleId} className="section-title">
          {skillsSection.title}
        </h2>
      </Reveal>
      <div className="skills">
        {skills.map((group, index) => (
          <SkillCard
            key={group.category}
            {...group}
            order={formatOrder(index)}
            count={skillsSection.countLabel(group.items.length)}
          />
        ))}
      </div>
    </section>
  )
}
