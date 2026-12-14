import { Link } from 'react-router-dom'
import { MapPin, Monitor } from 'lucide-react'
import DateStub from './DateStub'
import { formatPrice } from '../../utils/formatters'

const MEDIA_TONES = ['coral', 'rose', 'primary']

function getCategoryName(event) {
  return event.category_name ?? event.category?.name ?? 'Événement'
}

function getOrganizerName(event) {
  return event.creator_pseudo ?? event.organizer_pseudo ?? event.pseudo ?? event.creator?.pseudo
}

// L'API stocke l'image sous forme de texte : on l'affiche seulement
// si c'est une URL complète, sinon on garde un aplat de couleur.
function getImageUrl(event) {
  return event.image && /^https?:\/\//.test(event.image) ? event.image : null
}

export default function EventCard({ event }) {
  const isOnline = event.event_type === 'distanciel'
  const PlaceIcon = isOnline ? Monitor : MapPin
  const imageUrl = getImageUrl(event)
  const tone = MEDIA_TONES[Number(event.event_category_id ?? event.id ?? 0) % MEDIA_TONES.length]
  const organizer = getOrganizerName(event)

  return (
    <article className="event-card">
      <Link to={`/events/${event.id}`} className="event-card__link">
        <div className={`event-card__media event-card__media--${tone}`}>
          {imageUrl ? (
            <img src={imageUrl} alt="" loading="lazy" />
          ) : (
            <span className="event-card__category-art" aria-hidden="true">
              {getCategoryName(event)}
            </span>
          )}
          <span className="event-card__badge">{getCategoryName(event)}</span>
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
