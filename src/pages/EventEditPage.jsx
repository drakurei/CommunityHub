import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Notice from '../components/common/Notice'
import PageHeader from '../components/common/PageHeader'
import PageLoader from '../components/common/PageLoader'
import EventForm from '../components/events/EventForm'
import { selectCurrentUser } from '../features/auth/authSlice'
import { notify } from '../features/notifications/notificationsSlice'
import useFetch from '../hooks/useFetch'
import { getCategories } from '../services/categoryService'
import { canEditEvent, getEvent, updateEvent } from '../services/eventService'
import '../styles/pages/events.css'

export default function EventEditPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(selectCurrentUser)
  const request = useCallback(() => getEvent(id), [id])
  const eventRequest = useFetch(request)
  const categories = useFetch(getCategories)

  const handleSubmit = async (values) => {
    const { message } = await updateEvent(id, values)
    dispatch(notify({ type: 'success', message: message || "L'événement est mis à jour." }))
    navigate(`/events/${id}`)
  }

  const error = eventRequest.error ?? categories.error
  const event = eventRequest.data?.event

  let content
  if (eventRequest.loading || categories.loading) {
    content = <PageLoader />
  } else if (error) {
    content = <Notice type="error" error={error} />
  } else if (!event) {
    content = <Notice type="info">Cet événement est introuvable.</Notice>
  } else if (!canEditEvent(event, user)) {
    content = (
      <Notice type="error">
        Seul l'organisateur ou un administrateur peut modifier cet événement.{' '}
        <Link to={`/events/${id}`}>Revenir à l'événement</Link>
      </Notice>
    )
  } else {
    content = (
      <EventForm event={event} categories={categories.data} submitLabel="Enregistrer" onSubmit={handleSubmit} />
    )
  }

  return (
    <div className="event-form-page">
      <PageHeader eyebrow="Agenda" title="Modifier l'événement" />
      {content}
    </div>
  )
}
