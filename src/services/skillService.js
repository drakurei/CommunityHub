import { api } from './api'
import { toList } from '../utils/apiData'

export async function getSkills(userId) {
  const payload = await api.get('/skills/index.php', userId ? { user_id: userId } : undefined)
  return toList(payload.data, 'skills')
}

// Réservé aux membres premium : l'API refuse la création sinon.
export async function createSkill({ title, description, daily_price }) {
  const payload = await api.post('/skills/store.php', { title, description, daily_price })
  return payload
}
