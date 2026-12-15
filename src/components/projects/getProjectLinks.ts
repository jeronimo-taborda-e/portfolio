import type { Project, ProjectLink, ProjectLinkKind, ProjectLinkLabels } from '../../types/portfolio.ts'

/**
 * Enlaces que tiene un proyecto, con su texto, en el orden de `labels`. Los que el proyecto no
 * tiene (campo omitido o vacío) no salen. Un tipo de enlace nuevo no cambia esta función: basta
 * con su campo en `Project` y su texto en `labels`.
 */
export function getProjectLinks(
  project: Pick<Project, ProjectLinkKind>,
  labels: ProjectLinkLabels,
): ProjectLink[] {
  // Las claves de `labels` son justo los tipos de enlace (lo garantiza `ProjectLinkLabels`).
  const kinds = Object.keys(labels) as ProjectLinkKind[]

  return kinds.flatMap((kind) => {
    const href = project[kind]
    return href ? [{ label: labels[kind], href }] : []
  })
}
