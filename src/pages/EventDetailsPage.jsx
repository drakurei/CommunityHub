import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil } from 'lucide-react'
import Button from '../components/common/Button'
import Notice from '../components/common/Notice'
import PageLoader from '../components/common/PageLoader'
import EventInfo from '../components/events/EventInfo'
import EventMessages from '../components/events/EventMessages'
import EventRegistration from '../components/events/EventRegistration'
import { selectCurrentUser, selectIsAuthenticated, selectIsPremium } from '../features/auth/authSlice'
import useFetch from '../hooks/useFetch'
import { canEditEvent, getEvent, getRegisteredCount, isEventPast } from '../services/eventService'
import '../styles/pages/events.css'

function hasImageUrl(event) {
  return Boolean(event.image) && /^https?:\/\//.test(event.image)
}

// À vérifier quand l'API répondra : indicateur d'inscription de l'utilisateur.
function isUserRegistered(event, user) {
  if (event.is_registered !== undefined) return Boolean(Number(event.is_registered))
  return Boolean(user) && Array.isArray(event.participants) && event.participants.some((p) => String(p.id ?? p.user_id) === String(user.id))
}

export default function EventDetailsPage() {
  const { id } = useParams()
  const user = useSelector(selectCurrentUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isPremium = useSelector(selectIsPremium)
  const request = useCallback(() => getEvent(id), [id])
  const { data, error, loading, reload } = useFetch(request)

  let content
  if (loading) {
    content = <PageLoader label="Chargement de l'événement" />
  } else if (error) {
    content = <Notice type="error" error={error} />
  } else if (!data?.event) {
    content = <Notice type="info">Cet événement est introuvable.</Notice>
  } else {
    const { event, messages } = data
    const registered = getRegisteredCount(event)
    const isFull = Boolean(event.max_participants) && registered !== null && registered >= Number(event.max_participants)

    content = (
      <>
        <header className="event-detail__header">
          <h1>{event.name}</h1>
          {canEditEvent(event, user) && (
            <Button to={`/events/${event.id}/edit`} variant="secondary" size="sm">
              <Pencil size={14} strokeWidth={1.75} aria-hidden="true" />
              Modifier
            </Button>
          )}
        </header>

        {hasImageUrl(event) && <img className="event-detail__image" src={event.image} alt="" />}
        {event.introduction && <p className="event-detail__intro">{event.introduction}</p>}

        <EventInfo event={event} />

        <section className="event-detail__registration" aria-labelledby="event-registration-title">
          <h2 id="event-registration-title">Inscription</h2>
          {isEventPast(event) ? (
            <Notice type="info">Cet événement est terminé.</Notice>
          ) : (
            <EventRegistration
              event={event}
              isAuthenticated={isAuthenticated}
              isPremium={isPremium}
              isRegistered={isUserRegistered(event, user)}
              isFull={isFull}
              onRegistered={reload}
            />
          )}
        </section>

        <EventMessages eventId={event.id} messages={messages} isAuthenticated={isAuthenticated} onSent={reload} />
      </>
    )
  }

  return (
    <div className="page">
      <div className="page-container event-detail">
        <Link to="/events" className="event-detail__back">
          <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
          Tous les événements
        </Link>
        {content}
      </div>
    </div>
  )
}
