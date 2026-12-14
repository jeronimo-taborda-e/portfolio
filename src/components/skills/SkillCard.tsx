import type { SkillGroup } from '../../types/portfolio.ts'
import Reveal from '../motion/Reveal.tsx'
import TechLabel from '../tech/TechLabel.tsx'
import TechText from '../tech/TechText.tsx'
import { formatCount } from './formatSkill.ts'

type SkillCardProps = SkillGroup & { order: string }

/** Tarjeta de una categoría: cabecera, descripción opcional y una baldosa por herramienta. */
export default function SkillCard({ category, items, description, order }: SkillCardProps) {
  return (
    <Reveal className="skills__card">
      <div className="skills__head">
        <h3 className="skills__name">{category}</h3>
        <span className="skills__index" aria-hidden="true">
          {order}
        </span>
        <span className="skills__count">{formatCount(items.length)}</span>
      </div>
      {description && (
        <p className="skills__desc">
          <TechText text={description} />
        </p>
      )}
      <Reveal as="ul" className="skills__tiles" stagger>
        {items.map((item) => (
          <li key={item} className="skills__tile">
            <TechLabel name={item} />
          </li>
        ))}
      </Reveal>
    </Reveal>
  )
}
