import { api } from './api'
import { toList } from '../utils/apiData'
import { toSearchText } from '../utils/text'
import { isAdmin } from '../utils/userRoles'

// Les noms de champs de l'API ne sont pas encore confirmés : toutes les
// suppositions sont regroupées dans les petites fonctions ci-dessous.
// À vérifier quand l'API répondra.

export function getCategoryName(event) {
  return event.category_name ?? event.category?.name
}

export function getCreatorId(event) {
  return event.creator_id ?? event.user_id ?? event.creator?.id
}

export function getCreatorName(event) {
  return event.creator_pseudo ?? event.organizer_pseudo ?? event.pseudo ?? event.creator?.pseudo
}

export function getRegisteredCount(event) {
  const count = event.participants_count ?? event.registered_count ?? event.participants?.length
  return count === undefined || count === null ? null : Number(count)
}

export function getMessageAuthor(message) {
  return message.pseudo ?? message.user_pseudo ?? message.user?.pseudo
}

export function getMessageText(message) {
  return message.message ?? message.content
}

// Seul le créateur ou un administrateur peut modifier un événement.
export function canEditEvent(event, user) {
  if (!event || !user) return false
  if (isAdmin(user)) return true
  const creatorId = getCreatorId(event)
  return creatorId !== undefined && creatorId !== null && String(creatorId) === String(user.id)
}

export function isEventPast(event, now = new Date()) {
  const end = new Date(String(event.end_date ?? event.start_date).replace(' ', 'T'))
  return !Number.isNaN(end.getTime()) && end < now
}

// Retire les filtres vides pour ne pas polluer l'URL de la requête.
function cleanFilters(filters) {
  return Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== '' && value != null))
}

function matchesSearch(event, query) {
  const text = [event.name, event.introduction, getCategoryName(event), getCreatorName(event)].join(' ')
  return toSearchText(text).includes(query)
}

// Filtres envoyés à l'API : category_id, type, price_type, date_filter,
// creator_id, registered_user_id. Ils se combinent.
// Le mot-clé `q` est cherché ici : avec ce paramètre, l'API renvoie
// une réponse qui n'est pas du JSON.
export async function getEvents({ q, ...filters } = {}) {
  const payload = await api.get('/events/index.php', cleanFilters(filters))
  const events = toList(payload.data, 'events')
  const query = toSearchText(q)
  return query ? events.filter((event) => matchesSearch(event, query)) : events
}

// La fiche d'un événement n'indique pas si l'utilisateur y est inscrit :
// on le retrouve dans la liste de ses inscriptions.
export async function isRegisteredToEvent(eventId, userId) {
  const events = await getEvents({ registered_user_id: userId })
  return events.some((event) => String(event.id) === String(eventId))
}

// Renvoie l'événement et ses messages (s'ils sont dans la réponse).
export async function getEvent(id) {
  const payload = await api.get('/events/show.php', { id })
  const event = payload.data?.event ?? payload.data
  const messages = toList(payload.data?.messages ?? event?.messages)
  return { event, messages }
}

function getSavedEventId(payload) {
  return payload.data?.event?.id ?? payload.data?.id ?? payload.data?.event_id
}

export async function createEvent(values) {
  const payload = await api.post('/events/store.php', values)
  return { id: getSavedEventId(payload), message: payload.message }
}

export async function updateEvent(id, values) {
  const payload = await api.post('/events/update.php', { ...values, event_id: Number(id) })
  return { id: getSavedEventId(payload) ?? id, message: payload.message }
}

// paymentMethod : 'stripe' (paiement simulé) ou 'cheque'.
export async function registerToEvent(eventId, paymentMethod) {
  const payload = await api.post('/events/register.php', { event_id: eventId, payment_method: paymentMethod })
  return { message: payload.message }
}

export async function sendEventMessage(eventId, message) {
  const payload = await api.post('/events/message.php', { event_id: eventId, message })
  return { message: payload.message }
}

// Le site reverse le prix des inscriptions à l'organisateur,
// après une commission de 10 % (règle du TP).
export const PLATFORM_FEE_RATE = 0.1

export function isPaidEvent(event) {
  return event?.price_type === 'payant' && Number(event.price) > 0
}

// Sépare les événements en cours ou à venir de ceux qui sont terminés.
export function splitByDate(events, now = new Date()) {
  return {
    current: events.filter((event) => !isEventPast(event, now)),
    past: events.filter((event) => isEventPast(event, now)),
  }
}

// Argent généré par un événement payant pour son organisateur.
export function getEventRevenue(event) {
  const participants = getRegisteredCount(event) ?? 0
  const gross = isPaidEvent(event) ? participants * Number(event.price) : 0
  const fee = Math.round(gross * PLATFORM_FEE_RATE * 100) / 100
  return { participants, gross, fee, net: Math.round((gross - fee) * 100) / 100 }
}
