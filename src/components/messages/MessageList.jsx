import { Mail } from 'lucide-react'
import EmptyState from '../common/EmptyState'
import { formatDateTime } from '../../utils/formatters'

// Liste de messages ; `box` vaut 'received' ou 'sent' pour savoir qui afficher.
export default function MessageList({ messages, box, selectedId, onSelect }) {
  if (messages.length === 0) {
    return (
      <EmptyState icon={Mail} title={box === 'sent' ? 'Aucun message envoyé' : 'Aucun message reçu'}>
        {box === 'sent' ? 'Vos messages envoyés apparaîtront ici.' : 'Les messages de vos contacts apparaîtront ici.'}
      </EmptyState>
    )
  }

  return (
    <ul className="message-list">
      {messages.map((message) => {
        const who = box === 'sent' ? message.receiverPseudo : message.senderPseudo
        return (
          <li key={message.id}>
            <button
              type="button"
              className="message-list__item"
              aria-current={selectedId === message.id ? 'true' : undefined}
              onClick={() => onSelect(message)}
            >
              <span className="message-list__meta">
                {box === 'sent' ? 'À ' : 'De '}
                {who ?? 'un membre'}
                {message.date && ` · ${formatDateTime(message.date)}`}
              </span>
              <span className="message-list__preview">{message.text}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
