import { ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import EventCard from '../events/EventCard'
import HomeSection from './HomeSection'
import RevealHeading from './RevealHeading'
import { publicAsset } from '../../utils/assets'

function AgendaEmpty({ error }) {
  return (
    <div className="agenda-empty">
      <img src={publicAsset('/images/soiree-jeux.webp')} alt="Des amis jouent au backgammon autour d'une table" loading="lazy" />
      <div className="agenda-empty__text">
        <h3>{error ? 'Programme momentanément indisponible' : 'Le prochain rendez-vous reste à inventer'}</h3>
        <p>
          {error
            ? 'Les événements n’ont pas pu être chargés. Réessayez dans quelques instants.'
            : 'Aucun événement à venir pour le moment. Les organisateurs publient leurs propositions ici.'}
        </p>
        <Button to="/events/create" variant="secondary" size="sm">
          Proposer un événement
        </Button>
      </div>
    </div>
  )
}

// Agenda : titre centré sur fond sombre, cartes claires en dessous.
export default function AgendaSection({ events, loading, error }) {
  return (
    <HomeSection tone="dark" labelledBy="agenda-title">
      <header className="section-intro">
        <p className="section-intro__eyebrow">Ateliers, soirées, sorties</p>
        <RevealHeading id="agenda-title" className="section-intro__title">
          Les prochains <span className="text-nowrap">rendez-vous</span>
        </RevealHeading>
        <p className="section-intro__lead">
          Ce que proposent en ce moment les organisateurs de la communauté, sur place ou en ligne.
        </p>
      </header>

      {loading && (
        <div className="agenda-grid" aria-hidden="true">
          <div className="skeleton agenda-grid__skeleton" />
          <div className="skeleton agenda-grid__skeleton" />
          <div className="skeleton agenda-grid__skeleton" />
        </div>
      )}
      {!loading && events.length === 0 && <AgendaEmpty error={error} />}
      {!loading && events.length > 0 && (
        <div className="agenda-grid">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}

      <div className="section-cta">
        <Button to="/events" variant="accent">
          Tout l’agenda
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </div>
    </HomeSection>
  )
}
