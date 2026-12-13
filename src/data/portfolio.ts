// Todo el contenido del portafolio vive en este archivo.
// Edítalo para actualizar textos, habilidades o proyectos sin tocar los componentes.

import type { FocusArea, Profile, Project, SkillGroup } from '../types/portfolio.ts'

export const profile: Profile = {
  name: 'Jerónimo Taborda Echeverry',
  shortName: 'Jerónimo Taborda',
  initials: 'JT',
  role: 'Estudiante de Ingeniería de Sistemas y Computación',
  summary:
    'Construyo aplicaciones web con React y Angular y las conecto con datos reales a través de APIs REST. También desarrollé un videojuego con Python y Pygame.',
  about: [
    'Soy estudiante de Ingeniería de Sistemas y Computación. Lo que más me atrae del software es el desarrollo web: diseñar una interfaz y hacer que funcione con datos de verdad.',
    'Trabajo con React y Angular para construir interfaces por componentes, y las comunico con servidores mediante APIs REST para consultar, enviar y mostrar información. Fuera de la web, desarrollé un videojuego en Python con Pygame.',
  ],
  // TODO: reemplaza estos datos de ejemplo por los tuyos.
  email: 'tu-correo@ejemplo.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/tu-usuario' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/tu-usuario' },
  ],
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
    icon: 'game',
    title: 'Videojuegos',
    description:
      'Un juego 2D en Python con Pygame: bucle principal, entradas del jugador y gráficos en pantalla.',
  },
]

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    items: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Integración',
    items: ['APIs REST', 'HTTP', 'JSON'],
  },
  {
    category: 'Otros',
    items: ['Python', 'Pygame', 'Git'],
  },
]

export const projects: Project[] = [
  {
    // TODO: pon el nombre real del juego y describe de qué trata.
    title: 'Videojuego en Pygame',
    description:
      'Videojuego 2D desarrollado en Python con Pygame. Implementa el bucle principal del juego, la lectura de entradas del jugador y el renderizado de gráficos en pantalla.',
    tags: ['Python', 'Pygame'],
    cover: 'game',
  },
  {
    title: 'Portafolio personal',
    description:
      'Este sitio: una aplicación de una sola página hecha con React, TypeScript y Vite, con el contenido separado de los componentes para actualizarlo fácilmente.',
    tags: ['React', 'TypeScript', 'Vite'],
    cover: 'web',
  },
]
