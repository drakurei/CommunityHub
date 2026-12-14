import { api } from './api'
import { toList } from '../utils/apiData'

export async function getCategories() {
  const payload = await api.get('/categories/index.php')
  return toList(payload.data, 'categories')
}

// Réservé à l'administrateur
export async function createCategory(name) {
  const payload = await api.post('/categories/store.php', { name })
  return { category: payload.data?.category ?? payload.data ?? null, message: payload.message }
}
