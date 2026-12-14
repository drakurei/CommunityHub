import { formatDateTime } from '../../utils/formatters'

export default function MessageReader({ message, box }) {
  if (!message) {
    return <p className="message-reader__empty">Choisissez un message dans la liste pour le lire.</p>
  }
  const who = box === 'sent' ? message.receiverPseudo : message.senderPseudo

  return (
    <article className="message-reader">
      <p className="message-reader__meta">
        {box === 'sent' ? 'À ' : 'De '}
        {who ?? 'un membre'}
        {message.date && ` · ${formatDateTime(message.date)}`}
      </p>
      <p className="message-reader__text">{message.text}</p>
    </article>
  )
}
