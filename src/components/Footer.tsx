import { profile } from '../data/portfolio.ts'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer edge">
      <p>
        © {YEAR} {profile.name}
      </p>
      <p>Hecho con React, TypeScript y Vite</p>
      <a href="#inicio">Volver arriba ↑</a>
    </footer>
  )
}
