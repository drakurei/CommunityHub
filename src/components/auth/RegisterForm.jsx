import { useCallback, useEffect, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import FormField from '../forms/FormField'
import PasswordInput from '../forms/PasswordInput'
import Button from '../common/Button'
import Notice from '../common/Notice'
import AvatarPicker from './AvatarPicker'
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

// Chaque étape liste les champs à valider avant de passer à la suivante.
const STEPS = [
  { title: 'Votre compte', fields: ['pseudo', 'email', 'password', 'passwordConfirmation', 'user_status_id'] },
  { title: 'Votre identité', fields: ['firstname', 'lastname', 'birthdate'] },
  { title: 'Vos coordonnées', fields: ['address', 'postal_code', 'city', 'phone'] },
  { title: 'Votre avatar', fields: ['avatar'] },
]

function StepIndicator({ current }) {
  return (
    <ol className="register-steps" aria-label="Étapes de l'inscription">
      {STEPS.map((step, index) => {
        const state = index < current ? 'done' : index === current ? 'current' : 'todo'
        return (
          <li
            key={step.title}
            className={`register-steps__item register-steps__item--${state}`}
            aria-current={state === 'current' ? 'step' : undefined}
          >
            <span className="register-steps__number" aria-hidden="true">
              {state === 'done' ? <Check size={14} strokeWidth={2} /> : String(index + 1).padStart(2, '0')}
            </span>
            <span className="register-steps__label">{step.title}</span>
          </li>
        )
      })}
    </ol>
  )
}

export default function RegisterForm({ onSuccess }) {
  const dispatch = useDispatch()
  const [apiError, setApiError] = useState(null)
  const [step, setStep] = useState(0)
  const titleRef = useRef(null)
  const isFirstRender = useRef(true)
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    trigger,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: DEFAULT_VALUES })

  const [avatar, pseudo] = useWatch({ control, name: ['avatar', 'pseudo'] })
  const isLastStep = step === STEPS.length - 1

  const chooseAvatar = useCallback((url) => setValue('avatar', url, { shouldValidate: true }), [setValue])

  // À chaque changement d'étape, le focus va sur le titre pour les lecteurs d'écran.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    titleRef.current?.focus()
  }, [step])

  const goToNextStep = async (event) => {
    event.preventDefault()
    const stepIsValid = await trigger(STEPS[step].fields)
    if (stepIsValid) setStep((current) => current + 1)
  }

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
    <form className="register-form" onSubmit={isLastStep ? handleSubmit(onSubmit) : goToNextStep} noValidate>
      <StepIndicator current={step} />

      {apiError && <Notice type="error" error={apiError} />}

      <motion.div
        key={step}
        className="form-grid"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <h2 ref={titleRef} tabIndex={-1} className="register-form__title field--full">
          <span className="register-form__count">
            Étape {step + 1} sur {STEPS.length}
          </span>
          {STEPS[step].title}
        </h2>

        {step === 0 && (
          <>
            <FormField label="Pseudo" error={errors.pseudo} hint="Visible par les autres membres" required>
              {(props) => <input {...props} type="text" autoComplete="username" {...register('pseudo', rules.pseudo)} />}
            </FormField>

            <FormField label="Adresse e-mail" error={errors.email} hint="Un e-mail de confirmation y sera envoyé" required>
              {(props) => <input {...props} type="email" autoComplete="email" {...register('email', rules.email)} />}
            </FormField>

            <FormField label="Mot de passe" error={errors.password} hint="8 caractères minimum" required>
              {(props) => (
                <PasswordInput {...props} autoComplete="new-password" {...register('password', rules.password)} />
              )}
            </FormField>

            <FormField label="Confirmer le mot de passe" error={errors.passwordConfirmation} required>
              {(props) => (
                <PasswordInput
                  {...props}
                  toggleLabel="la confirmation"
                  autoComplete="new-password"
                  {...register('passwordConfirmation', {
                    required: 'Confirmez votre mot de passe.',
                    validate: (value) =>
                      value === getValues('password') || 'Les deux mots de passe ne correspondent pas.',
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
          </>
        )}

        {step === 1 && (
          <>
            <FormField label="Prénom" error={errors.firstname} required>
              {(props) => (
                <input {...props} type="text" autoComplete="given-name" {...register('firstname', rules.firstname)} />
              )}
            </FormField>

            <FormField label="Nom" error={errors.lastname} required>
              {(props) => (
                <input {...props} type="text" autoComplete="family-name" {...register('lastname', rules.lastname)} />
              )}
            </FormField>

            <FormField label="Date de naissance" error={errors.birthdate} required>
              {(props) => <input {...props} type="date" autoComplete="bday" {...register('birthdate', rules.birthdate)} />}
            </FormField>
          </>
        )}

        {step === 2 && (
          <>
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
          </>
        )}

        {step === 3 && (
          <div className="field--full">
            <input type="hidden" {...register('avatar', { required: 'Choisissez un avatar.' })} />
            <AvatarPicker value={avatar} onChange={chooseAvatar} pseudo={pseudo} />
            {errors.avatar && <p className="field__error">{errors.avatar.message}</p>}
          </div>
        )}
      </motion.div>

      <div className="register-form__actions">
        {step > 0 && (
          <Button type="button" variant="secondary" onClick={() => setStep((current) => current - 1)}>
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            Retour
          </Button>
        )}
        {isLastStep ? (
          <Button type="submit" loading={isSubmitting}>
            {isSubmitting ? 'Création du compte' : 'Créer mon compte'}
          </Button>
        ) : (
          <Button type="submit">
            Continuer
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        )}
      </div>
      <p className="field__hint">Les champs marqués d’un astérisque sont obligatoires.</p>
    </form>
  )
}
