// Photos proposées aux organisateurs. L'API n'enregistre que l'adresse de
// l'image : les photos restent hébergées par Unsplash (licence Unsplash).
const unsplash = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=75`

export const EVENT_IMAGES = [
  { url: unsplash('1473447547337-5770a453122d'), theme: 'Cuisine', label: 'Pain tranché sur une planche', author: 'Ben Garratt' },
  { url: unsplash('1652284300606-d2ea73314c41'), theme: 'Cuisine', label: 'Miche de pain et épis de blé', author: 'Skyler Ewing' },
  { url: unsplash('1556910103-1c02745aae4d'), theme: 'Cuisine', label: 'Deux personnes qui cuisinent', author: 'Odiseo Castrejon' },
  { url: unsplash('1762068383473-f59f4dc614e0'), theme: 'Jeux', label: 'Plateau de jeu de société', author: 'Amos K' },
  { url: unsplash('1781917389734-282472b03a2a'), theme: 'Jeux', label: 'Partie de backgammon', author: 'Parsa' },
  { url: unsplash('1514863775978-c611132e6691'), theme: 'Jeux', label: 'Partie de baby-foot', author: 'Bao Truong' },
  { url: unsplash('1470922705278-a4e4695b3cdc'), theme: 'Sport', label: 'Randonneurs dans une prairie', author: 'Sam Solomon' },
  { url: unsplash('1582866143347-8f3efbeb44c9'), theme: 'Sport', label: 'Groupe sur un sentier', author: 'Greg Rosenke' },
  { url: unsplash('1627289496743-8a9a08bb228a'), theme: 'Sport', label: 'Marche en montagne', author: 'nika tchokhonelidze' },
  { url: unsplash('1607556671927-78a6605e290b'), theme: 'Création', label: 'Bol d’argile sur un tour', author: 'Earl Wilcox' },
  { url: unsplash('1764507768797-5b7de6eedcb7'), theme: 'Création', label: 'Mains qui façonnent un pot', author: 'Laura Tommasina' },
  { url: unsplash('1753164725860-ffcd260b7b32'), theme: 'Création', label: 'Tournage d’un vase', author: 'Vitaly Gariev' },
  { url: unsplash('1500763702684-af70eba9a9f1'), theme: 'Numérique', label: 'Photo d’un coucher de soleil au téléphone', author: 'Mantas Hesthaven' },
  { url: unsplash('1542897478-7ce007264e56'), theme: 'Numérique', label: 'Photo de deux tasses au téléphone', author: 'Maddi Bazzocco' },
  { url: unsplash('1522202176988-66273c2fd55f'), theme: 'Numérique', label: 'Groupe autour d’ordinateurs', author: 'Brooke Cagle' },
]

export function isImageUrl(value) {
  return /^https?:\/\/\S+$/.test(String(value ?? '').trim())
}

export function findEventImage(url) {
  return EVENT_IMAGES.find((image) => image.url === url)
}

// Les photos de la catégorie choisie passent en premier.
export function sortImagesForCategory(categoryName) {
  const matches = (image) => image.theme.toLowerCase() === String(categoryName ?? '').trim().toLowerCase()
  return [...EVENT_IMAGES.filter(matches), ...EVENT_IMAGES.filter((image) => !matches(image))]
}

// Unsplash sait redimensionner ses photos : on ne charge que la taille utile.
// Les autres adresses sont renvoyées telles quelles.
export function resizeImage(url, width) {
  return url.startsWith('https://images.unsplash.com/') ? url.replace(/([?&])w=\d+/, `$1w=${width}`) : url
}
