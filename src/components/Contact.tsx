import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio.ts'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      // Sin permiso para el portapapeles: el enlace mailto sigue disponible.
    }
  }

  return (
    <section id="contacto" className="contact band edge field dots">
      <div className="contact__intro">
        <h2>¿Hablamos?</h2>
        <p>
          Si tienes un proyecto, una práctica o una idea en mente, escríbeme al correo o
          encuéntrame en mis redes.
        </p>
      </div>

      <div className="contact__actions">
        <a className="contact__email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact__buttons">
          <button type="button" className="btn btn--primary" onClick={() => void copyEmail()}>
            {copied ? 'Copiado ✓' : 'Copiar correo'}
          </button>
          {profile.socials.map((social) => (
            <a key={social.label} className="btn" href={social.url} target="_blank" rel="noreferrer">
              {social.label} ↗
            </a>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {copied ? 'Correo copiado al portapapeles' : ''}
        </p>
      </div>
    </section>
  )
}
