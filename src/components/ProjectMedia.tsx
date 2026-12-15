import { getAssetImageUrl } from '../data/assetImages.ts'
import type { Project } from '../types/portfolio.ts'
import { PROJECT_COVERS } from './art/projectCovers.ts'

type ProjectMediaProps = Pick<Project, 'cover' | 'image'> & {
  /** Texto alternativo de la captura, ya resuelto. */
  alt: string
}

/** Portada de un proyecto: su captura de src/assets/ o, si no la hay, su ilustración SVG. */
export default function ProjectMedia({ cover, image, alt }: ProjectMediaProps) {
  const imageUrl = image === undefined ? undefined : getAssetImageUrl(image)

  if (imageUrl !== undefined) {
    return (
      <div className="project__cover project__cover--image">
        <img
          className="project__image"
          src={imageUrl}
          alt={alt}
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
