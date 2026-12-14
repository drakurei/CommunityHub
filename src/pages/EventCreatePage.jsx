import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Notice from '../components/common/Notice'
import PageHeader from '../components/common/PageHeader'
import PageLoader from '../components/common/PageLoader'
import EventForm from '../components/events/EventForm'
import { notify } from '../features/notifications/notificationsSlice'
import useFetch from '../hooks/useFetch'
import { getCategories } from '../services/categoryService'
import { createEvent } from '../services/eventService'
import '../styles/pages/events.css'

export default function EventCreatePage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const categories = useFetch(getCategories)

  // Une erreur levée ici est affichée par le formulaire.
  const handleSubmit = async (values) => {
    const { id, message } = await createEvent(values)
    dispatch(notify({ type: 'success', message: message || 'Votre événement est créé.' }))
    navigate(id ? `/events/${id}` : '/events')
  }

  return (
    <div className="event-form-page">
      <PageHeader eyebrow="Agenda" title="Créer un événement" />
      {categories.loading && <PageLoader />}
      {categories.error && <Notice type="error" error={categories.error} />}
      {categories.data && <EventForm categories={categories.data} submitLabel="Créer l'événement" onSubmit={handleSubmit} />}
    </div>
  )
}
