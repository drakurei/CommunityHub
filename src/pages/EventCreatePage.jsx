import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import Button from '../components/common/Button'
import Notice from '../components/common/Notice'
import PageHeader from '../components/common/PageHeader'
import PageLoader from '../components/common/PageLoader'
import PremiumRequired from '../components/common/PremiumRequired'
import EventForm from '../components/events/EventForm'
import { selectCanCreateEvents, selectIsPremium } from '../features/auth/authSlice'
import { notify } from '../features/notifications/notificationsSlice'
import useFetch from '../hooks/useFetch'
import { getCategories } from '../services/categoryService'
import { createEvent } from '../services/eventService'
import '../styles/pages/events.css'

// Réservé aux organisateurs validés et aux administrateurs (voir canCreateEvents).
export default function EventCreatePage() {
  const canCreate = useSelector(selectCanCreateEvents)
  const isPremium = useSelector(selectIsPremium)
  if (canCreate) return <EventCreateForm />

  return (
    <div className="event-form-page">
      <PageHeader eyebrow="Agenda" title="Créer un événement" />
      {isPremium ? (
        <OrganizerRequired />
      ) : (
        <PremiumRequired>
          Pour proposer un événement, passez d’abord à l’offre premium. Un administrateur valide ensuite votre statut
          d’organisateur.
        </PremiumRequired>
      )}
    </div>
  )
}

// Membre premium que l'administrateur n'a pas encore validé comme organisateur
function OrganizerRequired() {
  return (
    <div className="premium-required">
      <Lock size={20} strokeWidth={1.5} aria-hidden="true" />
      <h2 className="premium-required__title">Réservé aux organisateurs validés</h2>
      <p>
        Vous êtes déjà premium. Il reste une étape : un administrateur doit valider votre statut d’organisateur.
        Rechargez cette page une fois que c’est fait.
      </p>
      <Button to="/events" variant="secondary">
        Voir les événements
      </Button>
    </div>
  )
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
