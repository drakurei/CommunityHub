import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import Notice from '../common/Notice'
import useFetch from '../../hooks/useFetch'
import { getEvents } from '../../services/eventService'
import { computeEarnings } from './earnings'
import { formatAmount } from '../../utils/formatters'

function Stat({ label, value }) {
  return (
    <div className="earnings-stat">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

// Argent généré par les inscriptions payantes et statistiques des événements.
export default function EarningsPanel({ userId, canCreateEvents }) {
  const request = useCallback(() => getEvents({ creator_id: userId }), [userId])
  const { data, error, loading } = useFetch(request)

  return (
    <section className="earnings" aria-labelledby="earnings-title">
      <h2 id="earnings-title" className="earnings__title">
        Mes gains et statistiques
      </h2>

      {loading && <div className="skeleton earnings__skeleton" role="status" aria-label="Chargement" />}
      {error && <Notice type="error" error={error} />}

      {data && data.length === 0 && (
        <p className="earnings__empty">
          Vous n’avez pas encore proposé d’événement.{' '}
          {canCreateEvents && <Link to="/events/create">Proposer un événement</Link>}
        </p>
      )}

      {data?.length > 0 && <EarningsContent earnings={computeEarnings(data)} />}
    </section>
  )
}

function EarningsContent({ earnings }) {
  return (
    <>
      <dl className="earnings-stats">
        <Stat label="Argent à reverser" value={formatAmount(earnings.net)} />
        <Stat label="Inscriptions payées" value={formatAmount(earnings.gross)} />
        <Stat label="Commission du site (10 %)" value={formatAmount(earnings.fee)} />
        <Stat label="Événements proposés" value={earnings.eventsCount} />
        <Stat label="Participants inscrits" value={earnings.participants} />
        <Stat
          label="Remplissage moyen"
          value={earnings.fillRate === null ? '—' : `${Math.round(earnings.fillRate * 100)} %`}
        />
      </dl>

      {earnings.revenues.length > 0 && (
        <table className="earnings-table">
          <caption className="visually-hidden">Détail par événement payant</caption>
          <thead>
            <tr>
              <th scope="col">Événement</th>
              <th scope="col">Inscrits</th>
              <th scope="col">Prix</th>
              <th scope="col">Commission</th>
              <th scope="col">À reverser</th>
            </tr>
          </thead>
          <tbody>
            {earnings.revenues.map(({ event, participants, fee, net }) => (
              <tr key={event.id}>
                <th scope="row">
                  <Link to={`/events/${event.id}`}>{event.name}</Link>
                </th>
                <td>{participants}</td>
                <td>{formatAmount(event.price)}</td>
                <td>{formatAmount(fee)}</td>
                <td>{formatAmount(net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Notice type="info">
        Ces montants sont calculés à partir des inscriptions à vos événements payants. L’API ne propose pas encore de
        demande de versement : le bouton sera ajouté dès qu’elle le permettra.
      </Notice>
    </>
  )
}
