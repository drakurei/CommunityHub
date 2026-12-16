import { Link } from 'react-router-dom'
import { MapPin, Monitor } from 'lucide-react'
import DateStub from './DateStub'
import EventCover from './EventCover'
import { getCategoryName, getCreatorName } from '../../services/eventService'
import { formatPrice } from '../../utils/formatters'

export default function EventCard({ event }) {
  const isOnline = event.event_type === 'distanciel'
  const PlaceIcon = isOnline ? Monitor : MapPin
  const organizer = getCreatorName(event)

  return (
    <article className="event-card">
      <Link to={`/events/${event.id}`} className="event-card__link">
        <div className="event-card__media">
          <EventCover event={event} width={640} lazy />
          <span className="event-card__badge">{getCategoryName(event) ?? 'Événement'}</span>
        </div>

        <div className="event-card__body">
          <DateStub date={event.start_date} />
          <div className="event-card__text">
            <h3 className="event-card__title">{event.name}</h3>
            <p className="event-card__meta">
              <PlaceIcon size={14} strokeWidth={1.75} aria-hidden="true" />
              {isOnline ? 'En ligne' : 'Sur place'}
              <span aria-hidden="true">·</span>
              <span className="tabular">{event.price_type === 'payant' ? formatPrice(event.price) : 'Gratuit'}</span>
            </p>
            {organizer && <p className="event-card__organizer">Par {organizer}</p>}
          </div>
        </div>
      </Link>
    </article>
  )
}
