import { Inbox } from 'lucide-react'
import Button from '../common/Button'
import EmptyState from '../common/EmptyState'
import MemberRow from './MemberRow'

// Un contact dont le membre n'est pas dans la liste garde au moins un nom lisible.
function toMember(contact) {
  return contact.member ?? { id: contact.otherId, pseudo: contact.otherPseudo ?? `Membre ${contact.otherId ?? ''}` }
}

// Liste de contacts ou de demandes. `mode` : 'received' (bouton Accepter),
// 'sent' (en attente de réponse) ou 'accepted' (lien pour écrire).
export default function ContactList({ contacts, mode, emptyTitle, emptyText, acceptingId, onAccept }) {
  if (contacts.length === 0) {
    return (
      <EmptyState icon={Inbox} title={emptyTitle}>
        {emptyText}
      </EmptyState>
    )
  }

  return (
    <ul className="member-list">
      {contacts.map((contact) => (
        <MemberRow key={contact.id} member={toMember(contact)}>
          {mode === 'received' && (
            <Button size="sm" loading={acceptingId === contact.id} onClick={() => onAccept(contact)}>
              Accepter
            </Button>
          )}
          {mode === 'sent' && <span className="member-row__status">En attente de réponse</span>}
          {mode === 'accepted' && (
            <Button size="sm" variant="secondary" to={`/messages?to=${contact.otherId}`}>
              Écrire
            </Button>
          )}
        </MemberRow>
      ))}
    </ul>
  )
}
