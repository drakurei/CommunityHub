// Transforme une erreur levée par services/api.js en valeur sérialisable
// pour Redux (rejectWithValue n'accepte que des objets simples).
export function toSerializableError(error) {
  return {
    message: error?.message || 'Une erreur est survenue.',
    status: error?.status ?? 0,
    errors: error?.errors ?? null,
  }
}

const FIELD_LABELS = {
  login: 'Pseudo ou adresse e-mail',
  pseudo: 'Pseudo',
  email: 'Adresse e-mail',
  password: 'Mot de passe',
  avatar: 'Avatar',
  firstname: 'Prénom',
  lastname: 'Nom',
  birthdate: 'Date de naissance',
  address: 'Adresse',
  postal_code: 'Code postal',
  city: 'Ville',
  phone: 'Téléphone',
  user_status_id: 'Statut',
  name: 'Nom',
  event_category_id: 'Catégorie',
  max_participants: 'Nombre de places',
  price: 'Prix',
  start_date: 'Début',
  end_date: 'Fin',
  image: 'Photo',
  introduction: 'Présentation',
  title: 'Titre',
  description: 'Description',
  daily_price: 'Tarif journalier',
  receiver_id: 'Destinataire',
  message: 'Message',
}

// L'API renvoie les erreurs de validation dans un objet { champ: message }, avec
// souvent le même message (« Ce champ est obligatoire ») : on précise donc le champ.
// Un champ inconnu garde son nom technique.
export function listErrorDetails(errors) {
  if (!errors) return []
  if (Array.isArray(errors)) return errors.map(String)
  if (typeof errors === 'object') {
    return Object.entries(errors).map(([field, message]) => `${FIELD_LABELS[field] ?? field} : ${[message].flat().join(' ')}`)
  }
  return [String(errors)]
}
