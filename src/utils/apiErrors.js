// Transforme une erreur levée par services/api.js en valeur sérialisable
// pour Redux (rejectWithValue n'accepte que des objets simples).
export function toSerializableError(error) {
  return {
    message: error?.message || 'Une erreur est survenue.',
    status: error?.status ?? 0,
    errors: error?.errors ?? null,
  }
}

// L'API peut renvoyer les erreurs de validation sous forme de tableau
// de messages ou d'objet { champ: message }. On en fait une liste lisible.
export function listErrorDetails(errors) {
  if (!errors) return []
  if (Array.isArray(errors)) return errors.map(String)
  if (typeof errors === 'object') {
    return Object.values(errors).flat().map(String)
  }
  return [String(errors)]
}
