import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import DashboardBlock from './DashboardBlock'
import useFetch from '../../hooks/useFetch'
import { formatDateTime } from '../../utils/formatters'

// Liste d'événements en lignes : date en monospace, titre en lien.
export default function EventsBlock({ title, userId, fetchEvents, emptyText, link, linkLabel }) {
  const request = useCallback(() => fetchEvents(userId), [fetchEvents, userId])
  const state = useFetch(request)

  return (
    <DashboardBlock title={title} link={link} linkLabel={linkLabel} state={state}>
      {state.data?.length ? (
        <ul className="dash-rows">
          {state.data.map((event) => (
            <li key={event.id} className="dash-row">
              <span className="dash-row__mono">{formatDateTime(event.start_date)}</span>
              <Link to={`/events/${event.id}`} className="dash-row__main">
                {event.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="dash-empty">{emptyText}</p>
      )}
    </DashboardBlock>
  )
}
