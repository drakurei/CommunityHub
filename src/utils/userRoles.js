// Statuts utilisateurs documentés par l'API.
// L'identifiant du statut administrateur et le champ premium sont confirmés
// à partir des réponses réelles de /users/me.php.
export const USER_STATUS = {
  USER: 1,
  ORGANIZER: 2,
  ADMIN: 3,
}

export const PUBLIC_STATUS_OPTIONS = [
  { value: USER_STATUS.USER, label: 'Membre', hint: 'Participer aux événements et échanger' },
  { value: USER_STATUS.ORGANIZER, label: 'Organisateur', hint: 'Proposer et animer des événements' },
]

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

export function getDisplayName(user) {
  if (!user) return ''
  const fullName = [user.firstname, user.lastname].filter(Boolean).join(' ')
  return fullName || user.pseudo || 'Membre'
}
