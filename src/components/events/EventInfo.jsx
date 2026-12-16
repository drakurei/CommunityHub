import { CalendarDays, MapPin, Monitor, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatLongDate, formatTime } from '../../utils/formatters'
import { getCreatorId, getCreatorName } from '../../services/eventService'

function DateValue({ date }) {
  return (
    <>
      {formatLongDate(date)}
      <span className="event-info__time"> à {formatTime(date)}</span>
    </>
  )
}

// Informations pratiques : dates, lieu et organisateur.
// Le tarif et les places sont dans le bloc d'inscription.
export default function EventInfo({ event }) {
  const isOnline = event.event_type === 'distanciel'
  const creatorId = getCreatorId(event)
  const creatorName = getCreatorName(event)

  const rows = [
    { icon: CalendarDays, label: 'Début', value: event.start_date && <DateValue date={event.start_date} /> },
    { icon: CalendarDays, label: 'Fin', value: event.end_date && <DateValue date={event.end_date} /> },
    { icon: isOnline ? Monitor : MapPin, label: 'Lieu', value: isOnline ? 'En ligne' : 'Sur place' },
    {
      icon: UserRound,
      label: 'Organisateur',
      value: creatorName && (creatorId ? <Link to={`/members/${creatorId}`}>{creatorName}</Link> : creatorName),
    },
  ].filter((row) => row.value)

  return (
    <dl className="event-info">
      {rows.map(({ icon: Icon, label, value }) => (
        <div key={label} className="event-info__row">
          <dt>
            <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
            {label}
          </dt>
          <dd className="tabular">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
