import { ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import EventCard from '../events/EventCard'
import HomePanel from './HomePanel'

function AgendaEmpty({ error }) {
  return (
    <div className="agenda-empty">
      <img src="/images/soiree-jeux.webp" alt="Des amis jouent au backgammon autour d'une table" loading="lazy" />
      <div className="agenda-empty__card">
        <p className="agenda-empty__title">
          {error ? 'Le programme est momentanément indisponible' : 'Le prochain rendez-vous reste à inventer'}
        </p>
        <p>
          {error
            ? 'Les événements n’ont pas pu être chargés. Réessayez dans quelques instants.'
            : 'Aucun événement à venir pour le moment. Les organisateurs publient leurs propositions ici.'}
        </p>
        <Button to="/events/create" size="sm">
          Proposer un événement
        </Button>
      </div>
    </div>
  )
}

// Agenda : une colonne d'introduction fixe à gauche, les événements à droite.
export default function AgendaSection({ events, loading, error }) {
  return (
    <HomePanel tone="cream" labelledBy="agenda-title">
      <div className="agenda">
        <div className="agenda__intro">
          <p className="panel-eyebrow">Agenda</p>
          <h2 id="agenda-title" className="panel-title">
            Les prochains rendez-vous
          </h2>
          <p className="panel-lead">
            Ateliers, soirées, sorties : ce que proposent en ce moment les organisateurs de la communauté.
          </p>
          <Button to="/events" variant="secondary">
            Tout l’agenda
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </div>

        <div className="agenda__content">
          {loading && (
            <div className="agenda__grid" aria-hidden="true">
              <div className="skeleton agenda__skeleton" />
              <div className="skeleton agenda__skeleton" />
            </div>
          )}
          {!loading && events.length === 0 && <AgendaEmpty error={error} />}
          {!loading && events.length > 0 && (
            <div className="agenda__grid">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </div>
    </HomePanel>
  )
}
