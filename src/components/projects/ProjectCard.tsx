import type { Project } from '../../types/portfolio.ts'
import type { ProjectLinkTexts, ProjectsSection } from '../../types/sections.ts'
import Reveal from '../motion/Reveal.tsx'
import ProjectMedia from '../ProjectMedia.tsx'
import TechLabel from '../tech/TechLabel.tsx'
import TechText from '../tech/TechText.tsx'
import { getProjectLinks } from './getProjectLinks.ts'
import ProjectLinks from './ProjectLinks.tsx'

interface ProjectCardProps {
  project: Project
  /** Texto alternativo de su captura si el proyecto no trae `imageAlt`, a partir de su título. */
  defaultImageAlt: ProjectsSection['defaultImageAlt']
  /** Textos de sus enlaces. */
  linkTexts: ProjectLinkTexts
}

/** Tarjeta de un proyecto: portada, título, descripción, etiquetas y enlaces. Se revela sola. */
export default function ProjectCard({ project, defaultImageAlt, linkTexts }: ProjectCardProps) {
  return (
    <Reveal as="li" className="project">
      <ProjectMedia
        cover={project.cover}
        image={project.image}
        alt={project.imageAlt ?? defaultImageAlt(project.title)}
      />
      <div className="project__body">
        <h3>{project.title}</h3>
        <p className="project__desc">
          <TechText text={project.description} />
        </p>
        <ul className="project__tags">
          {project.tags.map((tag) => (
            <li key={tag} className="chip">
              <TechLabel name={tag} />
            </li>
          ))}
        </ul>
        <ProjectLinks
          links={getProjectLinks(project, linkTexts.labels)}
          hint={linkTexts.hint(project.title)}
        />
      </div>
    </Reveal>
  )
}
