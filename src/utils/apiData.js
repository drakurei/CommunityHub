// Les listes peuvent arriver directement dans `data` ou sous une clé
// (par exemple data.events). Cette fonction renvoie toujours un tableau.
export function toList(data, key) {
  if (Array.isArray(data)) return data
  if (key && Array.isArray(data?.[key])) return data[key]
  return []
}
