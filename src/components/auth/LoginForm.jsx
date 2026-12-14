import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { Eye, EyeOff } from 'lucide-react'
import FormField from '../forms/FormField'
import Button from '../common/Button'
import Notice from '../common/Notice'
import { loginUser } from '../../features/auth/authSlice'

export default function LoginForm({ onSuccess }) {
  const dispatch = useDispatch()
  const [apiError, setApiError] = useState(null)
  const [showPassword, setShowPassword] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { login: '', password: '' } })

  const onSubmit = async (values) => {
    setApiError(null)
    const result = await dispatch(loginUser({ login: values.login.trim(), password: values.password }))

    if (loginUser.fulfilled.match(result)) {
      onSuccess(result.payload.user)
    } else {
      setApiError(result.payload ?? { message: 'La connexion a échoué.' })
    }
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit(onSubmit)} noValidate>
      {apiError && <Notice type="error" error={apiError} />}

      <FormField label="Pseudo ou adresse e-mail" error={errors.login} required>
        {(props) => (
          <input
            {...props}
            type="text"
            autoComplete="username"
            {...register('login', { required: 'Indiquez votre pseudo ou votre adresse e-mail.' })}
          />
        )}
      </FormField>

      <FormField label="Mot de passe" error={errors.password} required>
        {(props) => (
          <div className="password-input">
            <input
              {...props}
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              {...register('password', { required: 'Indiquez votre mot de passe.' })}
            />
            <button
              type="button"
              className="password-input__toggle"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
            >
              {showPassword ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
            </button>
          </div>
        )}
      </FormField>

      <Button type="submit" block loading={isSubmitting}>
        {isSubmitting ? 'Connexion en cours' : 'Se connecter'}
      </Button>
    </form>
  )
}
