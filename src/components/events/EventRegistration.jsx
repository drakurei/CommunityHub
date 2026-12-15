import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import Button from '../common/Button'
import Notice from '../common/Notice'
import { notify } from '../../features/notifications/notificationsSlice'
import { PLATFORM_FEE_RATE, isPaidEvent, registerToEvent } from '../../services/eventService'
import { toSerializableError } from '../../utils/apiErrors'
import { formatAmount } from '../../utils/formatters'

// Inscription à un événement : réservée aux membres premium.
// Un événement payant se règle par Stripe (paiement simulé par l'API).
export default function EventRegistration({ event, isAuthenticated, isPremium, isRegistered, isFull, onRegistered }) {
  const dispatch = useDispatch()
  const location = useLocation()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const isPaid = isPaidEvent(event)

  if (!isAuthenticated) {
    return (
      <p>
        <Link to="/login" state={{ from: location }}>
          Connectez-vous
        </Link>{' '}
        pour vous inscrire à cet événement.
      </p>
    )
  }

  if (isRegistered) return <Notice type="info">Vous êtes inscrit à cet événement.</Notice>
  if (isFull) return <Notice type="info">Le nombre maximum de participants est atteint : les inscriptions sont closes.</Notice>

  if (!isPremium) {
    return (
      <p>
        L’inscription aux événements est réservée aux membres premium.{' '}
        <Link to="/premium">Découvrir l’offre premium</Link>
      </p>
    )
  }

  const handleRegister = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await registerToEvent(event.id, 'stripe')
      dispatch(notify({ type: 'success', message: result.message || 'Votre inscription est enregistrée.' }))
      onRegistered()
    } catch (requestError) {
      setError(toSerializableError(requestError))
    } finally {
      setLoading(false)
    }
  }

  const price = Number(event.price)
  const fee = Math.round(price * PLATFORM_FEE_RATE * 100) / 100

  return (
    <div className="event-registration">
      {error && <Notice type="error" error={error} />}

      {isPaid && (
        <div className="event-registration__payment">
          <p className="event-registration__price">{formatAmount(price)}</p>
          <p>
            Paiement par carte via Stripe. Le paiement est simulé : aucun montant n’est réellement débité.
          </p>
          <p className="field__hint">
            Le site reverse le montant à l’organisateur, moins une commission de 10 % ({formatAmount(fee)} sur cette
            inscription).
          </p>
        </div>
      )}

      <Button onClick={handleRegister} loading={loading}>
        {isPaid ? `Payer ${formatAmount(price)} et s’inscrire` : 'S’inscrire'}
      </Button>
    </div>
  )
}
