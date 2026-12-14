// Nom du champ à vérifier quand l'API répondra
export function getCategoryName(category) {
  return category.name ?? category.category_name ?? ''
}
