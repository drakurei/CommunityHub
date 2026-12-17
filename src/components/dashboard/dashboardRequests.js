import { api } from '../../services/api'
import { getEvents } from '../../services/eventService'
import { getSkills } from '../../services/skillService'
import { toList } from '../../utils/apiData'

// Requêtes utilisées par les blocs du tableau de bord.
export async function fetchMessages() {
  const payload = await api.get('/messages/index.php')
  return toList(payload.data, 'messages')
}

export const fetchRegisteredEvents = (userId) => getEvents({ registered_user_id: userId })
export const fetchCreatedEvents = (userId) => getEvents({ creator_id: userId })
export const fetchUserSkills = (userId) => getSkills(userId)

// Noms de champs à vérifier quand l'API répondra.
export function getMessageDate(message) {
  return message.created_at ?? message.sent_at ?? message.date
}

export function getMessageSender(message) {
  return message.sender_pseudo ?? message.sender?.pseudo ?? message.pseudo ?? 'Un membre'
}

export function getMessageText(message) {
  return message.content ?? message.message ?? message.body ?? ''
}

// Les trois derniers messages reçus (on écarte ceux que l'utilisateur a envoyés).
export function lastReceivedMessages(messages, userId, count = 3) {
  return messages
    .filter((message) => !message.sender_id || Number(message.sender_id) !== Number(userId))
    .sort((a, b) => String(getMessageDate(b) ?? '').localeCompare(String(getMessageDate(a) ?? '')))
    .slice(0, count)
}
