import { getDateParts } from '../../utils/formatters'

// Talon de billet : jour, mois et heure d'un événement.
export default function DateStub({ date, muted = false }) {
  const parts = getDateParts(date)
  if (!parts) return null

  return (
    <time className={`date-stub${muted ? ' date-stub--muted' : ''}`} dateTime={String(date).replace(' ', 'T')}>
      <span className="date-stub__day">{parts.day}</span>
      <span className="date-stub__month">{parts.month}</span>
      <span className="date-stub__time">{parts.time}</span>
    </time>
  )
}
