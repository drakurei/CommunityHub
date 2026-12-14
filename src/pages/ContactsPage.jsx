import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Button from '../components/common/Button'
import Notice from '../components/common/Notice'
import PageHeader from '../components/common/PageHeader'
import PageLoader from '../components/common/PageLoader'
import ContactList from '../components/contacts/ContactList'
import LoginInvitation from '../components/contacts/LoginInvitation'
import MemberDirectory from '../components/contacts/MemberDirectory'
import TabBar from '../components/contacts/TabBar'
import useContactsData from '../components/contacts/useContactsData'
import { selectCurrentUser, selectIsAuthenticated } from '../features/auth/authSlice'
import { notify } from '../features/notifications/notificationsSlice'
import { acceptContact } from '../services/contactService'
import { toSerializableError } from '../utils/apiErrors'
import '../styles/pages/contacts.css'

const UNKNOWN_DIRECTION_TEXT =
  "L'API ne précise pas qui a envoyé certaines demandes en attente : elles ne peuvent pas être classées entre reçues et envoyées."

export default function ContactsPage() {
  const dispatch = useDispatch()
  const user = useSelector(selectCurrentUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const { members, contacts, loading, usersError, contactsError, reload, reloadContacts } = useContactsData()
  const [tab, setTab] = useState('directory')
  const [acceptingId, setAcceptingId] = useState(null)
  const [acceptError, setAcceptError] = useState(null)

  const received = contacts.filter((c) => !c.accepted && c.direction === 'received')
  const sent = contacts.filter((c) => !c.accepted && c.direction === 'sent')
  const unknown = contacts.filter((c) => !c.accepted && c.direction === 'unknown')
  const accepted = contacts.filter((c) => c.accepted)

  // Le succès n'est annoncé qu'après la réponse de l'API.
  const handleAccept = async (contact) => {
    setAcceptingId(contact.id)
    setAcceptError(null)
    try {
      const message = await acceptContact(contact.id)
      dispatch(notify({ type: 'success', message: message || 'Demande acceptée.' }))
      reloadContacts()
    } catch (error) {
      setAcceptError(toSerializableError(error))
    } finally {
      setAcceptingId(null)
    }
  }

  const tabs = [{ id: 'directory', label: 'Annuaire' }]
  if (isAuthenticated) {
    tabs.push(
      { id: 'received', label: 'Demandes reçues', count: received.length },
      { id: 'sent', label: 'Demandes envoyées', count: sent.length },
      { id: 'accepted', label: 'Mes contacts', count: accepted.length },
    )
  }

  const needsLogin = !isAuthenticated && usersError?.status === 401

  const renderContent = () => {
    if (needsLogin) {
      return <LoginInvitation text="L'annuaire des membres est réservé aux personnes connectées." />
    }
    if (usersError) {
      return (
        <div className="contacts-stack">
          <Notice type="error" error={usersError} />
          <Button variant="secondary" size="sm" onClick={reload}>
            Réessayer
          </Button>
        </div>
      )
    }
    if (loading) return <PageLoader />
    if (tab === 'directory') return <MemberDirectory members={members} currentUserId={user?.id} />
    if (contactsError) return <Notice type="error" error={contactsError} />

    return (
      <div className="contacts-stack">
        {acceptError && <Notice type="error" error={acceptError} />}
        {tab === 'received' && (
          <ContactList
            contacts={received}
            mode="received"
            acceptingId={acceptingId}
            onAccept={handleAccept}
            emptyTitle="Aucune demande reçue"
            emptyText="Les demandes de contact des autres membres apparaîtront ici."
          />
        )}
        {tab === 'sent' && (
          <>
            {unknown.length > 0 && <Notice type="info">{UNKNOWN_DIRECTION_TEXT}</Notice>}
            <ContactList
              contacts={sent}
              mode="sent"
              emptyTitle="Aucune demande envoyée"
              emptyText="Ouvrez le profil d'un membre pour lui proposer d'être en contact."
            />
          </>
        )}
        {tab === 'accepted' && (
          <ContactList
            contacts={accepted}
            mode="accepted"
            emptyTitle="Aucun contact pour le moment"
            emptyText="Un contact apparaît ici une fois sa demande acceptée."
          />
        )}
      </div>
    )
  }

  return (
    <div className="page">
      <div className="page-container contacts-page">
        <PageHeader
          eyebrow="Communauté"
          title="Membres"
          lead="Trouvez des membres, proposez-leur d'être en contact, puis écrivez-leur."
        />
        {!needsLogin && <TabBar tabs={tabs} active={tab} onChange={setTab} label="Sections des membres" />}
        {renderContent()}
      </div>
    </div>
  )
}
