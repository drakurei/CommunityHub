import { useCallback, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import Button from '../common/Button'
import Notice from '../common/Notice'
import FormField from '../forms/FormField'
import AvatarPicker from '../forms/AvatarPicker'
import { userUpdated } from '../../features/auth/authSlice'
import { notify } from '../../features/notifications/notificationsSlice'
import { getMe, updateProfile } from '../../services/userService'
import { getStatusLabel } from '../../utils/userRoles'
import { rules } from '../../utils/validators'

const FIELDS = ['pseudo', 'email', 'avatar', 'firstname', 'lastname', 'birthdate', 'address', 'postal_code', 'city', 'phone']

function toFormValues(user) {
  const values = Object.fromEntries(FIELDS.map((name) => [name, user?.[name] ?? '']))
  // L'API peut renvoyer une date avec l'heure : le champ date attend AAAA-MM-JJ.
  values.birthdate = String(values.birthdate).slice(0, 10)
  return values
}

// Quand `errors` est un objet { champ: message }, on pose chaque message sous son champ.
function fieldErrorsFrom(errors) {
  if (!errors || Array.isArray(errors) || typeof errors !== 'object') return []
  return Object.entries(errors).filter(([name]) => FIELDS.includes(name))
}

export default function ProfileForm({ user }) {
  const dispatch = useDispatch()
  const [apiError, setApiError] = useState(null)
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: toFormValues(user) })

  const [avatar, pseudo] = useWatch({ control, name: ['avatar', 'pseudo'] })
  const chooseAvatar = useCallback((url) => setValue('avatar', url, { shouldDirty: true }), [setValue])

  const onSubmit = async (values) => {
    setApiError(null)
    try {
      const profile = {
        ...values,
        pseudo: values.pseudo.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
      }
      await updateProfile(profile)
      // Le profil est enregistré : s'il ne peut pas être rechargé, on garde les valeurs envoyées.
      dispatch(userUpdated(await getMe().catch(() => profile)))
      dispatch(notify({ type: 'success', message: 'Votre profil a été mis à jour.' }))
    } catch (error) {
      fieldErrorsFrom(error.errors).forEach(([name, message]) =>
        setError(name, { type: 'server', message: [message].flat().join(' ') }),
      )
      setApiError({ message: error.message, errors: error.errors })
    }
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit(onSubmit)} noValidate>
      {apiError && (
        <div className="field--full">
          <Notice type="error" error={apiError} />
        </div>
      )}

      <p className="form-section-title">Compte</p>

      <FormField label="Pseudo" error={errors.pseudo} required>
        {(props) => <input {...props} type="text" autoComplete="username" {...register('pseudo', rules.pseudo)} />}
      </FormField>

      <FormField label="Adresse e-mail" error={errors.email} required>
        {(props) => <input {...props} type="email" autoComplete="email" {...register('email', rules.email)} />}
      </FormField>

      <div className="field field--full">
        <input type="hidden" {...register('avatar')} />
        <AvatarPicker value={avatar} onChange={chooseAvatar} pseudo={pseudo} />
      </div>

      <div className="field field--full profile-status">
        <p className="field__label">Statut</p>
        <p className="profile-status__value">{getStatusLabel(user.user_status_id)}</p>
        <p className="field__hint">Le statut ne peut pas être modifié depuis le profil.</p>
      </div>

      <p className="form-section-title">Identité</p>

      <FormField label="Prénom" error={errors.firstname} required>
        {(props) => <input {...props} type="text" autoComplete="given-name" {...register('firstname', rules.firstname)} />}
      </FormField>

      <FormField label="Nom" error={errors.lastname} required>
        {(props) => <input {...props} type="text" autoComplete="family-name" {...register('lastname', rules.lastname)} />}
      </FormField>

      <FormField label="Date de naissance" error={errors.birthdate} required>
        {(props) => <input {...props} type="date" autoComplete="bday" {...register('birthdate', rules.birthdate)} />}
      </FormField>

      <FormField label="Téléphone" error={errors.phone} optional>
        {(props) => <input {...props} type="tel" autoComplete="tel" {...register('phone', rules.phone)} />}
      </FormField>

      <p className="form-section-title">Adresse</p>

      <FormField label="Adresse" error={errors.address} required full>
        {(props) => (
          <input {...props} type="text" autoComplete="street-address" {...register('address', rules.address)} />
        )}
      </FormField>

      <FormField label="Code postal" error={errors.postal_code} required>
        {(props) => (
          <input
            {...props}
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            {...register('postal_code', rules.postalCode)}
          />
        )}
      </FormField>

      <FormField label="Ville" error={errors.city} required>
        {(props) => <input {...props} type="text" autoComplete="address-level2" {...register('city', rules.city)} />}
      </FormField>

      <div className="field--full">
        <Button type="submit" loading={isSubmitting}>
          {isSubmitting ? 'Enregistrement' : 'Enregistrer les modifications'}
        </Button>
      </div>
    </form>
  )
}
