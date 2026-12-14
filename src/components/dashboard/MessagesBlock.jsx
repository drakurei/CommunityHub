import { useCallback } from 'react'
import DashboardBlock from './DashboardBlock'
import { fetchMessages, getMessageDate, getMessageSender, getMessageText, lastReceivedMessages } from './dashboardRequests'
import useFetch from '../../hooks/useFetch'
import { formatDateTime } from '../../utils/formatters'

export default function MessagesBlock({ userId }) {
  const request = useCallback(async () => lastReceivedMessages(await fetchMessages(), userId), [userId])
  const state = useFetch(request)

  return (
    <DashboardBlock title="Derniers messages" link="/messages" linkLabel="Tous les messages" state={state}>
      {state.data?.length ? (
        <ul className="dash-rows">
          {state.data.map((message, index) => (
            <li key={message.id ?? index} className="dash-row dash-row--stacked">
              <span className="dash-row__mono">
                {getMessageSender(message)} · {formatDateTime(getMessageDate(message))}
              </span>
              <span className="dash-row__text">{getMessageText(message)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="dash-empty">Vous n’avez reçu aucun message.</p>
      )}
    </DashboardBlock>
  )
}
