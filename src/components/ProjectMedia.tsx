import { getProjectImageUrl } from '../data/projectImages.ts'
import type { Project } from '../types/portfolio.ts'
import { PROJECT_COVERS } from './art/projectCovers.ts'

type ProjectMediaProps = Pick<Project, 'title' | 'cover' | 'image' | 'imageAlt'>

/** Portada de un proyecto: su captura de src/assets/ o, si no la hay, su ilustración SVG. */
export default function ProjectMedia({ title, cover, image, imageAlt }: ProjectMediaProps) {
  const imageUrl = image === undefined ? undefined : getProjectImageUrl(image)

  if (imageUrl !== undefined) {
    return (
      <div className="project__cover project__cover--image">
        <img
          className="project__image"
          src={imageUrl}
          alt={imageAlt ?? `Captura de ${title}`}
          loading="lazy"
          decoding="async"
        />
      </div>
    )
  }

  const Cover = PROJECT_COVERS[cover]
  return (
    <div className="project__cover field">
      <Cover />
    </div>
  )
}
