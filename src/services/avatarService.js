// Avatars proposés à l'inscription, générés par l'API publique DiceBear.
// Chaque avatar est une simple URL d'image : c'est elle qu'on enregistre
// dans le champ `avatar` du compte. Les graines sont aléatoires, aucune
// donnée personnelle n'est envoyée à DiceBear.
const DICEBEAR_URL = 'https://api.dicebear.com/9.x'

const STYLES = ['notionists', 'adventurer', 'lorelei', 'micah', 'avataaars', 'personas', 'big-smile', 'fun-emoji']

function randomSeed() {
  return Math.random().toString(36).slice(2, 10)
}

export function buildAvatarUrl(style, seed) {
  const params = new URLSearchParams({ seed, backgroundColor: 'f1d3d2' })
  return `${DICEBEAR_URL}/${style}/svg?${params}`
}

// Une proposition par style, avec une nouvelle graine à chaque appel.
export function getAvatarProposals() {
  return STYLES.map((style) => buildAvatarUrl(style, randomSeed()))
}
