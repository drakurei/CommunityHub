import { api } from './api'
import { toList } from '../utils/apiData'

// Champs supposés, à vérifier quand l'API répondra.
export function normalizeMessage(raw) {
  return {
    id: raw.id,
    senderId: raw.sender_id === undefined ? null : Number(raw.sender_id),
    receiverId: raw.receiver_id === undefined ? null : Number(raw.receiver_id),
    senderPseudo: raw.sender_pseudo ?? raw.sender?.pseudo ?? null,
    receiverPseudo: raw.receiver_pseudo ?? raw.receiver?.pseudo ?? null,
    text: raw.message ?? raw.content ?? '',
    date: raw.created_at ?? raw.sent_at ?? raw.date ?? null,
  }
}

export async function getMessages(type = 'received') {
  const params = type === 'sent' ? { type: 'sent' } : undefined
  const payload = await api.get('/messages/index.php', params)
  return toList(payload.data, 'messages').map(normalizeMessage)
}

export const getReceivedMessages = () => getMessages('received')
export const getSentMessages = () => getMessages('sent')

export async function sendMessage(receiverId, message) {
  const payload = await api.post('/messages/send.php', { receiver_id: receiverId, message })
  return payload.message
}
