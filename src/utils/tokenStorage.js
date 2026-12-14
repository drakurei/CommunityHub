// Le token d'authentification est conservé dans le localStorage pour
// survivre à un rechargement de page. Il n'est jamais affiché à l'écran.
const TOKEN_KEY = 'communityhub_token'

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function storeToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearStoredToken() {
  localStorage.removeItem(TOKEN_KEY)
}
