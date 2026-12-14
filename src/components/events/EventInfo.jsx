import { CalendarDays, MapPin, Monitor, Tag, UserRound, Users, Wallet } from 'lucide-react'
import { formatDateTime, formatPrice } from '../../utils/formatters'
import { getCategoryName, getCreatorName, getRegisteredCount } from '../../services/eventService'

// Liste des informations pratiques d'un événement.
export default function EventInfo({ event }) {
  const isOnline = event.event_type === 'distanciel'
  const registered = getRegisteredCount(event)
  const places = event.max_participants
    ? `${registered ?? 0} inscrit${registered > 1 ? 's' : ''} sur ${event.max_participants} places`
    : null

  const rows = [
    { icon: CalendarDays, label: 'Début', value: formatDateTime(event.start_date) },
    { icon: CalendarDays, label: 'Fin', value: formatDateTime(event.end_date) },
    { icon: isOnline ? Monitor : MapPin, label: 'Lieu', value: isOnline ? 'En ligne' : 'Sur place' },
    { icon: Wallet, label: 'Tarif', value: event.price_type === 'payant' ? formatPrice(event.price) : 'Gratuit' },
    { icon: Users, label: 'Places', value: places },
    { icon: UserRound, label: 'Organisateur', value: getCreatorName(event) },
    { icon: Tag, label: 'Catégorie', value: getCategoryName(event) },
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
