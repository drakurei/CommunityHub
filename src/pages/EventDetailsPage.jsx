import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil } from 'lucide-react'
import Button from '../components/common/Button'
import Notice from '../components/common/Notice'
import PageLoader from '../components/common/PageLoader'
import DateStub from '../components/events/DateStub'
import EventCover from '../components/events/EventCover'
import EventInfo from '../components/events/EventInfo'
import EventMessages from '../components/events/EventMessages'
import EventPlaces from '../components/events/EventPlaces'
import EventRegistration from '../components/events/EventRegistration'
import { selectCurrentUser, selectIsAuthenticated, selectIsPremium } from '../features/auth/authSlice'
import useFetch from '../hooks/useFetch'
import { findEventImage } from '../services/eventImages'
import {
  canEditEvent,
  getCategoryName,
  getEvent,
  getRegisteredCount,
  isEventPast,
  isPaidEvent,
  isRegisteredToEvent,
} from '../services/eventService'
import { formatPrice } from '../utils/formatters'
import '../styles/pages/events.css'

export default function EventDetailsPage() {
  const { id } = useParams()
  const user = useSelector(selectCurrentUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isPremium = useSelector(selectIsPremium)
  const userId = user?.id

  const request = useCallback(async () => {
    const [details, isRegistered] = await Promise.all([
      getEvent(id),
      // Si cette vérification échoue, la page reste lisible.
      userId ? isRegisteredToEvent(id, userId).catch(() => false) : false,
    ])
    return { ...details, isRegistered }
  }, [id, userId])
  const { data, error, loading, reload } = useFetch(request)

  let content
  if (loading) {
    content = <PageLoader label="Chargement de l'événement" />
  } else if (error) {
    content = <Notice type="error" error={error} />
  } else if (!data?.event) {
    content = <Notice type="info">Cet événement est introuvable.</Notice>
  } else {
    const { event, messages, isRegistered } = data
    const registered = getRegisteredCount(event)
    const isFull = Boolean(event.max_participants) && registered !== null && registered >= Number(event.max_participants)
    const photo = findEventImage(event.image)
    const category = getCategoryName(event)

    content = (
      <article className="event-detail">
        <figure className="event-detail__figure">
          <EventCover event={event} width={1600} className="event-detail__cover" />
          {photo && <figcaption>Photo : {photo.author}, Unsplash</figcaption>}
        </figure>

        <header className="event-detail__header">
          <DateStub date={event.start_date} />
          <div className="event-detail__heading">
            {category && <p className="event-detail__category">{category}</p>}
            <h1>{event.name}</h1>
          </div>
          {canEditEvent(event, user) && (
            <Button to={`/events/${event.id}/edit`} variant="secondary" size="sm">
              <Pencil size={14} strokeWidth={1.75} aria-hidden="true" />
              Modifier
            </Button>
          )}
        </header>

        <div className="event-detail__main">
          {event.introduction && <p className="event-detail__intro">{event.introduction}</p>}
          <EventInfo event={event} />
        </div>

        <aside className="event-detail__booking" aria-labelledby="event-registration-title">
          <h2 id="event-registration-title" className="event-detail__booking-title">
            Inscription
          </h2>
          <p className="event-detail__price tabular">{isPaidEvent(event) ? formatPrice(event.price) : 'Gratuit'}</p>
          <EventPlaces event={event} />
          {isEventPast(event) ? (
            <Notice type="info">Cet événement est terminé.</Notice>
          ) : (
            <EventRegistration
              event={event}
              isAuthenticated={isAuthenticated}
              isPremium={isPremium}
              isRegistered={isRegistered}
              isFull={isFull}
              onRegistered={reload}
            />
          )}
        </aside>

        <EventMessages eventId={event.id} messages={messages} isAuthenticated={isAuthenticated} onSent={reload} />
      </article>
    )
  }

  return (
    <div className="page event-detail-page">
      <div className="page-container">
        <Link to="/events" className="event-detail__back">
          <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
          Tous les événements
        </Link>
        {content}
      </div>
    </div>
  )
}
