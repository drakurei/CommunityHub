import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Heart } from 'lucide-react'
import Button from '../common/Button'
import Notice from '../common/Notice'
import { notify } from '../../features/notifications/notificationsSlice'
import { requestContact } from '../../services/contactService'
import { likeOrganizer } from '../../services/userService'
import { toSerializableError } from '../../utils/apiErrors'
import { USER_STATUS } from '../../utils/userRoles'

const RELATION_TEXT = {
  accepted: 'Vous êtes en contact.',
  sent: 'Votre demande est en attente de réponse.',
  received: 'Ce membre vous a envoyé une demande : vous pouvez l’accepter depuis la page Membres.',
  pending: 'Une demande est déjà en cours avec ce membre.',
}

// Seuls les organisateurs peuvent être aimés (pas les administrateurs)
const isLikeable = (member) => Number(member.user_status_id) === USER_STATUS.ORGANIZER

// Boutons « Ajouter en contact » et « J'aime » d'un profil. `relation` vient de findRelation.
export default function MemberActions({ member, relation, onContactRequested }) {
  const dispatch = useDispatch()
  const [busy, setBusy] = useState(null)
  const [error, setError] = useState(null)
  const [liked, setLiked] = useState(false)

  // Chaque action n'affiche son succès qu'après la réponse de l'API.
  const run = async (name, action, onDone) => {
    setBusy(name)
    setError(null)
    try {
      const message = await action()
      dispatch(notify({ type: 'success', message: message || 'Action effectuée.' }))
      onDone()
    } catch (apiError) {
      // 409 : l'API indique que l'action a déjà été faite, on bloque le bouton.
      if (name === 'like' && apiError.status === 409) setLiked(true)
      setError(toSerializableError(apiError))
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="member-actions">
      {error && <Notice type="error" error={error} />}
      {relation ? (
        <p className="member-actions__text">{RELATION_TEXT[relation]}</p>
      ) : (
        <Button
          loading={busy === 'contact'}
          onClick={() => run('contact', () => requestContact(member.id), onContactRequested)}
        >
          Ajouter en contact
        </Button>
      )}
      {relation === 'accepted' && (
        <Button variant="secondary" to={`/messages?to=${member.id}`}>
          Écrire un message
        </Button>
      )}
      {isLikeable(member) && (
        <Button
          variant="secondary"
          loading={busy === 'like'}
          disabled={liked}
          onClick={() => run('like', () => likeOrganizer(member.id), () => setLiked(true))}
        >
          <Heart size={16} strokeWidth={1.75} aria-hidden="true" />
          {liked ? 'Déjà aimé' : "J'aime"}
        </Button>
      )}
    </div>
  )
}
