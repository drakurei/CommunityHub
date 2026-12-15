// L'API renvoie les dates au format "2026-07-01 18:00:00".
export function parseApiDate(value) {
  if (!value) return null
  const date = new Date(String(value).replace(' ', 'T'))
  return Number.isNaN(date.getTime()) ? null : date
}

// Format attendu par l'API pour l'envoi : "AAAA-MM-JJ HH:MM:SS".
// Un champ <input type="datetime-local"> donne "AAAA-MM-JJTHH:MM".
export function toApiDateTime(localValue) {
  if (!localValue) return ''
  const [day, time = '00:00'] = localValue.split('T')
  return `${day} ${time.length === 5 ? `${time}:00` : time}`
}

export function toDateTimeLocal(apiValue) {
  if (!apiValue) return ''
  return String(apiValue).replace(' ', 'T').slice(0, 16)
}

const longDate = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const shortMonth = new Intl.DateTimeFormat('fr-FR', { month: 'short' })
const hourFormat = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' })
const dateTimeFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })

export function formatLongDate(value) {
  const date = parseApiDate(value)
  return date ? longDate.format(date) : ''
}

export function formatDateTime(value) {
  const date = parseApiDate(value)
  return date ? dateTimeFormat.format(date) : ''
}

export function formatTime(value) {
  const date = parseApiDate(value)
  return date ? hourFormat.format(date) : ''
}

export function getDateParts(value) {
  const date = parseApiDate(value)
  if (!date) return null
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: shortMonth.format(date).replace('.', ''),
    time: hourFormat.format(date),
  }
}

const euro = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

// Montant d'argent, même nul (0,00 €), pour les gains et commissions.
export function formatAmount(amount) {
  return euro.format(Number(amount) || 0)
}

export function formatPrice(amount) {
  const value = Number(amount)
  if (!value) return 'Gratuit'
  return euro.format(value)
}
