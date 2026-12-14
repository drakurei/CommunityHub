import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import CountBlock from '../components/dashboard/CountBlock'
import DashboardWelcome from '../components/dashboard/DashboardWelcome'
import EventsBlock from '../components/dashboard/EventsBlock'
import MessagesBlock from '../components/dashboard/MessagesBlock'
import {
  fetchContacts,
  fetchCreatedEvents,
  fetchUpcomingEvents,
  fetchUserSkills,
  isPendingContact,
} from '../components/dashboard/dashboardRequests'
import { selectCurrentUser } from '../features/auth/authSlice'
import { isOrganizer } from '../utils/userRoles'
import '../styles/pages/dashboard.css'

const countPending = (contacts) => contacts.filter(isPendingContact).length
const pendingLabel = (n) => (n > 1 ? 'demandes de contact en attente' : 'demande de contact en attente')
const skillsLabel = (n) => (n > 1 ? 'compétences proposées' : 'compétence proposée')

export default function DashboardPage() {
  const user = useSelector(selectCurrentUser)
  const fetchSkills = useCallback(() => fetchUserSkills(user.id), [user.id])

  return (
    <div className="dashboard">
      <DashboardWelcome user={user} />

      <EventsBlock
        title="Mes prochains événements"
        userId={user.id}
        fetchEvents={fetchUpcomingEvents}
        emptyText="Vous n’êtes inscrit à aucun événement à venir."
        link="/events"
        linkLabel="Voir les événements"
      />

      {isOrganizer(user) && (
        <EventsBlock
          title="Mes événements créés"
          userId={user.id}
          fetchEvents={fetchCreatedEvents}
          emptyText="Vous n’avez pas encore créé d’événement."
          link="/events/create"
          linkLabel="Créer un événement"
        />
      )}

      <MessagesBlock userId={user.id} />

      <CountBlock
        title="Demandes de contact"
        fetchList={fetchContacts}
        count={countPending}
        label={pendingLabel}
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
