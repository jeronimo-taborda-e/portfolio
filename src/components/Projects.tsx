import { projects } from '../data/portfolio.ts'
import Reveal from './motion/Reveal.tsx'
import ProjectMedia from './ProjectMedia.tsx'
import TechLabel from './tech/TechLabel.tsx'
import TechText from './tech/TechText.tsx'

export default function Projects() {
  return (
    <section id="proyectos" className="band edge">
      <Reveal as="header">
        <h2 className="section-title">Proyectos</h2>
      </Reveal>
      {/* Cada tarjeta se revela por su cuenta: la lista es más alta que la pantalla. */}
      <ul className="projects">
        {projects.map((project) => (
          <Reveal as="li" key={project.title} className="project">
            <ProjectMedia
              title={project.title}
              cover={project.cover}
              image={project.image}
              imageAlt={project.imageAlt}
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
              {(project.repo || project.demo) && (
                <div className="project__links">
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer">
                      Ver código
                      <span className="sr-only"> de {project.title} (se abre en otra pestaña)</span>
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      Ver demo
                      <span className="sr-only"> de {project.title} (se abre en otra pestaña)</span>
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
