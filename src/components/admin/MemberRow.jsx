import { useState } from 'react'
import Button from '../common/Button'
import Notice from '../common/Notice'
import { updateUserStatus } from '../../services/userService'
import { toSerializableError } from '../../utils/apiErrors'
import { canBecomeOrganizer, getDisplayName, getStatusLabel, isPremium, USER_STATUS } from '../../utils/userRoles'

const STATUS_OPTIONS = Object.values(USER_STATUS)

export default function MemberRow({ member, isSelf, onChanged }) {
  const [statusId, setStatusId] = useState(Number(member.user_status_id))
  const [confirming, setConfirming] = useState(false)
  const [saving, setSaving] = useState(false)
  const [apiError, setApiError] = useState(null)

  const currentStatusId = Number(member.user_status_id)
  // Organisateur : réservé aux membres premium (sauf s'il l'est déjà).
  const organizerLocked = !canBecomeOrganizer(member) && currentStatusId !== USER_STATUS.ORGANIZER
  const hasChanged = statusId !== currentStatusId
  const name = getDisplayName({ firstname: member.firstname, lastname: member.lastname })
  const selectId = `status-${member.id}`

  const handleChange = (event) => {
    setStatusId(Number(event.target.value))
    setConfirming(false)
    setApiError(null)
  }

  const handleConfirm = async () => {
    setSaving(true)
    setApiError(null)
    try {
      const message = await updateUserStatus(member.id, statusId)
      setConfirming(false)
      await onChanged(member, statusId, message)
    } catch (error) {
      setApiError(toSerializableError(error))
    } finally {
      setSaving(false)
    }
  }

  return (
    <li className="member-row">
      <div className="member-row__identity">
        <strong>{member.pseudo}</strong>
        <span>{name === 'Membre' ? '' : name}</span>
      </div>
      <div className="member-row__email">
        {member.email}
      </div>
      <div className="member-row__status">
        {getStatusLabel(currentStatusId)}
        {isPremium(member) && <span className="member-row__premium">Premium</span>}
      </div>
      <div className="member-row__action">
        <label className="visually-hidden" htmlFor={selectId}>
          Nouveau statut de {member.pseudo}
        </label>
        <select
          id={selectId}
          className="field__control"
          value={statusId}
          onChange={handleChange}
          disabled={isSelf || saving}
        >
          {STATUS_OPTIONS.map((id) => (
            <option key={id} value={id} disabled={id === USER_STATUS.ORGANIZER && organizerLocked}>
              {getStatusLabel(id)}
              {id === USER_STATUS.ORGANIZER && organizerLocked ? ' (premium requis)' : ''}
            </option>
          ))}
        </select>
        {!confirming && (
          <Button size="sm" variant="secondary" disabled={isSelf || !hasChanged} onClick={() => setConfirming(true)}>
            Enregistrer
          </Button>
        )}
      </div>
      {isSelf && (
        <p className="member-row__note">Vous ne pouvez pas modifier votre propre statut.</p>
      )}
      {confirming && (
        <div className="member-row__confirm">
          <p>
            Passer {member.pseudo} du statut « {getStatusLabel(currentStatusId)} » au statut « {getStatusLabel(statusId)} » ?
          </p>
          <Button size="sm" loading={saving} onClick={handleConfirm}>
            Confirmer
          </Button>
          <Button size="sm" variant="ghost" disabled={saving} onClick={() => setConfirming(false)}>
            Annuler
          </Button>
        </div>
      )}
      {apiError && (
        <div className="member-row__error">
          <Notice type="error" error={apiError} />
        </div>
      )}
    </li>
  )
}
