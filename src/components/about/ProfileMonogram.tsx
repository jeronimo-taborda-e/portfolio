import type { Profile } from '../../types/portfolio.ts'

type ProfileMonogramProps = Pick<Profile, 'initials'>

/**
 * Monograma con las iniciales sobre el degradado: ocupa el sitio de la foto mientras no existe.
 * Es decorativo (el nombre ya está en la página), así que los lectores de pantalla lo omiten.
 */
export default function ProfileMonogram({ initials }: ProfileMonogramProps) {
  return (
    <span className="profile-photo__media profile-monogram" aria-hidden="true">
      <span className="profile-monogram__initials">{initials}</span>
    </span>
  )
}
