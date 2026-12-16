import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Avatar from '../components/common/Avatar'
import EmptyState from '../components/common/EmptyState'
import Notice from '../components/common/Notice'
import PageLoader from '../components/common/PageLoader'
import LoginInvitation from '../components/contacts/LoginInvitation'
import MemberActions from '../components/contacts/MemberActions'
import useContactsData from '../components/contacts/useContactsData'
import EventCard from '../components/events/EventCard'
import SkillListItem from '../components/skills/SkillListItem'
import { selectCurrentUser, selectIsAuthenticated } from '../features/auth/authSlice'
import useFetch from '../hooks/useFetch'
import { findRelation } from '../services/contactService'
import { getEvents, splitByDate } from '../services/eventService'
import { getSkills } from '../services/skillService'
import { getDisplayName, getStatusLabel } from '../utils/userRoles'
import '../styles/pages/contacts.css'

function MemberSkills({ memberId }) {
  const request = useCallback(() => getSkills(memberId), [memberId])
  const { data, error, loading } = useFetch(request)

  if (loading) return <PageLoader label="Chargement des compétences" />
  if (error) return <Notice type="error" error={error} />
  if (data.length === 0) return <p className="member-profile__empty">Ce membre n'a pas encore publié de compétence.</p>

  return (
    <ul className="member-skills">
      {data.map((skill) => (
        <SkillListItem key={skill.id} skill={skill} showOwner={false} />
      ))}
    </ul>
  )
}

// Événements à venir d'abord, puis ceux qui sont terminés.
function MemberEvents({ memberId }) {
  const request = useCallback(() => getEvents({ creator_id: memberId }), [memberId])
  const { data, error, loading } = useFetch(request)

  if (loading) return <PageLoader label="Chargement des événements" />
  if (error) return <Notice type="error" error={error} />
  if (data.length === 0) return <p className="member-profile__empty">Ce membre n'a pas encore organisé d'événement.</p>

  const { current, past } = splitByDate(data)
  return (
    <div className="event-grid">
      {[...current, ...past].map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}

export default function MemberPage() {
  const { id } = useParams()
  const currentUser = useSelector(selectCurrentUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const { members, contacts, loading, usersError, contactsError, reloadContacts } = useContactsData()

  // L'API n'a pas de route « un membre » : on le cherche dans la liste.
  const member = members.find((item) => String(item.id) === id)
  const isSelf = Number(currentUser?.id) === Number(id)

  let content
  if (!isAuthenticated && usersError?.status === 401) {
    content = <LoginInvitation text="Les profils des membres sont réservés aux personnes connectées." />
  } else if (usersError) {
    content = <Notice type="error" error={usersError} />
  } else if (loading) {
    content = <PageLoader />
  } else if (!member) {
    content = (
      <EmptyState title="Membre introuvable">
        Ce membre n'existe pas ou n'apparaît pas dans l'annuaire.
      </EmptyState>
    )
  } else {
    content = (
      <>
        <header className="member-profile__head">
          <Avatar user={member} size={72} />
          <div>
            <h1>{getDisplayName(member)}</h1>
            <p className="member-row__meta">
              {member.pseudo && <span>@{member.pseudo}</span>}
              <span>{getStatusLabel(member.user_status_id)}</span>
              {member.city && <span>{member.city}</span>}
            </p>
          </div>
        </header>
        {isAuthenticated && !isSelf && (
          <>
            {contactsError && <Notice type="error" error={contactsError} />}
            <MemberActions
              member={member}
              relation={findRelation(contacts, member.id)}
              onContactRequested={reloadContacts}
            />
          </>
        )}
        {!isAuthenticated && (
          <p className="member-profile__empty">
            <Link to="/login">Connectez-vous</Link> pour ajouter ce membre en contact.
          </p>
        )}
        <section>
          <h2 className="member-profile__title">Compétences</h2>
          <MemberSkills memberId={member.id} />
        </section>
        <section>
          <h2 className="member-profile__title">Événements organisés</h2>
          <MemberEvents memberId={member.id} />
        </section>
      </>
    )
  }

  return (
    <div className="page">
      <div className="page-container member-profile">
        <Link to="/contacts" className="back-link">
          <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
          Tous les membres
        </Link>
        {content}
      </div>
    </div>
  )
}
