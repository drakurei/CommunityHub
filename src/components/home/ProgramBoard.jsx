import { Link } from 'react-router-dom'
import { MapPin, Monitor } from 'lucide-react'
import DateStub from '../events/DateStub'
import { formatPrice } from '../../utils/formatters'

function ProgramRow({ event }) {
  const isOnline = event.event_type === 'distanciel'
  const PlaceIcon = isOnline ? Monitor : MapPin

  return (
    <li>
      <Link to={`/events/${event.id}`} className="program-row">
        <DateStub date={event.start_date} />
        <div className="program-row__body">
          <p className="program-row__title">{event.name}</p>
          <p className="program-row__meta">
            <PlaceIcon size={14} strokeWidth={1.5} aria-hidden="true" />
            {isOnline ? 'En ligne' : 'Sur place'}
            <span aria-hidden="true">·</span>
            {event.price_type === 'payant' ? formatPrice(event.price) : 'Gratuit'}
          </p>
        </div>
      </Link>
    </li>
  )
}

// Le « programme affiché » de la page d'accueil : les prochains événements réels.
export default function ProgramBoard({ events, loading, error }) {
  return (
    <aside className="program-board" aria-labelledby="program-title">
      <div className="program-board__head">
        <p id="program-title" className="program-board__title">
          Au programme
        </p>
        <Link to="/events" className="program-board__link">
          Tout voir
        </Link>
      </div>

      {loading && (
        <ul className="program-board__list" aria-hidden="true">
          {[0, 1, 2].map((index) => (
            <li key={index} className="program-row program-row--placeholder">
              <span className="skeleton" style={{ width: 64, height: 72 }} />
              <span className="skeleton" style={{ height: 16, flex: 1 }} />
            </li>
          ))}
        </ul>
      )}

      {!loading && events.length > 0 && (
        <ul className="program-board__list">
          {events.map((event) => (
            <ProgramRow key={event.id} event={event} />
          ))}
        </ul>
      )}

      {!loading && events.length === 0 && (
        <p className="program-board__empty">
          {error
            ? "Le programme n'a pas pu être chargé pour le moment."
            : 'Aucun événement à venir pour le moment. Les organisateurs publient leurs propositions ici.'}
        </p>
      )}

      <p className="program-board__footnote">Programme mis à jour par les organisateurs de la communauté</p>
    </aside>
  )
}
