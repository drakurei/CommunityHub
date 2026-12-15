import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { ThumbsUp } from 'lucide-react'
import { notify } from '../../features/notifications/notificationsSlice'
import { likeOrganizer } from '../../services/userService'

// Vote positif pour l'organisateur d'un événement passé.
// L'API n'accepte qu'un seul « j'aime » par organisateur : une réponse 409
// veut dire que le vote existe déjà, le bouton passe alors à « Déjà aimé ».
export default function LikeOrganizerButton({ organizerId }) {
  const dispatch = useDispatch()
  const [state, setState] = useState('idle')

  const handleLike = async () => {
    setState('loading')
    try {
      const message = await likeOrganizer(organizerId)
      dispatch(notify({ type: 'success', message: message || 'Merci pour votre vote.' }))
      setState('liked')
    } catch (error) {
      if (error.status === 409) {
        setState('liked')
      } else {
        dispatch(notify({ type: 'error', message: error.message }))
        setState('idle')
      }
    }
  }

  const liked = state === 'liked'

  return (
    <button
      type="button"
      className="like-button"
      onClick={handleLike}
      disabled={liked || state === 'loading'}
      aria-pressed={liked}
    >
      <ThumbsUp size={14} strokeWidth={1.75} aria-hidden="true" />
      {liked ? 'Organisateur aimé' : 'J’aime l’organisateur'}
    </button>
  )
}
