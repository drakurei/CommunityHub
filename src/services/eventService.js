import { api } from './api'
import { toList } from '../utils/apiData'

// Filtres acceptés par l'API : category_id, q, type, price_type,
// date_filter, creator_id, registered_user_id. Ils se combinent.
export async function getEvents(filters = {}) {
  const payload = await api.get('/events/index.php', filters)
  return toList(payload.data, 'events')
}
