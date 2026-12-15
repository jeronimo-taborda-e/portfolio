import { projects, projectsSection } from '../data/portfolio.ts'
import Reveal from './motion/Reveal.tsx'
import ProjectCard from './projects/ProjectCard.tsx'

export default function Projects() {
  return (
    <section id={projectsSection.id} className="band edge">
      <Reveal as="header" from="left">
        <h2 className="section-title">{projectsSection.title}</h2>
      </Reveal>
      {/* Cada tarjeta se revela por su cuenta: la lista es más alta que la pantalla. */}
      <ul className="projects">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            defaultImageAlt={projectsSection.defaultImageAlt}
            linkTexts={projectsSection.links}
          />
        ))}
      </ul>
    </section>
  )
}
