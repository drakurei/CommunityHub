import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import Button from '../common/Button'
import Notice from '../common/Notice'
import { notify } from '../../features/notifications/notificationsSlice'
import { getMessageAuthor, getMessageText, sendEventMessage } from '../../services/eventService'
import { toSerializableError } from '../../utils/apiErrors'
import { formatDateTime } from '../../utils/formatters'

function MessageForm({ eventId, onSent }) {
  const dispatch = useDispatch()
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (submitEvent) => {
    submitEvent.preventDefault()
    if (!text.trim()) return
    setLoading(true)
    setError(null)
    try {
      await sendEventMessage(eventId, text.trim())
      setText('')
      dispatch(notify({ type: 'success', message: 'Votre commentaire est publié.' }))
      onSent()
    } catch (requestError) {
      setError(toSerializableError(requestError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="event-messages__form" onSubmit={handleSubmit}>
      {error && <Notice type="error" error={error} />}
      <label className="field__label" htmlFor="event-message">
        Votre commentaire
      </label>
      <textarea
        id="event-message"
        className="field__control"
        rows={3}
        value={text}
        onChange={(changeEvent) => setText(changeEvent.target.value)}
      />
      <Button type="submit" variant="secondary" loading={loading} disabled={!text.trim()}>
        Publier
      </Button>
    </form>
  )
}

// Commentaires sous l'événement. Les publier demande d'être connecté.
export default function EventMessages({ eventId, messages, isAuthenticated, onSent }) {
  const location = useLocation()

  return (
    <section className="event-messages" aria-labelledby="event-messages-title">
      <h2 id="event-messages-title">Commentaires</h2>

      {messages.length === 0 ? (
        <p className="event-messages__empty">Aucun commentaire pour le moment.</p>
      ) : (
        <ul className="event-messages__list">
          {messages.map((message, index) => (
            <li key={message.id ?? index}>
              <p className="event-messages__meta">
                {getMessageAuthor(message) ?? 'Membre'}
                {message.created_at && <span> · {formatDateTime(message.created_at)}</span>}
              </p>
              <p>{getMessageText(message)}</p>
            </li>
          ))}
        </ul>
      )}

      {isAuthenticated ? (
        <MessageForm eventId={eventId} onSent={onSent} />
      ) : (
        <p>
          <Link to="/login" state={{ from: location }}>
            Connectez-vous
          </Link>{' '}
          pour laisser un commentaire.
        </p>
      )}
    </section>
  )
}
