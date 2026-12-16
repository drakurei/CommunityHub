import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Notice from '../components/common/Notice'
import PageHeader from '../components/common/PageHeader'
import PageLoader from '../components/common/PageLoader'
import PremiumRequired from '../components/common/PremiumRequired'
import EventForm from '../components/events/EventForm'
import { selectIsAdmin, selectIsPremium } from '../features/auth/authSlice'
import { notify } from '../features/notifications/notificationsSlice'
import useFetch from '../hooks/useFetch'
import { getCategories } from '../services/categoryService'
import { createEvent } from '../services/eventService'
import '../styles/pages/events.css'

// Proposer un événement est réservé aux membres premium (et aux administrateurs).
export default function EventCreatePage() {
  const premium = useSelector(selectIsPremium)
  const admin = useSelector(selectIsAdmin)
  const canCreate = premium || admin
  if (!canCreate) {
    return (
      <div className="event-form-page">
        <PageHeader eyebrow="Agenda" title="Créer un événement" />
        <PremiumRequired>
          Seuls les membres premium peuvent proposer un événement. Passez à l’offre premium pour organiser vos
          ateliers, sorties ou soirées.
        </PremiumRequired>
      </div>
    )
  }
  return <EventCreateForm />
}

function EventCreateForm() {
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
      {categories.data?.length === 0 && (
        <Notice type="info">
          Aucune catégorie n’existe encore : un administrateur doit en créer avant qu’un événement puisse être proposé.
        </Notice>
      )}
      {categories.data?.length > 0 && <EventForm categories={categories.data} submitLabel="Créer l'événement" onSubmit={handleSubmit} />}
    </div>
  )
}
