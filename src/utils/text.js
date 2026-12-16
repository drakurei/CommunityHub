// Minuscules et sans accents, pour comparer des textes dans une recherche.
export function toSearchText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}
