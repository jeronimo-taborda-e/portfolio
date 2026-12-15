// Todo el contenido del portafolio vive en este archivo.
// Edítalo para actualizar textos, habilidades o proyectos sin tocar los componentes.

import type { FocusArea, Profile, Project, SkillGroup } from '../types/portfolio.ts'
import type {
  AboutSection,
  ContactSection,
  FocusSection,
  FooterTexts,
  HeroSection,
  Navigation,
  ProjectsSection,
  SharedTexts,
  SkillsSection,
} from '../types/sections.ts'

export const profile: Profile = {
  name: 'Jerónimo Taborda Echeverry',
  shortName: 'Jerónimo Taborda',
  initials: 'JT',
  // Foto de «Sobre mí»: guárdala en src/assets/ y escribe aquí su nombre tal cual, con su
  // extensión (png, jpg, jpeg, webp o avif). `photoAlt` es opcional (por defecto, el de
  // `aboutSection.defaultPhotoAlt`). Si el archivo no existe, se muestra un monograma con las
  // iniciales.
  photo: 'photo.jpeg',
  role: 'Estudiante de Ingeniería de Sistemas y Computación',
  summary:
    'Construyo aplicaciones web con React y Angular y las conecto con datos reales a través de APIs REST. También desarrollé un videojuego con Python y Pygame.',
  about: [
    'Soy estudiante de Ingeniería de Sistemas y Computación. Lo que más me atrae del software es el desarrollo web: diseñar una interfaz y hacer que funcione con datos de verdad.',
    'Trabajo con React y Angular para construir interfaces por componentes, y las comunico con servidores mediante APIs REST para consultar, enviar y mostrar información. Fuera de la web, desarrollé un videojuego en Python con Pygame.',
    'Me gusta programar cumpliendo los principios SOLID: que cada pieza tenga una sola responsabilidad y que el código se pueda extender sin tener que reescribirlo.',
  ],
  // TODO: reemplaza estos datos de ejemplo por los tuyos.
  email: 'jtaeche@gmail.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/jeronimo-taborda-e' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jer%C3%B3nimo-taborda-4618ba424/' },
  ],
  builtWith: 'Hecho con React, TypeScript y Vite',
}

export const focusAreas: FocusArea[] = [
  {
    icon: 'web',
    title: 'Interfaces web',
    description:
      'Aplicaciones de una sola página con React y Angular, organizadas en componentes reutilizables.',
  },
  {
    icon: 'api',
    title: 'Consumo de APIs REST',
    description:
      'Peticiones HTTP para consultar y enviar datos en JSON, y mostrarlos en la interfaz.',
  },
  {
    icon: 'database',
    title: 'Bases de datos',
    description:
      'Tablas en PostgreSQL para guardar y consultar los datos de una aplicación, incluida la búsqueda por similitud con pgvector.',
  },
]

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    description: 'Interfaces por componentes, tipadas y adaptables a cualquier pantalla.',
    items: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Integración',
    description: 'Conectar la interfaz con servidores para consultar, enviar y mostrar datos.',
    items: ['APIs REST', 'HTTP', 'JSON'],
  },
  {
    category: 'Otros',
    description: 'Lógica en Python, un videojuego con Pygame y control de versiones con Git.',
    items: ['Python', 'Pygame', 'Git'],
  },
]

// Imágenes de los proyectos: guarda la captura en src/assets/ (png, jpg, jpeg, webp o avif; la
// extensión puede ir en minúscula o en mayúscula, p. ej. «.png» o «.PNG») y escribe en `image` el
// nombre del archivo tal cual, con su extensión y respetando mayúsculas y minúsculas
// («captura.PNG» no encuentra «captura.png»). `imageAlt` es opcional (por defecto, el de
// `projectsSection.defaultImageAlt`). Si el archivo no existe, se muestra la ilustración SVG
// indicada en `cover`.
export const projects: Project[] = [
  {
    title: 'Sismo Lab',
    description:
      'Simulador de eventos sísmicos que los ordena por prioridad en un árbol AVL y los compara con un BST. Un backend en Flask procesa los reportes en cola y envía los cambios en tiempo real a una interfaz en React.',
    tags: ['Python', 'Flask', 'React', 'TypeScript'],
    cover: 'seismic',
    image: 'sismo-lab.png',
    repo: 'https://github.com/sanabriact/sismo-lab',
  },
  {
    title: 'War Graph',
    description:
      'Juego de estrategia en Python con Pygame: un convoy enemigo intenta cruzar un laberinto y el jugador lo detiene desde torres. Toda la lógica usa grafos con peso y algoritmos implementados por el equipo, como BFS, Prim y Dijkstra.',
    tags: ['Python', 'Pygame', 'Groq'],
    cover: 'graph',
    image: 'war-graph.png',
    repo: 'https://github.com/sanabriact/war-graph',
  },
  {
    title: 'Merca RAG',
    description:
      'Sistema de información para un supermercado de Manizales con búsqueda semántica (RAG). Guarda productos y documentos en PostgreSQL con pgvector, recupera fichas e imágenes por similitud y responde preguntas desde un chat web con un LLM.',
    tags: ['Python', 'PostgreSQL', 'pgvector', 'Docker'],
    cover: 'rag',
    image: 'merca-rag.png',
    repo: 'https://github.com/jeronimo-taborda-e/merca-rag',
  },
  {
    title: 'Territorial Valoration System',
    description:
      'Aplicación web en Angular para la valoración territorial. Registra anotaciones ciudadanas con fotos y categorías sobre un mapa de OpenLayers, permite demarcar barrios y genera gráficas a partir de consultas en lenguaje natural.',
    tags: ['Angular', 'TypeScript', 'Firebase'],
    cover: 'map',
    image: 'territorial-valoration.png',
    repo: 'https://github.com/sanabriact/territorial-valoration',
  },
]

