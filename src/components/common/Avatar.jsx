import { useState } from 'react'
import { getDisplayName } from '../../utils/userRoles'

function getInitials(user) {
  const name = getDisplayName(user)
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

// L'API stocke l'avatar sous forme de texte : on ne l'affiche comme image
// que s'il s'agit d'une URL complète, sinon on montre les initiales.
export default function Avatar({ user, size = 40 }) {
  const [imageFailed, setImageFailed] = useState(false)
  const avatarUrl = user?.avatar && /^https?:\/\//.test(user.avatar) ? user.avatar : null

  return (
    <span className="avatar" style={{ '--avatar-size': `${size}px` }} aria-hidden="true">
      {avatarUrl && !imageFailed ? (
        <img src={avatarUrl} alt="" onError={() => setImageFailed(true)} />
      ) : (
        getInitials(user)
      )}
    </span>
  )
}
