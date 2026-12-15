import { getAssetImageUrl } from '../../data/assetImages.ts'
import type { Profile } from '../../types/portfolio.ts'
import ProfileMonogram from './ProfileMonogram.tsx'

type ProfilePhotoProps = Pick<Profile, 'initials' | 'photo'> & {
  /** Texto alternativo de la foto, ya resuelto. */
  alt: string
}

/**
 * Retrato de «Sobre mí»: la foto de src/assets/ o, si no la hay, el monograma con las
 * iniciales. Los dos van en el mismo marco y miden lo mismo, así que son intercambiables.
 */
export default function ProfilePhoto({ initials, photo, alt }: ProfilePhotoProps) {
  const photoUrl = photo === undefined ? undefined : getAssetImageUrl(photo)

  return (
    <div className="profile-photo">
      {photoUrl === undefined ? (
        <ProfileMonogram initials={initials} />
      ) : (
        <img
          className="profile-photo__media profile-photo__image"
          src={photoUrl}
          alt={alt}
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  )
}
