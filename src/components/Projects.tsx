import type { ComponentType } from 'react'
import { projects } from '../data/portfolio.ts'
import type { ProjectCover } from '../types/portfolio.ts'
import GameCover from './art/GameCover.tsx'
import WebCover from './art/WebCover.tsx'

const COVERS: Record<ProjectCover, ComponentType> = {
  game: GameCover,
  web: WebCover,
}

export default function Projects() {
  return (
    <section id="proyectos" className="band edge">
      <h2 className="section-title">Proyectos</h2>
      <ul className="projects">
        {projects.map((project) => {
          const Cover = COVERS[project.cover]
          return (
            <li key={project.title} className="project">
              <div className="project__cover field dots">
                <Cover />
              </div>
              <div className="project__body">
                <h3>{project.title}</h3>
                <p className="project__desc">{project.description}</p>
                <ul className="project__tags">
                  {project.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
                {(project.repo || project.demo) && (
                  <div className="project__links">
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noreferrer">
                        Ver código ↗
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        Ver demo ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
