import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { CalendarX, Plus } from 'lucide-react'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import Notice from '../components/common/Notice'
import PageHeader from '../components/common/PageHeader'
import PageLoader from '../components/common/PageLoader'
import EventCard from '../components/events/EventCard'
import EventFilters from '../components/events/EventFilters'
import { selectIsAuthenticated } from '../features/auth/authSlice'
import useFetch from '../hooks/useFetch'
import { getCategories } from '../services/categoryService'
import { getEvents } from '../services/eventService'
import '../styles/pages/events.css'

const FILTER_NAMES = ['q', 'category_id', 'type', 'price_type', 'date_filter']

export default function EventsPage() {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const [searchParams, setSearchParams] = useSearchParams()

  const filters = Object.fromEntries(FILTER_NAMES.map((name) => [name, searchParams.get(name) ?? '']))
  const filtersKey = JSON.stringify(filters)

  // La requête ne change que si un filtre change.
  const request = useCallback(() => getEvents(JSON.parse(filtersKey)), [filtersKey])
  const events = useFetch(request)
  const categories = useFetch(getCategories)

  const updateFilter = (name, value) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(name, value)
    else next.delete(name)
    setSearchParams(next)
  }

  return (
    <div className="page">
      <div className="page-container">
        <PageHeader
          eyebrow="Agenda"
          title="Événements"
          lead="Trouvez un événement par mot-clé, catégorie, lieu, tarif ou date."
          actions={
            isAuthenticated && (
              <Button to="/events/create">
                <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
                Créer un événement
              </Button>
            )
          }
        />

        <EventFilters values={filters} categories={categories.data ?? []} onChange={updateFilter} />

        <section className="events-results" aria-live="polite">
          <EventsResults {...events} />
        </section>
      </div>
    </div>
  )
}

function EventsResults({ data, error, loading, reload }) {
  if (loading) return <PageLoader label="Chargement des événements" />

  if (error) {
    return (
      <div className="events-results__error">
        <Notice type="error" error={error} />
        <Button variant="secondary" onClick={reload}>
          Réessayer
        </Button>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <EmptyState icon={CalendarX} title="Aucun événement trouvé">
        Essayez avec d'autres mots-clés ou retirez un filtre.
      </EmptyState>
    )
  }

  return (
    <div className="event-grid">
      {data.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}