// Textos de interfaz que comparten varias secciones.
export const sharedTexts: SharedTexts = {
  newTab: '(se abre en otra pestaña)',
}

// Secciones de la página: su id (el ancla de los enlaces `#id`), su enlace en el menú, su título y
// sus textos de interfaz. Los ids posibles están en `SectionId` (src/types/sections.ts): uno mal
// escrito da error de tipos. Los enlaces apuntan a la sección (`target: contactSection.id`), así
// que cada id se escribe una sola vez.
//
// Para añadir una sección al menú: añade su id a `SectionId`, declara aquí su objeto con `id` y
// `navLabel`, ponlo en `navigation.sections` en el orden del menú, y crea su componente con
// `<section id={…Section.id}>` y añádelo a App.tsx.

export const aboutSection: AboutSection = {
  id: 'sobre-mi',
  navLabel: 'Sobre mí',
  title: 'Sobre mí',
  // Texto alternativo de la foto cuando `profile.photoAlt` no está.
  defaultPhotoAlt: (name) => `Foto de ${name}`,
}

export const focusSection: FocusSection = {
  title: 'Lo que hago',
  titleId: 'focus-title',
}

export const skillsSection: SkillsSection = {
  id: 'habilidades',
  navLabel: 'Habilidades',
  title: 'Herramientas con las que trabajo',
  titleId: 'skills-title',
  countLabel: (count) => `${count} ${count === 1 ? 'herramienta' : 'herramientas'}`,
}

export const projectsSection: ProjectsSection = {
  id: 'proyectos',
  navLabel: 'Proyectos',
  title: 'Proyectos',
  // Texto alternativo de la captura cuando el proyecto no trae `imageAlt`.
  defaultImageAlt: (projectTitle) => `Captura de ${projectTitle}`,
  links: {
    // Un proyecto muestra los enlaces que tenga (`repo`, `demo`), en este orden.
    labels: { repo: 'Ver código', demo: 'Ver demo' },
    hint: (projectTitle) => `de ${projectTitle} ${sharedTexts.newTab}`,
  },
}

export const contactSection: ContactSection = {
  id: 'contacto',
  navLabel: 'Contacto',
  title: '¿Hablamos?',
  intro:
    'Si tienes un proyecto, una práctica o una idea en mente, escríbeme al correo o encuéntrame en mis redes.',
  emailCard: {
    label: 'Correo',
    copyButton: {
      idle: 'Copiar',
      idleHint: 'correo',
      done: 'Copiado ✓',
      announcement: 'Correo copiado al portapapeles',
    },
  },
}

// La portada va después de las demás: sus botones apuntan a ellas.
export const heroSection: HeroSection = {
  id: 'inicio',
  actions: [
    { label: 'Ver proyectos', target: projectsSection.id, primary: true },
    { label: 'Contacto', target: contactSection.id },
  ],
}

export const navigation: Navigation = {
  label: 'Principal',
  home: heroSection.id,
  sections: [aboutSection, skillsSection, projectsSection, contactSection],
  menuId: 'nav-links',
  openLabel: 'Abrir menú',
  closeLabel: 'Cerrar menú',
}

export const footer: FooterTexts = {
  copyright: (year, name) => `© ${year} ${name}`,
  backToTop: { label: 'Volver arriba ↑', target: heroSection.id },
}
