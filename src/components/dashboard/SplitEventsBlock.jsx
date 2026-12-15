import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import DashboardBlock from './DashboardBlock'
import useFetch from '../../hooks/useFetch'
import { splitByDate } from '../../services/eventService'
import { formatDateTime } from '../../utils/formatters'

function EventRows({ events, emptyText, renderAction }) {
  if (events.length === 0) return <p className="dash-empty">{emptyText}</p>

  return (
    <ul className="dash-rows">
      {events.map((event) => (
        <li key={event.id} className={`dash-row${renderAction ? ' dash-row--action' : ''}`}>
          <span className="dash-row__mono">{formatDateTime(event.start_date)}</span>
          <Link to={`/events/${event.id}`} className="dash-row__main">
            {event.name}
          </Link>
          {renderAction?.(event)}
        </li>
      ))}
    </ul>
  )
}

// Événements séparés en deux listes : en cours ou à venir, puis passés.
// Le tri se fait ici à partir des dates, sans dépendre du filtre date de l'API.
export default function SplitEventsBlock({ title, fetchEvents, labels, link, linkLabel, renderPastAction }) {
  const request = useCallback(() => fetchEvents(), [fetchEvents])
  const state = useFetch(request)
  const { current, past } = splitByDate(state.data ?? [])

  return (
    <DashboardBlock title={title} link={link} linkLabel={linkLabel} state={state}>
      <div className="dash-split">
        <div>
          <h3 className="dash-split__title">{labels.current}</h3>
          <EventRows events={current} emptyText={labels.currentEmpty} />
        </div>
        <div>
          <h3 className="dash-split__title">{labels.past}</h3>
          <EventRows events={past} emptyText={labels.pastEmpty} renderAction={renderPastAction} />
        </div>
      </div>
    </DashboardBlock>
  )
}
