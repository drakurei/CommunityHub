import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { RefreshCw } from 'lucide-react'
import Button from '../components/common/Button'
import Notice from '../components/common/Notice'
import PageHeader from '../components/common/PageHeader'
import PageLoader from '../components/common/PageLoader'
import TabBar from '../components/contacts/TabBar'
import useContactsData from '../components/contacts/useContactsData'
import MessageForm from '../components/messages/MessageForm'
import MessageList from '../components/messages/MessageList'
import MessageReader from '../components/messages/MessageReader'
import { notify } from '../features/notifications/notificationsSlice'
import useFetch from '../hooks/useFetch'
import { getReceivedMessages, getSentMessages, sendMessage } from '../services/messageService'
import { getDisplayName } from '../utils/userRoles'
import '../styles/pages/messages.css'

const TABS = [
  { id: 'received', label: 'Reçus' },
  { id: 'sent', label: 'Envoyés' },
]

export default function MessagesPage() {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const [box, setBox] = useState('received')
  const [selected, setSelected] = useState(null)

  const { members, contacts, loading: contactsLoading, contactsError, usersError, reload: reloadContacts } = useContactsData()
  const messages = useFetch(box === 'sent' ? getSentMessages : getReceivedMessages)

  const recipients = contacts.filter((contact) => contact.accepted && contact.otherId !== null)
  const toParam = Number(searchParams.get('to'))
  const defaultReceiverId = recipients.some((contact) => contact.otherId === toParam) ? toParam : undefined

  // Complète les pseudos absents de la réponse de l'API avec la liste des membres.
  const nameOf = (id, pseudo) => pseudo ?? getDisplayName(members.find((member) => Number(member.id) === id))
  const list = (messages.data ?? []).map((message) => ({
    ...message,
    senderPseudo: nameOf(message.senderId, message.senderPseudo) || null,
    receiverPseudo: nameOf(message.receiverId, message.receiverPseudo) || null,
  }))

  const changeBox = (nextBox) => {
    setBox(nextBox)
    setSelected(null)
  }

  // Le succès n'est annoncé que si l'API a répondu sans erreur ; sinon l'erreur remonte au formulaire.
  const handleSend = async (receiverId, text) => {
    const message = await sendMessage(receiverId, text)
    dispatch(notify({ type: 'success', message: message || 'Message envoyé.' }))
    messages.reload()
  }

  const refresh = () => {
    messages.reload()
    reloadContacts()
  }

  return (
    <div className="messages-page">
      <PageHeader
        eyebrow="Messagerie"
        title="Messages"
        lead="Les messages ne se mettent pas à jour tout seuls : utilisez Actualiser pour voir les nouveaux."
        actions={
          <Button variant="secondary" size="sm" onClick={refresh}>
            <RefreshCw size={16} strokeWidth={1.75} aria-hidden="true" />
            Actualiser
          </Button>
        }
      />

      <div className="messages-layout">
        <section className="messages-box" aria-label="Boîte de messages">
          <TabBar tabs={TABS} active={box} onChange={changeBox} label="Boîte de messages" />
          {messages.error && <Notice type="error" error={messages.error} />}
          {messages.loading ? (
            <PageLoader />
          ) : (
            !messages.error && (
              <MessageList messages={list} box={box} selectedId={selected?.id} onSelect={setSelected} />
            )
          )}
          {!messages.loading && list.length > 0 && (
            <MessageReader message={list.find((item) => item.id === selected?.id)} box={box} />
          )}
        </section>

        <section className="messages-compose" aria-label="Écrire un message">
          <h2>Écrire un message</h2>
          {(contactsError || usersError) && <Notice type="error" error={contactsError ?? usersError} />}
          {/* Pendant une actualisation, le formulaire reste affiché pour garder le message en cours */}
          {contactsLoading && recipients.length === 0 ? (
            <PageLoader label="Chargement des contacts" />
          ) : (
            <MessageForm recipients={recipients} defaultReceiverId={defaultReceiverId} onSend={handleSend} />
          )}
        </section>
      </div>
    </div>
  )
}
