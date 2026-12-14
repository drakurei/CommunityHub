import { api } from './api'
import { toList } from '../utils/apiData'

// Profil de l'utilisateur connecté
export async function getMe() {
  const payload = await api.get('/users/me.php')
  return payload.data?.user ?? payload.data
}

// Liste des membres
export async function getUsers() {
  const payload = await api.get('/users/index.php')
  return toList(payload.data, 'users')
}

// Mise à jour du profil : le statut n'est jamais envoyé depuis ce formulaire
export async function updateProfile(values) {
  const { user_status_id: _ignored, ...profile } = values
  const payload = await api.post('/users/update.php', profile)
  return { user: payload.data?.user ?? payload.data ?? null, message: payload.message }
}

// Réservé à l'administrateur, qui ne peut pas modifier son propre statut
export async function updateUserStatus(userId, statusId) {
  const payload = await api.post('/users/update-status.php', { user_id: userId, user_status_id: statusId })
  return payload.message
}

// Un membre ne peut liker un organisateur qu'une seule fois
export async function likeOrganizer(userId) {
  const payload = await api.post('/users/like.php', { liked_user_id: userId })
  return payload.message
}
