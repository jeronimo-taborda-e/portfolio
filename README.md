# Portafolio — Jerónimo Taborda Echeverry

Portafolio personal construido con [React](https://react.dev), TypeScript y [Vite](https://vite.dev).

## Requisitos

- Node.js 20.19+ o 22.12+

## Comandos

```bash
npm install       # instala las dependencias
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # revisa los tipos y genera la versión de producción en dist/
npm run preview   # sirve localmente la versión de producción
npm run lint      # revisa el código con oxlint
```

## Estructura

```
src/
├── data/portfolio.ts     # todo el contenido: perfil, áreas, habilidades y proyectos
├── types/portfolio.ts    # tipos del contenido
├── hooks/                # hooks propios (sección activa del menú)
├── components/           # una sección por componente, solo marcado (sin CSS)
│   └── art/              # ilustraciones SVG: inicio, portadas e iconos
├── styles/               # TODOS los estilos del proyecto
│   ├── main.css          # punto de entrada: importa el resto en orden
│   ├── tokens.css        # colores, fuentes y medidas (tema «Aurora»)
│   └── ...               # un archivo por sección
├── App.tsx
└── main.tsx
```

## Diseño

El estilo de la página se llama «Aurora»: paneles de vidrio translúcido sobre luces de
fondo violeta y cian, con Sora en los títulos e Inter en el texto. Es siempre oscuro.

Las fuentes se sirven desde el propio sitio con Fontsource.

## Editar el contenido

Para cambiar textos, habilidades o proyectos solo hay que editar `src/data/portfolio.ts`.
Los enlaces `repo` y `demo` de cada proyecto son opcionales: si se omiten, no se muestran.
