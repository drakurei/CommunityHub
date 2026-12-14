export const SORT_OPTIONS = [
  { value: 'default', label: 'Ordre de l’API' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
]

function matchesQuery(skill, query) {
  const text = `${skill.title ?? ''} ${skill.description ?? ''}`.toLowerCase()
  return text.includes(query.trim().toLowerCase())
}

// Recherche et tri côté client, sans modifier le tableau reçu.
export function filterAndSortSkills(skills, query, sort) {
  const result = skills.filter((skill) => matchesQuery(skill, query))
  const price = (skill) => Number(skill.daily_price) || 0

  if (sort === 'price-asc') return result.sort((a, b) => price(a) - price(b))
  if (sort === 'price-desc') return result.sort((a, b) => price(b) - price(a))
  return result
}
