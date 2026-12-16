import { getRegisteredCount } from '../../services/eventService'

// Places restantes, avec une jauge de remplissage.
export default function EventPlaces({ event }) {
  const max = Number(event.max_participants)
  if (!max) return null

  const registered = getRegisteredCount(event) ?? 0
  const left = Math.max(max - registered, 0)
  const plural = left > 1 ? 's' : ''

  return (
    <div className="event-places">
      <p className="event-places__text tabular">
        <strong>{left === 0 ? 'Complet' : `${left} place${plural} restante${plural}`}</strong>
        <span>
          {registered} inscrit{registered > 1 ? 's' : ''} sur {max}
        </span>
      </p>
      <progress className="event-places__bar" value={Math.min(registered, max)} max={max} aria-label="Places prises" />
    </div>
  )
}
