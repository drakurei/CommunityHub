import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { getAvatarProposals } from '../../services/avatarService'

// Grille d'avatars à choisir : l'utilisateur ne cherche pas d'image lui-même,
// il choisit parmi les propositions ou en demande d'autres.
export default function AvatarPicker({ value, onChange, pseudo }) {
  const [proposals, setProposals] = useState(getAvatarProposals)

  // Le premier avatar est choisi par défaut pour que le compte en ait toujours un.
  useEffect(() => {
    if (!value) onChange(proposals[0])
  }, [value, proposals, onChange])

  // L'avatar choisi reste toujours visible dans la grille, même s'il ne fait
  // pas partie des propositions (avatar actuel du profil par exemple).
  const choices = value && !proposals.includes(value) ? [value, ...proposals.slice(0, -1)] : proposals

  const showOthers = () => setProposals(getAvatarProposals())

  return (
    <div className="avatar-picker">
      <div className="avatar-picker__preview">
        {value && <img src={value} alt="" width="112" height="112" />}
        <p className="avatar-picker__name">{pseudo || 'Votre pseudo'}</p>
        <p className="field__hint">Votre avatar, tel que les autres membres le verront.</p>
      </div>

      <fieldset className="avatar-picker__choices">
        <legend className="field__label">Choisissez votre avatar</legend>
        <div className="avatar-picker__grid">
          {choices.map((url, index) => (
            <label key={url} className="avatar-picker__option">
              <input
                type="radio"
                name="avatar-choice"
                value={url}
                checked={value === url}
                onChange={() => onChange(url)}
              />
              <img src={url} alt={`Avatar ${index + 1}`} width="72" height="72" loading="lazy" />
            </label>
          ))}
        </div>
        <button type="button" className="avatar-picker__more" onClick={showOthers}>
          <RefreshCw size={16} strokeWidth={1.75} aria-hidden="true" />
          Autres propositions
        </button>
      </fieldset>
    </div>
  )
}
