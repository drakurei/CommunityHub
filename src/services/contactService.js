import { api } from './api'
import { toList } from '../utils/apiData'

// Les champs d'un contact ne sont pas encore connus : toutes les suppositions
// sont regroupées ici. À vérifier quand l'API répondra.
function isAccepted(raw) {
  if (typeof raw.status === 'string') return ['accepted', 'accepte', 'accepté'].includes(raw.status.toLowerCase())
  return Boolean(Number(raw.is_accepted ?? raw.accepted ?? 0))
}

function toId(value) {
  return value === undefined || value === null ? null : Number(value)
}

// Transforme un contact de l'API en objet simple, vu depuis l'utilisateur connecté.
// `direction` vaut 'received', 'sent' ou 'unknown' (si l'API ne dit pas qui a écrit).
export function normalizeContact(raw, currentUserId) {
  const senderId = toId(raw.sender_id ?? raw.user_id ?? raw.requester_id)
  const receiverId = toId(raw.receiver_id ?? raw.contact_id ?? raw.target_id)
  const me = Number(currentUserId)

  let direction = 'unknown'
  if (receiverId === me) direction = 'received'
  else if (senderId === me) direction = 'sent'

  const otherId = direction === 'received' ? senderId : direction === 'sent' ? receiverId : null

  return {
    id: toId(raw.id),
    accepted: isAccepted(raw),
    direction,
    otherId,
    // Nom éventuellement fourni par l'API, sinon la page le retrouve dans la liste des membres
    otherPseudo: raw.pseudo ?? raw.sender_pseudo ?? raw.receiver_pseudo ?? null,
  }
}

export async function getContacts(currentUserId) {
  const payload = await api.get('/contacts/index.php')
  return toList(payload.data, 'contacts').map((raw) => normalizeContact(raw, currentUserId))
}

export async function requestContact(receiverId) {
  const payload = await api.post('/contacts/store.php', { receiver_id: receiverId })
  return payload.message
}

export async function acceptContact(contactId) {
  const payload = await api.post('/contacts/accept.php', { contact_id: contactId })
  return payload.message
}

// Lien entre l'utilisateur connecté et un membre : 'accepted', 'sent', 'received', 'pending' ou null
export function findRelation(contacts, memberId) {
  const contact = contacts.find((item) => item.otherId === Number(memberId))
  if (!contact) return null
  return contact.accepted ? 'accepted' : contact.direction === 'unknown' ? 'pending' : contact.direction
}
