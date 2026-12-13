// Imágenes de los proyectos guardadas en src/assets/.
// import.meta.glob solo incluye los archivos que existen: si falta alguno, el build no se
// rompe y el proyecto muestra su ilustración SVG.
// El glob distingue mayúsculas, así que se listan las extensiones en minúscula y en mayúscula.
// El nombre se busca tal cual: `image` debe escribirse igual que el archivo.

const IMAGE_URLS = import.meta.glob<string>(
  '../assets/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  {
    eager: true,
    import: 'default',
  },
)

const URL_BY_FILE_NAME = new Map(
  Object.entries(IMAGE_URLS).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1), url]),
)

const warnedFileNames = new Set<string>()

function warnMissing(fileName: string) {
  if (warnedFileNames.has(fileName)) return
  warnedFileNames.add(fileName)
  console.warn(`[portafolio] No existe src/assets/${fileName}: se muestra la ilustración SVG del proyecto.`)
}

/** URL de una imagen de src/assets/ a partir de su nombre de archivo, o `undefined` si no existe. */
export function getProjectImageUrl(fileName: string): string | undefined {
  const url = URL_BY_FILE_NAME.get(fileName)
  if (url === undefined && import.meta.env.DEV) warnMissing(fileName)
  return url
}
