import { api } from './api'
import { toList } from '../utils/apiData'

export async function getSkills(userId) {
  const payload = await api.get('/skills/index.php', userId ? { user_id: userId } : undefined)
  return toList(payload.data, 'skills')
}
