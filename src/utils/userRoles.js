// Statuts utilisateurs documentés par l'API.
// L'identifiant du statut administrateur et le champ premium sont confirmés
// à partir des réponses réelles de /users/me.php.
export const USER_STATUS = {
  USER: 1,
  ORGANIZER: 2,
  ADMIN: 3,
}

export function getStatusLabel(statusId) {
  const labels = {
    [USER_STATUS.USER]: 'Membre',
    [USER_STATUS.ORGANIZER]: 'Organisateur',
    [USER_STATUS.ADMIN]: 'Administrateur',
  }
  return labels[Number(statusId)] ?? 'Membre'
}

export function isAdmin(user) {
  return Number(user?.user_status_id) === USER_STATUS.ADMIN
}

export function isOrganizer(user) {
  return Number(user?.user_status_id) === USER_STATUS.ORGANIZER || isAdmin(user)
}

export function isPremium(user) {
  return Boolean(Number(user?.is_premium ?? user?.premium ?? 0))
}

// Règle du TP : on s'inscrit toujours comme membre. Le statut organisateur
// est attribué par un administrateur, et seulement à un membre premium.
export function canBecomeOrganizer(user) {
  return isPremium(user)
}

// Créer un événement : organisateur validé ou administrateur.
// Le premium reste nécessaire, car l'API le refuse sinon, même à un administrateur.
export function canCreateEvents(user) {
  return isOrganizer(user) && isPremium(user)
}

export function getDisplayName(user) {
  if (!user) return ''
  const fullName = [user.firstname, user.lastname].filter(Boolean).join(' ')
  return fullName || user.pseudo || 'Membre'
}
