import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import CountBlock from '../components/dashboard/CountBlock'
import DashboardWelcome from '../components/dashboard/DashboardWelcome'
import MessagesBlock from '../components/dashboard/MessagesBlock'
import SplitEventsBlock from '../components/dashboard/SplitEventsBlock'
import PremiumRequired from '../components/common/PremiumRequired'
import LikeOrganizerButton from '../components/events/LikeOrganizerButton'
import {
  fetchCreatedEvents,
  fetchRegisteredEvents,
  fetchUserSkills,
} from '../components/dashboard/dashboardRequests'
import { selectCanCreateEvents, selectCurrentUser, selectIsPremium } from '../features/auth/authSlice'
import { getContacts } from '../services/contactService'
import { getCreatorId } from '../services/eventService'
import '../styles/pages/dashboard.css'

// Même règle que l'onglet « Demandes reçues » de la page Membres.
const countReceived = (contacts) => contacts.filter((contact) => !contact.accepted && contact.direction === 'received').length
const receivedLabel = (n) => (n > 1 ? 'demandes de contact reçues' : 'demande de contact reçue')
const skillsLabel = (n) => (n > 1 ? 'compétences proposées' : 'compétence proposée')

const REGISTRATION_LABELS = {
  current: 'En cours et à venir',
  currentEmpty: 'Aucune inscription en cours.',
  past: 'Passées',
  pastEmpty: 'Aucune inscription passée.',
}

const CREATED_LABELS = {
  current: 'En cours et à venir',
  currentEmpty: 'Aucun événement en cours.',
  past: 'Passés',
  pastEmpty: 'Aucun événement passé.',
}

// Après un événement, le participant peut voter pour son organisateur
// (sauf s'il l'a organisé lui-même).
function renderLike(userId) {
  return function LikeAction(event) {
    const organizerId = getCreatorId(event)
    if (!organizerId || String(organizerId) === String(userId)) return null
    return <LikeOrganizerButton organizerId={organizerId} />
  }
}

export default function DashboardPage() {
  const user = useSelector(selectCurrentUser)
  const isPremium = useSelector(selectIsPremium)
  const canCreateEvents = useSelector(selectCanCreateEvents)
  const fetchSkills = useCallback(() => fetchUserSkills(user.id), [user.id])
  const fetchContacts = useCallback(() => getContacts(user.id), [user.id])
  const fetchRegistrations = useCallback(() => fetchRegisteredEvents(user.id), [user.id])
  const fetchCreations = useCallback(() => fetchCreatedEvents(user.id), [user.id])

  return (
    <div className="dashboard">
      <DashboardWelcome user={user} />

      {isPremium ? (
        <>
          <SplitEventsBlock
            title="Mes inscriptions"
            fetchEvents={fetchRegistrations}
            labels={REGISTRATION_LABELS}
            link="/events"
            linkLabel="Voir les événements"
            renderPastAction={renderLike(user.id)}
          />
          <SplitEventsBlock
            title="Mes événements"
            fetchEvents={fetchCreations}
            labels={CREATED_LABELS}
            link={canCreateEvents ? '/events/create' : undefined}
            linkLabel="Proposer un événement"
          />
        </>
      ) : (
        <section className="dash-block" aria-label="Événements">
          <PremiumRequired>
            Avec l’offre premium, inscrivez-vous aux événements et suivez ici vos inscriptions. Vous pourrez aussi
            proposer vos événements, une fois validé comme organisateur par un administrateur.
          </PremiumRequired>
        </section>
      )}

      <MessagesBlock userId={user.id} />

      <CountBlock
        title="Demandes de contact"
        fetchList={fetchContacts}
        count={countReceived}
        label={receivedLabel}
        link="/contacts"
        linkLabel="Voir les contacts"
      />

      <CountBlock
        title="Mes compétences"
        fetchList={fetchSkills}
        label={skillsLabel}
        link="/my-skills"
        linkLabel="Gérer mes compétences"
      />
    </div>
  )
}
