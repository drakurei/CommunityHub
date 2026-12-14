import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import Button from '../common/Button'
import Notice from '../common/Notice'
import { notify } from '../../features/notifications/notificationsSlice'
import { registerToEvent } from '../../services/eventService'
import { toSerializableError } from '../../utils/apiErrors'

const PAYMENT_OPTIONS = [
  { value: 'stripe', label: 'Carte bancaire (Stripe)', hint: 'Paiement simulé' },
  { value: 'cheque', label: 'Chèque', hint: 'À remettre à l’organisateur' },
]

// Inscription à un événement. Réservée aux membres connectés ; pour un
// événement payant, le membre choisit son moyen de paiement.
export default function EventRegistration({ event, isAuthenticated, isRegistered, isFull, onRegistered }) {
  const dispatch = useDispatch()
  const location = useLocation()
  const [paymentMethod, setPaymentMethod] = useState('stripe')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const isPaid = event.price_type === 'payant'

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
  if (isFull) return <Notice type="info">Il n'y a plus de place disponible.</Notice>

  const handleRegister = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await registerToEvent(event.id, isPaid ? paymentMethod : 'cheque')
      dispatch(notify({ type: 'success', message: result.message || 'Votre inscription est enregistrée.' }))
      onRegistered()
    } catch (requestError) {
      setError(toSerializableError(requestError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="event-registration">
      {error && <Notice type="error" error={error} />}

      {isPaid && (
        <fieldset className="choice-group">
          <legend className="field__label">Moyen de paiement</legend>
          {PAYMENT_OPTIONS.map((option) => (
            <label key={option.value} className="choice">
              <input
                type="radio"
                name="payment_method"
                value={option.value}
                checked={paymentMethod === option.value}
                onChange={() => setPaymentMethod(option.value)}
              />
              <span className="choice__title">{option.label}</span>
              <span className="choice__hint">{option.hint}</span>
            </label>
          ))}
        </fieldset>
      )}

      {isPaid && paymentMethod === 'stripe' && (
        <Notice type="info">
          Le paiement par carte est simulé : aucun montant n'est réellement débité.
        </Notice>
      )}

      <Button onClick={handleRegister} loading={loading}>
        S'inscrire
      </Button>
    </div>
  )
}
