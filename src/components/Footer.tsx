import { footer, profile } from '../data/portfolio.ts'
import TechText from './tech/TechText.tsx'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer edge">
      <p>{footer.copyright(YEAR, profile.name)}</p>
      <p>
        <TechText text={profile.builtWith} />
      </p>
      <a href={`#${footer.backToTop.target}`}>{footer.backToTop.label}</a>
    </footer>
  )
}
