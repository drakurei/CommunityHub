import { getStoredToken } from '../utils/tokenStorage'

const API_URL = import.meta.env.VITE_API_URL
const PROJECT_KEY = import.meta.env.VITE_PROJECT_KEY

const DEFAULT_MESSAGES = {
  400: 'La demande est incomplète ou invalide.',
  401: 'Vous devez être connecté pour effectuer cette action.',
  403: "Vous n'avez pas les droits nécessaires pour cette action.",
  404: 'La ressource demandée est introuvable.',
  409: 'Cette action a déjà été effectuée.',
  422: 'Certaines informations sont invalides.',
  500: 'Le serveur a rencontré une erreur. Réessayez dans un instant.',
}

export class ApiError extends Error {
  constructor(message, { status = 0, errors = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

// Appelé quand l'API refuse un token qu'on lui a envoyé (session expirée).
// Le store branche ici la déconnexion locale, ce qui évite un import circulaire.
let unauthorizedHandler = null

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler
}

function buildUrl(path, params) {
  const url = new URL(`${API_URL}${path}`)

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value)
    }
  })

  return url.toString()
}

// Certains messages de l'API arrivent encodés deux fois en UTF-8
// (« ClÃ© » au lieu de « Clé »). On les répare avant de les afficher.
export function repairEncoding(text) {
  if (typeof text !== 'string' || !/[ÃÂ]/.test(text)) return text
  try {
    const bytes = Uint8Array.from(text, (char) => char.charCodeAt(0))
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    return text
  }
}

async function readJson(response, sentToken) {
  try {
    return await response.json()
  } catch {
    // Sans token, l'API plante sur les routes protégées et renvoie une page
    // d'erreur PHP au lieu d'un JSON 401 : on la traite comme une connexion requise.
    if (!sentToken) {
      throw new ApiError(DEFAULT_MESSAGES[401], { status: 401 })
    }
    throw new ApiError('Le serveur a renvoyé une réponse illisible.', {
      status: response.status,
    })
  }
}

export async function apiRequest(path, { method = 'GET', body, params } = {}) {
  if (!API_URL || !PROJECT_KEY) {
    throw new ApiError(
      "L'application n'est pas configurée : VITE_API_URL ou VITE_PROJECT_KEY manque dans le fichier .env.",
    )
  }

  const headers = {
    'Content-Type': 'application/json',
    'X-Project-Key': PROJECT_KEY,
  }

  const token = getStoredToken()
  if (token) {
    headers['X-Auth-Token'] = token
  }

  let response
  try {
    response = await fetch(buildUrl(path, params), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Impossible de joindre le serveur. Vérifiez votre connexion internet.')
  }

  const payload = await readJson(response, Boolean(token))

  if (!response.ok || payload?.success === false) {
    if (response.status === 401 && token && unauthorizedHandler) {
      unauthorizedHandler()
    }

    const message = repairEncoding(payload?.message) || DEFAULT_MESSAGES[response.status] || 'Une erreur est survenue.'
    throw new ApiError(message, {
      status: response.status,
      errors: payload?.errors ?? null,
    })
  }

  return { ...payload, data: extractData(payload), message: repairEncoding(payload?.message) }
}

// L'API renvoie ses données à la racine de la réponse
// (par exemple { success, categories: [...] }) et non dans un champ `data`.
// On les regroupe dans `data` pour que tous les services les lisent au même endroit.
export function extractData(payload) {
  if (payload?.data !== undefined) return payload.data
  const { success: _success, message: _message, errors: _errors, ...data } = payload ?? {}
  return data
}

export const api = {
  get: (path, params) => apiRequest(path, { params }),
  post: (path, body) => apiRequest(path, { method: 'POST', body }),
}
