// Chemin d'un fichier du dossier public, en tenant compte du sous-dossier
// où le site est publié (par exemple /CommunityHub/ sur GitHub Pages).
export function publicAsset(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
