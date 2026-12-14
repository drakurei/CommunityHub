import { api } from './api'

// Le token peut être renvoyé à la racine de la réponse ou dans `data`.
function extractToken(payload) {
  return payload?.data?.token ?? payload?.token ?? null
}

export async function login(credentials) {
  const payload = await api.post('/auth/login.php', credentials)
  const token = extractToken(payload)

  if (!token) {
    throw new Error("La connexion a répondu sans jeton d'authentification.")
  }

  return { token, user: payload.data?.user ?? null, message: payload.message }
}

export async function register(userData) {
  const payload = await api.post('/auth/register.php', userData)
  return { message: payload.message, data: payload.data ?? null }
}

export async function logout() {
  await api.post('/auth/logout.php')
}

export async function getCurrentUser() {
  const payload = await api.get('/users/me.php')
  return payload.data?.user ?? payload.data
}
