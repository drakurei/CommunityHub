import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import FormField from '../forms/FormField'
import Button from '../common/Button'
import Notice from '../common/Notice'
import { registerUser } from '../../features/auth/authSlice'
import { PUBLIC_STATUS_OPTIONS, USER_STATUS } from '../../utils/userRoles'
import { rules } from '../../utils/validators'

const DEFAULT_VALUES = {
  pseudo: '',
  email: '',
  password: '',
  passwordConfirmation: '',
  avatar: '',
  firstname: '',
  lastname: '',
  birthdate: '',
  address: '',
  postal_code: '',
  city: '',
  phone: '',
  user_status_id: String(USER_STATUS.USER),
}

export default function RegisterForm({ onSuccess }) {
  const dispatch = useDispatch()
  const [apiError, setApiError] = useState(null)
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: DEFAULT_VALUES })

  // La confirmation sert seulement à la validation : elle n'est pas envoyée à l'API.
  const onSubmit = async ({ passwordConfirmation: _confirmation, ...values }) => {
    setApiError(null)
    const userData = {
      ...values,
      pseudo: values.pseudo.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      user_status_id: Number(values.user_status_id),
    }

    const result = await dispatch(registerUser(userData))

    if (registerUser.fulfilled.match(result)) {
      onSuccess(result.payload.message)
    } else {
      setApiError(result.payload ?? { message: "L'inscription a échoué." })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit(onSubmit)} noValidate>
      {apiError && (
        <div className="field--full">
          <Notice type="error" error={apiError} />
        </div>
      )}

      <p className="form-section-title">Votre compte</p>

      <FormField label="Pseudo" error={errors.pseudo} hint="Visible par les autres membres" required>
        {(props) => <input {...props} type="text" autoComplete="username" {...register('pseudo', rules.pseudo)} />}
      </FormField>

      <FormField label="Adresse e-mail" error={errors.email} hint="Un e-mail de confirmation y sera envoyé" required>
        {(props) => <input {...props} type="email" autoComplete="email" {...register('email', rules.email)} />}
      </FormField>

      <FormField label="Mot de passe" error={errors.password} hint="8 caractères minimum" required>
        {(props) => (
          <input {...props} type="password" autoComplete="new-password" {...register('password', rules.password)} />
        )}
      </FormField>

      <FormField label="Confirmer le mot de passe" error={errors.passwordConfirmation} required>
        {(props) => (
          <input
            {...props}
            type="password"
            autoComplete="new-password"
            {...register('passwordConfirmation', {
              required: 'Confirmez votre mot de passe.',
              validate: (value) => value === getValues('password') || 'Les deux mots de passe ne correspondent pas.',
            })}
          />
        )}
      </FormField>

      <fieldset className="field field--full">
        <legend className="field__label">
          Je rejoins CommunityHub en tant que
          <span className="field__required" aria-hidden="true">
            *
          </span>
        </legend>
        <div className="choice-group">
          {PUBLIC_STATUS_OPTIONS.map((option) => (
            <label key={option.value} className="choice">
              <input type="radio" value={String(option.value)} {...register('user_status_id')} />
              <span className="choice__title">{option.label}</span>
              <span className="choice__hint">{option.hint}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="form-section-title">Votre identité</p>

      <FormField label="Prénom" error={errors.firstname} required>
        {(props) => <input {...props} type="text" autoComplete="given-name" {...register('firstname', rules.firstname)} />}
      </FormField>

      <FormField label="Nom" error={errors.lastname} required>
        {(props) => <input {...props} type="text" autoComplete="family-name" {...register('lastname', rules.lastname)} />}
      </FormField>

      <FormField label="Date de naissance" error={errors.birthdate} required>
        {(props) => <input {...props} type="date" autoComplete="bday" {...register('birthdate', rules.birthdate)} />}
      </FormField>

      <FormField
        label="Avatar"
        error={errors.avatar}
        hint="Adresse d'une image en ligne, ou nom de fichier"
        optional
      >
        {(props) => <input {...props} type="text" placeholder="https://…" {...register('avatar')} />}
      </FormField>

      <p className="form-section-title">Vos coordonnées</p>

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

      <FormField label="Téléphone" error={errors.phone} optional>
        {(props) => <input {...props} type="tel" autoComplete="tel" {...register('phone', rules.phone)} />}
      </FormField>

      <div className="field--full">
        <p className="field__hint mb-3">Les champs marqués d’un astérisque sont obligatoires.</p>
        <Button type="submit" block loading={isSubmitting}>
          {isSubmitting ? 'Création du compte' : 'Créer mon compte'}
        </Button>
      </div>
    </form>
  )
}
